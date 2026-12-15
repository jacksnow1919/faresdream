/**
 * The EAZAIR discount may never be bigger than the markup (owner, 27 Nov 2026).
 * Save-time check plus the never-below-net floor at the Book check.
 * Run: node --test scripts/eazair-discount-guard.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { quoteEazairPrice, type EazairPricingRule } from "../src/lib/eazair-quote.ts";
import {
  discountRuleProblem,
  floorAtNet,
  maxPercentDiscount,
} from "../src/lib/eazair-discount-guard.ts";

const rule = (
  markup: number | Partial<EazairPricingRule["markup"]>,
  discountType: "percentage" | "flat",
  discountValue: number,
  isActive = true,
): EazairPricingRule => {
  const all = typeof markup === "number" ? markup : 10;
  return {
    markup: {
      economy: all,
      premium_economy: all,
      business: all,
      first: all,
      ...(typeof markup === "number" ? {} : markup),
    },
    discount: { isActive, discountType, discountValue, promoCode: "EAZAIR" },
  };
};

test("max percentage discount equals the markup in dollars", () => {
  assert.equal(maxPercentDiscount(0), 0);
  assert.equal(maxPercentDiscount(10), 9.09);
  assert.equal(maxPercentDiscount(25), 20);
  assert.equal(maxPercentDiscount(100), 50);
});

test("no discount, or a discount that is off, is always fine", () => {
  assert.equal(discountRuleProblem(rule(0, "percentage", 0)), null);
  assert.equal(discountRuleProblem(rule(0, "percentage", 50, false)), null);
});

test("a discount needs a markup on every cabin", () => {
  assert.match(discountRuleProblem(rule(0, "percentage", 5)) ?? "", /no markup/);
  assert.match(discountRuleProblem(rule({ first: 0 }, "flat", 10)) ?? "", /First has no markup/);
});

test("a percentage discount bigger than the smallest markup is refused", () => {
  assert.equal(discountRuleProblem(rule(10, "percentage", 9)), null);
  assert.equal(discountRuleProblem(rule(10, "percentage", 9.09)), null);
  assert.match(
    discountRuleProblem(rule(10, "percentage", 10)) ?? "",
    /at most|most it can be is 9.09%/,
  );
  // Economy is the lowest at 5%: 5% off is more than 5% on.
  assert.match(discountRuleProblem(rule({ economy: 5 }, "percentage", 5)) ?? "", /Economy at 5%/);
});

test("every allowed percentage rule keeps the price at or above net (rounding floor aside)", () => {
  for (const m of [1, 5, 8, 10, 15, 25, 50, 100]) {
    const d = maxPercentDiscount(m);
    for (const net of [49, 99.5, 120, 333.33, 999, 4321]) {
      for (const travellers of [1, 2, 9]) {
        const q = floorAtNet(
          quoteEazairPrice(net, "economy", travellers, rule(m, "percentage", d)),
          net,
          travellers,
        );
        assert.ok(q.finalPrice >= Math.min(q.total, Math.ceil(net * travellers)), `${m}% ${net}`);
      }
    }
  }
});

test("a flat discount bigger than the markup on a cheap fare is floored at net", () => {
  // $100 fare, 10% markup = $110, $50 off would be $60: charged $100.
  const raw = quoteEazairPrice(100, "economy", 1, rule(10, "flat", 50));
  assert.equal(raw.finalPrice, 60);
  const charged = floorAtNet(raw, 100, 1);
  assert.deepEqual(charged, { total: 110, finalPrice: 100, discountApplied: true });
});

test("the floor leaves a fare that already covers net untouched", () => {
  const raw = quoteEazairPrice(1000, "economy", 2, rule(10, "flat", 50));
  assert.deepEqual(floorAtNet(raw, 1000, 2), raw);
  const noDiscount = quoteEazairPrice(250, "economy", 1, rule(0, "percentage", 0));
  assert.deepEqual(floorAtNet(noDiscount, 250, 1), noDiscount);
});

test("the server save, the console and the Book check all use the guard", () => {
  const save = readFileSync(
    new URL("../src/lib/eazair-pricing.functions.ts", import.meta.url),
    "utf8",
  );
  assert.match(save, /discountRuleProblem\(data\)/);
  const panel = readFileSync(
    new URL("../src/components/admin/EazairPricingPanel.tsx", import.meta.url),
    "utf8",
  );
  assert.match(panel, /discountRuleProblem\(rule\)/);
  const lock = readFileSync(new URL("../src/lib/meta-lock.server.ts", import.meta.url), "utf8");
  assert.match(lock, /floorAtNet\(\s*quoteEazairPrice\(/);
});

test("createBooking re-checks the saved fare itself and never falls back to the browser price", () => {
  const src = readFileSync(new URL("../src/lib/bookings.functions.ts", import.meta.url), "utf8");
  assert.match(src, /recheckSavedItinerary\(data\.metaItineraryId\)/);
  assert.match(src, /throw new Error\(FARE_CHANGED_ERROR\)/);
  assert.match(src, /throw new Error\(FARE_GONE_ERROR\)/);
  const lock = readFileSync(new URL("../src/lib/meta-lock.server.ts", import.meta.url), "utf8");
  assert.match(lock, /expires_at: new Date\(Date\.now\(\) \+ LOCK_TTL_MINUTES/);
});
