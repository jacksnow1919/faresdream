/**
 * Mission Control → EAZAIR pricing. Reads: any staff. Saving: manager or
 * above, recorded in the Activity log as `eazair_pricing.save`. Storage:
 * eazair-discount.server.ts.
 *
 * This is the rule EazAir applies to its cached supplier fares for Faresdream
 * (markup % per cabin on the whole fare, then one discount). It does not touch
 * the website's prices or the /api/meta/search feed (PARTNER_MARKUP_PCT).
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { EazairDiscountRule, EazairMarkupRule } from "./eazair-quote.ts";
import { discountRuleProblem } from "./eazair-discount-guard.ts";
import { canEditEazairPricing } from "./admin-logic";

export type EazairPricingAdmin =
  | { authorized: false }
  | {
      authorized: true;
      canEdit: boolean;
      /** null until the first save: EazAir then sees no rule and hides Faresdream. */
      version: string | null;
      updatedBy: string | null;
      markup: EazairMarkupRule;
      discount: EazairDiscountRule;
    };

export const getEazairPricingAdmin = createServerFn({ method: "GET" }).handler(
  async (): Promise<EazairPricingAdmin> => {
    const { getAdminActor } = await import("./admin-session.server");
    const actor = await getAdminActor();
    if (!actor) return { authorized: false };
    const { getEazairPricing } = await import("./eazair-discount.server");
    const pricing = await getEazairPricing();
    return {
      authorized: true,
      canEdit: canEditEazairPricing(actor.role),
      version: pricing.version,
      updatedBy: pricing.updatedBy,
      markup: pricing.markup,
      discount: pricing.discount,
    };
  },
);

/** Same limits as the table's checks. */
const pct = z.number().finite().min(0).max(100);

export const eazairPricingInput = z
  .object({
    markup: z.object({
      economy: pct,
      premium_economy: pct,
      business: pct,
      first: pct,
    }),
    discount: z.object({
      isActive: z.boolean(),
      discountType: z.enum(["percentage", "flat"]),
      discountValue: z.number().finite().min(0).max(1000),
      promoCode: z
        .string()
        .trim()
        .regex(/^[A-Za-z0-9]{2,20}$/, "Promo code: 2 to 20 letters or digits.")
        .transform((v) => v.toUpperCase()),
    }),
  })
  .refine((d) => d.discount.discountType !== "percentage" || d.discount.discountValue <= 100, {
    message: "A percentage discount can't be more than 100%.",
  });

type SaveResult = { ok: true } | { ok: false; reason: string };

const describe = (d: z.infer<typeof eazairPricingInput>) => {
  const m = d.markup;
  const off = !d.discount.isActive
    ? "discount off"
    : d.discount.discountType === "percentage"
      ? `${d.discount.discountValue}% off (${d.discount.promoCode})`
      : `$${d.discount.discountValue} off (${d.discount.promoCode})`;
  return `EAZAIR pricing: markup economy ${m.economy}%, premium ${m.premium_economy}%, business ${m.business}%, first ${m.first}%; ${off}`;
};

export const saveEazairPricingRule = createServerFn({ method: "POST" })
  .inputValidator((i: unknown) => eazairPricingInput.parse(i))
  .handler(async ({ data }): Promise<SaveResult> => {
    const { getAdminActor } = await import("./admin-session.server");
    const actor = await getAdminActor();
    if (!actor) return { ok: false, reason: "Your session has expired. Sign in again." };
    if (!canEditEazairPricing(actor.role)) {
      return { ok: false, reason: "Needs a Manager or Superadmin." };
    }
    // The discount may never be bigger than the markup (eazair-discount-guard.ts).
    const problem = discountRuleProblem(data);
    if (problem) return { ok: false, reason: problem };
    try {
      const { saveEazairPricing } = await import("./eazair-discount.server");
      await saveEazairPricing(data, actor.email || "admin");
    } catch (error) {
      console.error("[eazair-pricing] save failed", error);
      return { ok: false, reason: "Could not save. Try again." };
    }
    const { logActivity } = await import("./admin-activity.server");
    await logActivity(actor, {
      action: "eazair_pricing.save",
      entity: "pricing",
      summary: describe(data),
    });
    return { ok: true };
  });
