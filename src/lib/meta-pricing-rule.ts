/**
 * GET /api/meta/pricing-rule: the pricing rule EazAir reads so it can work out
 * Faresdream's price itself with the shared formula (eazair-quote.ts).
 *
 * - x-api-key must match META_SEARCH_API_KEY (constant-time compare), else 401.
 * - GET and OPTIONS only; anything else is 405.
 * - If the rule can't be read (version null), 503. Never a made-up rule.
 * - Never calls a fare supplier: it only reads the settings row.
 *
 * The request logic is pure (no path aliases) so it can be unit tested; the
 * route files pass in the key and the database read.
 *
 * Ported to Faresdream from Way4Fly / Flyingscanner, 15 Dec 2026.
 */
import type { EazairDiscountRule, EazairMarkupRule } from "./eazair-quote.ts";

/** EazAir's slug for this site (flight-partners.ts there), also meta-search.server BRAND_SLUG. */
export const PARTNER_ID = "faresdream";

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type, x-api-key",
  "access-control-max-age": "86400",
};

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...CORS_HEADERS,
      ...extra,
    },
  });

/** Compares two strings in time that doesn't depend on where they differ. */
export const timingSafeEqual = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export type PricingRuleSource = () => Promise<{
  discount: EazairDiscountRule;
  markup: EazairMarkupRule;
  version: string | null;
}>;

export type PricingRuleBody = {
  partner_id: string;
  version: string;
  markup_pct: EazairMarkupRule;
  discount: {
    active: boolean;
    type: "percentage" | "flat";
    value: number;
    promo_code: string;
  };
};

export async function respondPricingRule(
  request: Request,
  expectedKey: string | undefined,
  loadPricing: PricingRuleSource,
): Promise<Response> {
  const method = request.method.toUpperCase();
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...CORS_HEADERS, "cache-control": "no-store" },
    });
  }
  if (method !== "GET") {
    return json({ error: "method_not_allowed" }, 405, { allow: "GET, OPTIONS" });
  }

  const provided = (request.headers.get("x-api-key") ?? "").trim();
  if (!expectedKey || !provided || !timingSafeEqual(provided, expectedKey)) {
    return json({ error: "unauthorized" }, 401);
  }

  let pricing: Awaited<ReturnType<PricingRuleSource>>;
  try {
    pricing = await loadPricing();
  } catch (e) {
    console.error("[meta/pricing-rule] could not read the rule", e);
    return json({ error: "rule_unavailable" }, 503);
  }
  if (!pricing.version) return json({ error: "rule_unavailable" }, 503);

  const body: PricingRuleBody = {
    partner_id: PARTNER_ID,
    version: pricing.version,
    markup_pct: {
      economy: pricing.markup.economy,
      premium_economy: pricing.markup.premium_economy,
      business: pricing.markup.business,
      first: pricing.markup.first,
    },
    discount: {
      active: pricing.discount.isActive,
      type: pricing.discount.discountType,
      value: pricing.discount.discountValue,
      promo_code: pricing.discount.promoCode,
    },
  };
  return json(body);
}

/** The handler both route files mount. */
export const handlePricingRule = async ({ request }: { request: Request }) =>
  respondPricingRule(request, process.env["META_SEARCH_API_KEY"]?.trim(), async () => {
    const { getEazairPricing } = await import("./eazair-discount.server.ts");
    return getEazairPricing();
  });
