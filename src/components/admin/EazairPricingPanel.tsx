/**
 * Mission Control → EAZAIR pricing: the percentage rule EazAir applies to its
 * cached supplier fares for Faresdream (same contract as Way4Fly and
 * Flyingscanner). Markup % per cabin on the whole fare, then one discount
 * (% or flat). Formula: `@/lib/eazair-quote` (shared with EazAir and every
 * partner); server functions: `@/lib/eazair-pricing.functions`. Any staff can
 * read it; saving needs a Manager or Superadmin.
 */
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Save } from "lucide-react";

import { quoteEazairPrice, type CabinKey, type EazairPricingRule } from "@/lib/eazair-quote";
import { discountRuleProblem, floorAtNet } from "@/lib/eazair-discount-guard";
import {
  getEazairPricingAdmin,
  saveEazairPricingRule,
  type EazairPricingAdmin,
} from "@/lib/eazair-pricing.functions";

const input =
  "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-gold";
const label = "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground";

const CABINS: { key: CabinKey; name: string }[] = [
  { key: "economy", name: "Economy" },
  { key: "premium_economy", name: "Premium economy" },
  { key: "business", name: "Business" },
  { key: "first", name: "First" },
];

type Form = {
  markup: Record<CabinKey, string>;
  isActive: boolean;
  discountType: "percentage" | "flat";
  discountValue: string;
  promoCode: string;
};

type Loaded = Extract<EazairPricingAdmin, { authorized: true }>;

function formFrom(d: Loaded): Form {
  return {
    markup: {
      economy: String(d.markup.economy),
      premium_economy: String(d.markup.premium_economy),
      business: String(d.markup.business),
      first: String(d.markup.first),
    },
    isActive: d.discount.isActive,
    discountType: d.discount.discountType,
    discountValue: String(d.discount.discountValue),
    promoCode: d.discount.promoCode,
  };
}

const num = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
};

function ruleFrom(f: Form): EazairPricingRule | string {
  const markup = {} as Record<CabinKey, number>;
  for (const { key, name } of CABINS) {
    const n = num(f.markup[key]);
    if (!(n >= 0 && n <= 100)) return `${name} markup must be between 0% and 100%.`;
    markup[key] = n;
  }
  const value = num(f.discountValue);
  if (!(value >= 0)) return "Discount must be 0 or more.";
  if (f.discountType === "percentage" && value > 100) return "A % discount can't be over 100%.";
  if (f.discountType === "flat" && value > 1000) return "A flat discount can't be over $1,000.";
  if (!/^[A-Za-z0-9]{2,20}$/.test(f.promoCode.trim()))
    return "Promo code: 2 to 20 letters or digits.";
  const rule: EazairPricingRule = {
    markup,
    discount: {
      isActive: f.isActive,
      discountType: f.discountType,
      discountValue: value,
      promoCode: f.promoCode.trim().toUpperCase(),
    },
  };
  // The same check the server runs on save: the discount can't beat the markup.
  return discountRuleProblem(rule) ?? rule;
}

export function EazairPricingPanel() {
  const fetchAdmin = useServerFn(getEazairPricingAdmin);
  const q = useQuery({
    queryKey: ["admin-eazair-pricing"],
    queryFn: () => fetchAdmin(),
    retry: false,
  });

  return (
    <section id="eazair-pricing" className="mt-6">
      <div className="rounded-t-2xl border border-b-0 border-border bg-card px-4 py-3 shadow-card">
        <h2 className="font-display text-base font-semibold text-navy">EAZAIR pricing</h2>
        <p className="text-xs text-muted-foreground">
          The price EazAir shows for Faresdream when it uses its own fare search
        </p>
      </div>
      {q.isPending ? (
        <div className="grid place-items-center rounded-b-2xl border border-border bg-card py-16">
          <Loader2 className="size-6 animate-spin text-gold" />
        </div>
      ) : q.isError || !q.data || !q.data.authorized ? (
        <p className="rounded-b-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Could not load EAZAIR pricing. Sign in again and retry.
        </p>
      ) : (
        <PricingForm key={q.data.version ?? "none"} data={q.data} />
      )}
    </section>
  );
}

function PricingForm({ data }: { data: Loaded }) {
  const queryClient = useQueryClient();
  const save = useServerFn(saveEazairPricingRule);
  const [form, setForm] = useState<Form>(() => formFrom(data));
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [sample, setSample] = useState("200");
  const [sampleCabin, setSampleCabin] = useState<CabinKey>("economy");
  const [sampleTravellers, setSampleTravellers] = useState("1");

  const rule = ruleFrom(form);
  const act = useMutation({
    mutationFn: (r: EazairPricingRule) => save({ data: r }),
    onSuccess: (r) => {
      setMessage(
        r.ok
          ? { ok: true, text: "Saved. EazAir picks this up within about 10 minutes." }
          : { ok: false, text: r.reason },
      );
      if (r.ok) void queryClient.invalidateQueries({ queryKey: ["admin-eazair-pricing"] });
    },
    onError: () => setMessage({ ok: false, text: "Could not save. Try again." }),
  });

  const net = num(sample);
  const travellers = Math.max(1, Math.min(9, Math.trunc(num(sampleTravellers)) || 1));
  // What EazAir shows (shared formula) and what Faresdream confirms at Book:
  // the same, except a flat discount bigger than this fare's markup, which the
  // Book check raises back to the supplier fare.
  const preview =
    typeof rule !== "string" && net > 0
      ? quoteEazairPrice(net, sampleCabin, travellers, rule)
      : null;
  const charged = preview ? floorAtNet(preview, net, travellers) : null;
  const disabled = !data.canEdit || act.isPending;

  return (
    <div className="space-y-5">
      <div className="rounded-b-2xl border border-border bg-card p-4 text-sm text-navy shadow-card">
        <p className="font-semibold">How EAZAIR pricing works</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            EazAir searches the flight APIs once and keeps the answer for a day. It works out
            Faresdream&apos;s price from that answer with the numbers on this page, so Faresdream
            makes no search until a traveller clicks Book.
          </li>
          <li>
            Price = supplier fare × (1 + markup %) for each traveller, then minus the discount. A
            flat discount is taken once per booking. For now Faresdream only confirms adult-only
            trips from EazAir; trips with children or infants can&apos;t be booked through it.
          </li>
          <li>
            At Book, Faresdream checks the fare live once and charges that checked price. This page
            only affects travellers who come from EazAir&apos;s gateway; the website&apos;s own
            prices and the older search feed (PARTNER_MARKUP_PCT) don&apos;t change.
          </li>
          <li>
            {data.version
              ? `Last saved ${new Date(data.version).toLocaleString()}${data.updatedBy ? ` by ${data.updatedBy}` : ""}.`
              : "Not saved yet: EazAir sees no rule and keeps Faresdream off its gateway until you save."}
          </li>
        </ul>
        {!data.canEdit ? (
          <p className="mt-2 text-xs text-amber-800">
            You can view this. Changing it needs a Manager or Superadmin.
          </p>
        ) : null}
      </div>

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-semibold text-navy">Markup by cabin</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-4">
          {CABINS.map(({ key, name }) => (
            <label key={key} className="block">
              <span className={label}>{name} %</span>
              <input
                className={`${input} mt-1`}
                inputMode="decimal"
                value={form.markup[key]}
                disabled={disabled}
                onChange={(e) =>
                  setForm((f) => ({ ...f, markup: { ...f.markup, [key]: e.target.value } }))
                }
              />
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-semibold text-navy">EAZAIR discount</h2>
        <label className="mt-3 flex items-center gap-2 text-sm text-navy">
          <input
            type="checkbox"
            checked={form.isActive}
            disabled={disabled}
            onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
          />
          Discount on
        </label>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className={label}>Type</span>
            <select
              className={`${input} mt-1`}
              value={form.discountType}
              disabled={disabled}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  discountType: e.target.value === "flat" ? "flat" : "percentage",
                }))
              }
            >
              <option value="percentage">Percent of the total</option>
              <option value="flat">Flat $ per booking</option>
            </select>
          </label>
          <label className="block">
            <span className={label}>{form.discountType === "flat" ? "Amount ($)" : "Percent"}</span>
            <input
              className={`${input} mt-1`}
              inputMode="decimal"
              value={form.discountValue}
              disabled={disabled}
              onChange={(e) => setForm((f) => ({ ...f, discountValue: e.target.value }))}
            />
          </label>
          <label className="block">
            <span className={label}>Promo code shown at checkout</span>
            <input
              className={`${input} mt-1`}
              value={form.promoCode}
              disabled={disabled}
              onChange={(e) => setForm((f) => ({ ...f, promoCode: e.target.value }))}
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-semibold text-navy">Try a fare</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className={label}>Supplier fare, 1 adult ($)</span>
            <input
              className={`${input} mt-1`}
              inputMode="decimal"
              value={sample}
              onChange={(e) => setSample(e.target.value)}
            />
          </label>
          <label className="block">
            <span className={label}>Cabin</span>
            <select
              className={`${input} mt-1`}
              value={sampleCabin}
              onChange={(e) => setSampleCabin(e.target.value as CabinKey)}
            >
              {CABINS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={label}>Adults + children</span>
            <input
              className={`${input} mt-1`}
              inputMode="numeric"
              value={sampleTravellers}
              onChange={(e) => setSampleTravellers(e.target.value)}
            />
          </label>
        </div>
        <p className="mt-3 text-sm text-navy">
          {typeof rule === "string" ? (
            <span className="text-red-700">{rule}</span>
          ) : preview && charged ? (
            <>
              Before discount <strong>${preview.total}</strong> · EazAir shows{" "}
              <strong>${preview.finalPrice}</strong>
              {charged.finalPrice !== preview.finalPrice ? (
                <span className="mt-1 block text-xs font-semibold text-amber-800">
                  The discount is bigger than the markup on this fare, so at Book Faresdream charges
                  the supplier fare, <strong>${charged.finalPrice}</strong>, and EazAir shows the
                  traveller that the price changed. Lower the flat discount to avoid this.
                </span>
              ) : (
                <> · checkout charges the same</>
              )}
            </>
          ) : (
            <span className="text-muted-foreground">Enter a supplier fare to see the price.</span>
          )}
        </p>
      </section>

      {data.canEdit ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={typeof rule === "string" || act.isPending}
            onClick={() => {
              if (typeof rule === "string") return;
              setMessage(null);
              act.mutate(rule);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
          >
            {act.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            Save EAZAIR pricing
          </button>
          {message ? (
            <p className={`text-xs ${message.ok ? "text-emerald-700" : "text-red-700"}`}>
              {message.text}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
