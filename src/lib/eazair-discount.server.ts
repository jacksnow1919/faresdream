/**
 * Faresdream's EAZAIR pricing rule: one row in `eazair_discount_settings`,
 * edited in the console (Mission Control → EAZAIR pricing). SERVER ONLY.
 *
 * EazAir reads this rule at GET /api/meta/pricing-rule and prices Faresdream from
 * its own cached supplier search with the shared formula (eazair-quote.ts).
 * The Book check (meta-lock.server.ts) prices the fresh fare with the same
 * rule, so the number EazAir showed and the number checkout charges agree.
 *
 * This rule is for EazAir gateway traffic only. The website keeps showing the
 * supplier's own price with no markup, and the old meta-search feed
 * (/api/meta/search) keeps its PARTNER_MARKUP_PCT pricing, exactly as before.
 *
 * Never invents a rule: if the row is missing or can't be read, `version` is
 * null, the endpoint answers 503 and EazAir hides Faresdream rather than guess.
 * The row only exists once a manager saves the tab, so nothing is published
 * until someone has chosen the numbers.
 */
import type { CabinKey, EazairDiscountRule, EazairMarkupRule } from "./eazair-quote.ts";

export type { CabinKey, EazairDiscountRule, EazairMarkupRule } from "./eazair-quote.ts";
export { quoteEazairPrice } from "./eazair-quote.ts";

export const ZERO_MARKUP: EazairMarkupRule = {
  economy: 0,
  premium_economy: 0,
  business: 0,
  first: 0,
};

const INACTIVE_RULE: EazairDiscountRule = {
  isActive: false,
  discountType: "percentage",
  discountValue: 0,
  promoCode: "EAZAIR",
};

export type EazairPricing = {
  discount: EazairDiscountRule;
  markup: EazairMarkupRule;
  /**
   * The rule's version: the row's updated_at as an ISO timestamp. Every save
   * changes it. null when there is no row or it can't be read, and then
   * nothing may be published as Faresdream's rule.
   */
  version: string | null;
  /** Who last saved the rule, for the console. */
  updatedBy: string | null;
};

const COLUMNS =
  "id, is_active, discount_type, discount_value, promo_code, markup_economy, markup_premium_economy, markup_business, markup_first, updated_by, updated_at";

export function markupFromRow(row: Record<string, unknown> | null | undefined): EazairMarkupRule {
  if (!row) return ZERO_MARKUP;
  const n = (v: unknown) => {
    const x = Number(v);
    return Number.isFinite(x) && x > 0 ? x : 0;
  };
  return {
    economy: n(row["markup_economy"]),
    premium_economy: n(row["markup_premium_economy"]),
    business: n(row["markup_business"]),
    first: n(row["markup_first"]),
  };
}

/** Reads markup + discount together: one row, one query. */
export async function getEazairPricing(): Promise<EazairPricing> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("eazair_discount_settings")
    .select(COLUMNS)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    if (error) console.error("[eazair-pricing] read failed; no rule is published", error);
    return { discount: INACTIVE_RULE, markup: ZERO_MARKUP, version: null, updatedBy: null };
  }

  const row = data as unknown as Record<string, unknown>;
  const stamp = row["updated_at"] ? Date.parse(String(row["updated_at"])) : NaN;
  const promo = typeof row["promo_code"] === "string" ? row["promo_code"].trim() : "";
  const by = typeof row["updated_by"] === "string" ? row["updated_by"].trim() : "";

  return {
    discount: {
      isActive: row["is_active"] === true,
      discountType: row["discount_type"] === "flat" ? "flat" : "percentage",
      discountValue: Number(row["discount_value"]) || 0,
      promoCode: promo || "EAZAIR",
    },
    markup: markupFromRow(row),
    version: Number.isFinite(stamp) ? new Date(stamp).toISOString() : null,
    updatedBy: by || null,
  };
}

export type EazairPricingInput = {
  markup: EazairMarkupRule;
  discount: EazairDiscountRule;
};

/**
 * Saves the rule (creates the one row on first save). updated_at is set here
 * so the version EazAir sees moves on every save even without the trigger.
 */
export async function saveEazairPricing(input: EazairPricingInput, by: string): Promise<void> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const values = {
    is_active: input.discount.isActive,
    discount_type: input.discount.discountType,
    discount_value: input.discount.discountValue,
    promo_code: input.discount.promoCode,
    markup_economy: input.markup.economy,
    markup_premium_economy: input.markup.premium_economy,
    markup_business: input.markup.business,
    markup_first: input.markup.first,
    updated_by: by,
    updated_at: new Date().toISOString(),
  };
  const table = supabaseAdmin.from("eazair_discount_settings");
  const { data: existing, error: readError } = await table
    .select("id")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (readError) throw readError;
  const id = (existing as { id?: string } | null)?.id;
  const { error } = id
    ? await supabaseAdmin.from("eazair_discount_settings").update(values).eq("id", id)
    : await supabaseAdmin.from("eazair_discount_settings").insert(values);
  if (error) throw error;
}
