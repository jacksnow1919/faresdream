/**
 * The shared EazAir price formula. This is the contract with EazAir: EazAir
 * searches the fare suppliers once and works out each partner's price itself
 * from the rule the partner publishes at /api/meta/pricing-rule, so this site
 * and EazAir must reach exactly the same number. Way4Fly and Flyingscanner
 * run the same formula (src/lib/eazair-quote.ts there).
 *
 *   net         = supplier price for ONE adult
 *   travellers  = adults + children        (infants not counted)
 *   pct         = markup[cabin]
 *   per_person  = pct > 0 ? round(net * (1 + pct / 100)) : net
 *   total       = per_person * travellers
 *   discount    = (isActive and discountValue > 0)
 *                   ? (percentage ? round(total * value / 100) : round(value))
 *                   : 0
 *   finalPrice  = max(0, total - discount)
 *   discountApplied = finalPrice < total
 *
 * round is Math.round (whole dollars). A flat discount applies once per
 * booking, not per traveller. Do not change this without changing EazAir and
 * every partner site at the same time.
 *
 * Pure module, no path aliases: imported by the server pricing path, the
 * admin preview and the unit tests.
 *
 * Ported to Faresdream from Way4Fly (which took it from Flyingscanner),
 * 15 Dec 2026. The numbers must not differ from either.
 */

export type EazairDiscountRule = {
  isActive: boolean;
  discountType: "percentage" | "flat";
  discountValue: number;
  promoCode: string;
};

export type CabinKey = "economy" | "premium_economy" | "business" | "first";

export type EazairMarkupRule = Record<CabinKey, number>;

export type EazairPricingRule = {
  discount: EazairDiscountRule;
  markup: EazairMarkupRule;
};

export type EazairQuote = {
  /** Marked-up price for all paying travellers, before any discount. */
  total: number;
  /** What the traveller pays: total minus the discount, never below 0. */
  finalPrice: number;
  discountApplied: boolean;
};

export function quoteEazairPrice(
  net: number,
  cabin: CabinKey,
  travellers: number,
  pricing: EazairPricingRule,
): EazairQuote {
  const pct = Number(pricing.markup[cabin]) || 0;
  const perPerson = pct > 0 ? Math.round(net * (1 + pct / 100)) : net;
  const total = perPerson * Math.max(1, travellers);
  const { isActive, discountType, discountValue } = pricing.discount;
  const discount =
    isActive && discountValue > 0
      ? discountType === "percentage"
        ? Math.round((total * discountValue) / 100)
        : Math.round(discountValue)
      : 0;
  const finalPrice = Math.max(0, total - discount);
  return { total, finalPrice, discountApplied: finalPrice < total };
}
