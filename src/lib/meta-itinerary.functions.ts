/**
 * Checkout's view of an EazAir itinerary saved by the Book check
 * (meta-lock.server.ts). Loaded by ?flight_id= so the price comes from our
 * database, not from link fields a traveller could edit.
 *
 * Ported from Way4Fly / Flyingscanner, 15 Dec 2026.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type MetaItinerary = {
  id: string;
  origin: string;
  destination: string;
  airline: string;
  flightNo: string;
  departDate: string;
  returnDate: string | null;
  adults: number;
  children: number;
  infants: number;
  currency: string;
  baseFare: number;
  taxes: number;
  /** Marked-up total for every paying traveller, before the EAZAIR discount. */
  totalPrice: number;
  /** What the traveller pays. Null only on a malformed row. */
  finalPrice: number | null;
  promoCode: string | null;
  /** Set when the Book check or the payment re-check found the fare had moved. */
  previousFinalPrice: number | null;
};

const idInput = z.object({ id: z.string().uuid() });

export const getMetaItinerary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => idInput.parse(input))
  .handler(async ({ data }): Promise<MetaItinerary | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("meta_itineraries")
      .select(
        "id, origin, destination, airline, airline_code, flight_number, depart_date, return_date, adults, children, infants, currency, base_fare, taxes_and_fees, total_price, final_price, promo_code, previous_final_price, outbound, expires_at",
      )
      .eq("id", data.id)
      .maybeSingle();

    if (error) {
      console.error("[getMetaItinerary] lookup failed", error);
      return null;
    }
    if (!row) return null;
    // An expired lock is not honoured: the traveller searches again.
    if (Date.parse(row.expires_at) < Date.now()) return null;

    const outbound = (row.outbound ?? {}) as { flight_number?: string };
    return {
      id: row.id,
      origin: row.origin,
      destination: row.destination,
      airline: row.airline,
      flightNo: outbound.flight_number ?? row.flight_number ?? "",
      departDate: row.depart_date ?? "",
      returnDate: row.return_date ?? null,
      adults: row.adults,
      children: row.children,
      infants: row.infants,
      currency: (row.currency || "USD").toUpperCase(),
      baseFare: Number(row.base_fare) || 0,
      taxes: Number(row.taxes_and_fees) || 0,
      totalPrice: Number(row.total_price) || 0,
      finalPrice: row.final_price === null ? null : Number(row.final_price),
      promoCode: row.promo_code?.trim() || null,
      previousFinalPrice:
        row.previous_final_price === null ? null : Number(row.previous_final_price),
    };
  });

/**
 * Re-checks a saved EazAir itinerary's price when the traveller submits
 * payment, if it was priced more than CHECKOUT_RECHECK_MINUTES (default 20)
 * ago. One fresh supplier search at most; a fresher price needs none.
 */
export const recheckMetaItinerary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => idInput.parse(input))
  .handler(async ({ data }) => {
    const { recheckSavedItinerary } = await import("./meta-lock.server");
    try {
      return await recheckSavedItinerary(data.id);
    } catch (error) {
      console.error("[recheckMetaItinerary] failed", error);
      return { status: "failed" as const };
    }
  });
