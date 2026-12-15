/**
 * The EAZAIR discount may never be bigger than the markup (owner, 27 Nov 2026:
 * "discount markup se zyada na ho"), so an EazAir booking is never sold below
 * the supplier's net fare.
 *
 * Two layers, because the shared formula (eazair-quote.ts) must stay identical
 * on EazAir and every partner and so cannot carry the check itself:
 *
 * 1. Saving the rule (`discountRuleProblem`). A percentage discount must fit
 *    inside the smallest cabin markup: d <= 100 * m / (100 + m), which is
 *    exactly "discount in dollars <= markup in dollars" for every fare. Any
 *    active discount needs every cabin marked up, since a cabin at 0% has no
 *    markup to take it from.
 * 2. Pricing a fare (`floorAtNet`). A flat discount can still be bigger than
 *    the markup on a cheap fare, and whole-dollar rounding can shave a dollar
 *    off a percentage one. The Book check and the payment re-check therefore
 *    never charge less than the supplier's net fare for the party. When that
 *    raises EazAir's number, the lock reports price_changed and checkout says
 *    so, as for any other fare change.
 *
 * Pure module, no path aliases: used by the console, the server save, the
 * lock and the tests.
 */
import type { CabinKey, EazairPricingRule, EazairQuote } from "./eazair-quote.ts";

const CABIN_NAMES: Record<CabinKey, string> = {
  economy: "Economy",
  premium_economy: "Premium economy",
  business: "Business",
  first: "First",
};

/** The largest percentage discount that stays inside a markup of `markupPct`. */
export function maxPercentDiscount(markupPct: number): number {
  const m = Math.max(0, Number(markupPct) || 0);
  // Two decimals, rounded down, so the shown limit is itself allowed.
  return Math.floor(((100 * m) / (100 + m)) * 100) / 100;
}

/** Why this rule can't be saved, or null when the discount fits inside the markup. */
export function discountRuleProblem(rule: EazairPricingRule): string | null {
  const { isActive, discountType, discountValue } = rule.discount;
  if (!isActive || !(discountValue > 0)) return null;

  const cabins = Object.keys(CABIN_NAMES) as CabinKey[];
  const lowest = cabins.reduce((a, b) =>
    (Number(rule.markup[b]) || 0) < (Number(rule.markup[a]) || 0) ? b : a,
  );
  const lowestPct = Number(rule.markup[lowest]) || 0;
  if (lowestPct <= 0) {
    return `${CABIN_NAMES[lowest]} has no markup, so a discount there would sell below the supplier fare. Set a markup for every cabin first, or turn the discount off.`;
  }
  if (discountType === "percentage") {
    const max = maxPercentDiscount(lowestPct);
    if (discountValue > max) {
      return `The discount can't be bigger than the markup. With ${CABIN_NAMES[lowest]} at ${lowestPct}%, the most it can be is ${max}%.`;
    }
  }
  return null;
}

/**
 * Never below the supplier's net fare for the party. Returns the quote
 * unchanged when it already covers the net, which is every case where no
 * discount is applied.
 */
export function floorAtNet(
  quote: EazairQuote,
  netPerAdult: number,
  travellers: number,
): EazairQuote {
  const netTotal = Math.ceil(Math.max(0, netPerAdult) * Math.max(0, travellers));
  const floor = Math.min(quote.total, netTotal);
  if (quote.finalPrice >= floor) return quote;
  return { total: quote.total, finalPrice: floor, discountApplied: floor < quote.total };
}
