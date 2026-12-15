/**
 * The shared EazAir price formula and the pricing-rule endpoint EazAir reads.
 * The worked examples are the contract with EazAir: if one of these changes,
 * EazAir and every partner site must change with it.
 *
 * Ported to Faresdream from Way4Fly / Flyingscanner, 15 Dec 2026.
 * Run: node --test scripts/eazair-quote.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  quoteEazairPrice,
  type CabinKey,
  type EazairPricingRule,
} from "../src/lib/eazair-quote.ts";
import { respondPricingRule } from "../src/lib/meta-pricing-rule.ts";

const ZERO = { economy: 0, premium_economy: 0, business: 0, first: 0 };

const rule = (
  discount: Partial<EazairPricingRule["discount"]>,
  markup: Partial<Record<CabinKey, number>> = {},
): EazairPricingRule => ({
  discount: {
    isActive: true,
    discountType: "percentage",
    discountValue: 0,
    promoCode: "EAZAIR",
    ...discount,
  },
  markup: { ...ZERO, ...markup },
});

test("worked example: 200, 1 traveller, 0% markup, flat 5 off", () => {
  const q = quoteEazairPrice(200, "economy", 1, rule({ discountType: "flat", discountValue: 5 }));
  assert.deepEqual(q, { total: 200, finalPrice: 195, discountApplied: true });
});

test("worked example: 312.40, 2 travellers, 5% economy markup, 4% off", () => {
  const q = quoteEazairPrice(
    312.4,
    "economy",
    2,
    rule({ discountType: "percentage", discountValue: 4 }, { economy: 5 }),
  );
  assert.deepEqual(q, { total: 656, finalPrice: 630, discountApplied: true });
});

test("worked example: 150, 3 travellers, 0% markup, discount inactive", () => {
  const q = quoteEazairPrice(
    150,
    "economy",
    3,
    rule({ isActive: false, discountType: "flat", discountValue: 25 }),
  );
  assert.deepEqual(q, { total: 450, finalPrice: 450, discountApplied: false });
});

test("worked example: 3, 1 traveller, flat 5 off never goes below 0", () => {
  const q = quoteEazairPrice(3, "economy", 1, rule({ discountType: "flat", discountValue: 5 }));
  assert.deepEqual(q, { total: 3, finalPrice: 0, discountApplied: true });
});

test("4% off 333 is 320 in whole dollars, not 319.68", () => {
  const q = quoteEazairPrice(333, "economy", 1, rule({ discountValue: 4 }));
  assert.equal(q.finalPrice, 320);
  assert.ok(Number.isInteger(q.finalPrice));
});

test("markup uses the searched cabin only, and a flat discount applies once per booking", () => {
  const r = rule({ discountType: "flat", discountValue: 10 }, { business: 10, economy: 50 });
  const q = quoteEazairPrice(1000, "business", 2, r);
  assert.deepEqual(q, { total: 2200, finalPrice: 2190, discountApplied: true });
});

test("a zero discount value is no discount, even when active", () => {
  const q = quoteEazairPrice(250, "economy", 1, rule({ discountValue: 0 }));
  assert.deepEqual(q, { total: 250, finalPrice: 250, discountApplied: false });
});

/* ----------------------------- pricing-rule endpoint ---------------------------- */

const KEY = "test-key-123";
const saved = async () => ({
  ...rule({ isActive: false, discountValue: 0 }, { business: 2 }),
  version: "2026-11-01T09:30:00.000Z",
});
const req = (method = "GET", key: string | null = KEY) =>
  new Request("https://www.faresdream.com/api/meta/pricing-rule", {
    method,
    headers: key === null ? {} : { "x-api-key": key },
  });

test("pricing rule: valid key returns the saved rule, never cached", async () => {
  const res = await respondPricingRule(req(), KEY, saved);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.deepEqual(await res.json(), {
    partner_id: "faresdream",
    version: "2026-11-01T09:30:00.000Z",
    markup_pct: { economy: 0, premium_economy: 0, business: 2, first: 0 },
    discount: { active: false, type: "percentage", value: 0, promo_code: "EAZAIR" },
  });
});

test("pricing rule: missing or wrong key is 401, and the rule is never read", async () => {
  let reads = 0;
  const counting = async () => {
    reads += 1;
    return saved();
  };
  for (const r of [req("GET", null), req("GET", "wrong-key-123")]) {
    const res = await respondPricingRule(r, KEY, counting);
    assert.equal(res.status, 401);
    assert.deepEqual(await res.json(), { error: "unauthorized" });
  }
  const noKeyConfigured = await respondPricingRule(req(), undefined, counting);
  assert.equal(noKeyConfigured.status, 401);
  assert.equal(reads, 0);
});

test("pricing rule: only GET and OPTIONS are allowed", async () => {
  const opts = await respondPricingRule(req("OPTIONS", null), KEY, saved);
  assert.equal(opts.status, 204);
  for (const m of ["POST", "PUT", "PATCH", "DELETE"]) {
    const res = await respondPricingRule(req(m), KEY, saved);
    assert.equal(res.status, 405, m);
  }
});

test("pricing rule: no saved rule means 503, never a made-up rule", async () => {
  const unread = async () => ({ ...(await saved()), version: null });
  const res = await respondPricingRule(req(), KEY, unread);
  assert.equal(res.status, 503);
  assert.deepEqual(await res.json(), { error: "rule_unavailable" });
  const failing = async () => {
    throw new Error("db down");
  };
  assert.equal((await respondPricingRule(req(), KEY, failing)).status, 503);
});

test("the EazAir contract table (docs/fare-gateway.md §5), row by row", () => {
  const cases: [
    number,
    number,
    Partial<Record<CabinKey, number>>,
    Partial<EazairPricingRule["discount"]>,
    number,
    number,
  ][] = [
    [200, 1, {}, { discountType: "flat", discountValue: 5 }, 200, 195],
    [312.4, 2, { economy: 5 }, { discountType: "percentage", discountValue: 4 }, 656, 630],
    [150, 3, {}, { isActive: false }, 450, 450],
    [3, 1, {}, { discountType: "flat", discountValue: 5 }, 3, 0],
    [333, 1, {}, { discountType: "percentage", discountValue: 4 }, 333, 320],
  ];
  for (const [net, travellers, markup, discount, total, final] of cases) {
    const q = quoteEazairPrice(net, "economy", travellers, rule(discount, markup));
    assert.equal(q.total, total, `${net} x${travellers} total`);
    assert.equal(q.finalPrice, final, `${net} x${travellers} final`);
  }
});

test("pricing rule endpoint never imports a fare supplier", () => {
  const src = readFileSync(new URL("../src/lib/meta-pricing-rule.ts", import.meta.url), "utf8");
  assert.doesNotMatch(src, /pkfare|duffel|mcontent|runFareSearch/i);
});

test("zero travellers is priced as one, as on EazAir", () => {
  const rule: EazairPricingRule = {
    markup: { ...ZERO, economy: 5 },
    discount: { isActive: false, discountType: "percentage", discountValue: 0, promoCode: "" },
  };
  assert.deepEqual(
    quoteEazairPrice(200, "economy", 0, rule),
    quoteEazairPrice(200, "economy", 1, rule),
  );
});
