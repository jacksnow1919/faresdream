/**
 * EazAir Book check and payment re-check. SERVER ONLY. Mounted at
 * /api/meta/lock and /api/public/meta/lock through meta-lock-handler.ts.
 *
 * EazAir prices Faresdream itself from its 24 hour supplier cache plus the
 * rule Faresdream publishes at /api/meta/pricing-rule. That cached price is
 * for browsing only. When a traveller clicks Book on Faresdream's row, EazAir
 * sends the offer here and we:
 *
 *   1. search the fare API that produced it again, fresh, for that one trip
 *      (the other APIs only if that one fails or is not set up);
 *   2. find the same flights: carrier, first flight number, origin, final
 *      destination, local departure, local arrival and stops, on each leg;
 *   3. price it with our live EAZAIR rule via quoteEazairPrice (the shared
 *      formula), never with PARTNER_MARKUP_PCT (that stays on /api/meta/search);
 *   4. save it to meta_itineraries so checkout loads it by flight_id;
 *   5. answer with the live price and say whether it moved from EazAir's.
 *
 * Never returns a price we did not just compute from a fresh supplier answer.
 * Every Faresdream supplier normaliser sets `price` to the supplier's price per
 * traveller with no markup (PKFARE adult fare + tax + fees, Duffel's offer
 * total split per traveller, mContent's adult price), which for the adult-only
 * parties locked here is the net price for ONE adult, the formula's input.
 *
 * Ported from Way4Fly (and Flyingscanner before it), 15 Dec 2026.
 */
import type { PkfareNormalisedFare, PkfareSearchQuery } from "./pkfare-types";
import type { EazairPricing } from "./eazair-discount.server";
import { BRAND_DOMAIN } from "./brand.ts";
import { floorAtNet } from "./eazair-discount-guard.ts";
import {
  LOCK_PROVIDERS,
  LOCK_TTL_MINUTES,
  needsRecheck,
  recheckAfterMinutes,
  savedSegment,
  searchForMatch,
  segmentOf,
  type LockOffer,
  type LockProvider,
  type MetaLockInput,
  type MetaLockOutcome,
} from "./meta-lock-match.ts";

export { metaLockSchema } from "./meta-lock-match.ts";

const SUPPLIER_CABIN = {
  economy: "Economy",
  premium_economy: "PremiumEconomy",
  business: "Business",
  first: "First",
} as const;

/** Used only when a supplier gave no tax split: the same share checkout uses. */
const TAX_SHARE = 0.18;

/**
 * One fresh search on one supplier. Throws when the supplier is not set up or
 * paused, so the caller moves on to the next one instead of reading "no fares"
 * as "flight gone". Not logged in provider_searches: that log is the website's.
 */
export async function searchOnce(
  provider: LockProvider,
  query: PkfareSearchQuery,
): Promise<PkfareNormalisedFare[]> {
  const { providerConfigured } = await import("./provider-search.server");
  if (!providerConfigured(provider)) throw new Error(`${provider} not configured`);
  const { isProviderPaused } = await import("./provider-switch.server");
  if (await isProviderPaused(provider)) throw new Error(`${provider} paused`);
  // The airline filter goes only where we know what it filters on. PKfare's
  // own filter may key on the marketing carrier, which can hide a codeshare
  // whose plating carrier is the one we match, so PKfare gets no filter (50
  // results already cover EazAir's 30). Duffel filters on the owning carrier
  // here, in our code; mContent sends it and filters on the same carrierCode.
  const { airline: _airline, ...unfiltered } = query;
  const raw =
    provider === "pkfare"
      ? await (await import("./pkfare.server")).runPkfareSearch(unfiltered)
      : provider === "duffel"
        ? await (await import("./duffel.server")).runDuffelSearch(query, { forMatch: true })
        : await (await import("./mcontent.server")).runMcontentSearch(query);
  const { withAirlineDetails } = await import("./flight-providers");
  const { AIRLINES } = await import("./airlines.gen");
  return raw.map((f) => ({ ...withAirlineDetails(f, AIRLINES), provider }));
}

type FreshQuote =
  | {
      kind: "ok";
      fresh: PkfareNormalisedFare;
      provider: LockProvider;
      pricing: EazairPricing;
      total: number;
      base: number;
      taxes: number;
      finalPrice: number;
      discountApplied: boolean;
    }
  | { kind: "gone" }
  | { kind: "failed"; reason: string };

/** The fresh check shared by the Book lock and the payment re-check. Never cached. */
async function freshQuote(offer: LockOffer, source: LockProvider): Promise<FreshQuote> {
  const wantsReturn = offer.trip_type === "round_trip" && Boolean(offer.return_date);
  const query: PkfareSearchQuery = {
    origin: offer.origin,
    destination: offer.destination,
    departDate: offer.departure_date,
    ...(wantsReturn && offer.return_date ? { returnDate: offer.return_date } : {}),
    adults: offer.passengers.adults,
    children: offer.passengers.children,
    infants: offer.passengers.infants,
    cabinClass: SUPPLIER_CABIN[offer.cabin_class],
    currency: offer.currency,
    // The flight's own carrier: mContent keeps only its first 50 fares and
    // Duffel 100, so without it a busy route can push the flight out of the
    // answer and a real fare would read as gone.
    airline: offer.airline_code,
    solutions: 50,
  };

  const { getEazairPricing, quoteEazairPrice } = await import("./eazair-discount.server");
  const pricingPromise = getEazairPricing();

  // An API that throws (down, rate-limited, not set up) hands over to the
  // next. Only the producing API can say "gone"; a fallback that answers is
  // final either way, so a gone flight never costs more than two searches.
  const found = await searchForMatch(
    source,
    offer,
    (candidate) => searchOnce(candidate, query),
    (candidate, error) => console.warn(`[meta-lock] ${candidate} search failed`, error),
  );
  if (found.kind !== "match") return found;
  const { fare: fresh, provider } = found;

  const pricing = await pricingPromise;
  // This is the binding price. If the rule can't be read, refuse rather than
  // quote the bare supplier fare as if it carried our markup and discount.
  if (!pricing.version) return { kind: "failed", reason: "pricing rule unreadable" };
  if (fresh.currency.toUpperCase() !== offer.currency) {
    return {
      kind: "failed",
      reason: `currency mismatch: supplier ${fresh.currency}, requested ${offer.currency}`,
    };
  }
  const travellers = offer.passengers.adults + offer.passengers.children;
  // Shared formula first, then never below the supplier's net fare: the
  // discount may not be bigger than the markup (eazair-discount-guard.ts).
  const quote = floorAtNet(
    quoteEazairPrice(fresh.price, offer.cabin_class, travellers, pricing),
    fresh.price,
    travellers,
  );
  // Display split only: the supplier's own per-traveller taxes when it gave them.
  const realTaxes =
    typeof fresh.taxes === "number" && fresh.taxes > 0
      ? Math.round(fresh.taxes * travellers)
      : Math.round(quote.total - quote.total / (1 + TAX_SHARE));
  const taxes = Math.min(Math.max(0, realTaxes), quote.total);
  return {
    kind: "ok",
    fresh,
    provider,
    pricing,
    total: quote.total,
    base: quote.total - taxes,
    taxes,
    finalPrice: quote.finalPrice,
    discountApplied: quote.discountApplied,
  };
}

/** The checkout link. Checkout reloads the price from flight_id; the URL is display only. */
export function lockDeepLink(args: {
  searchId: string;
  itineraryId: string;
  offer: LockOffer;
  returnDate: string | null;
  fresh: PkfareNormalisedFare;
  provider: LockProvider;
  total: number;
  base: number;
  taxes: number;
  finalPrice: number;
  promoCode: string | null;
}): string {
  const { offer, fresh } = args;
  const discount = Math.max(0, args.total - args.finalPrice);
  // Same parameter names as /api/meta/search's buildDeepLink, which
  // parseFlightSearch already reads, plus flight_id.
  const params = new URLSearchParams({
    origin: offer.origin,
    destination: offer.destination,
    depart: offer.departure_date,
    return: args.returnDate ?? "",
    cabin: offer.cabin_class,
    price: String(args.total),
    base_fare: String(args.base),
    taxes: String(args.taxes),
    currency: offer.currency,
    airline: fresh.carrierCode,
    airline_name: fresh.airline,
    flight_number: fresh.flightNo,
    provider: args.provider,
    adults: String(offer.passengers.adults),
    children: String(offer.passengers.children),
    infants: String(offer.passengers.infants),
    click_id: args.searchId,
    utm_source: "eazair",
    utm_medium: "meta",
    flight_id: args.itineraryId,
    ...(args.promoCode && discount > 0
      ? {
          promo_code: args.promoCode,
          discount_amount: String(discount),
          final_price: String(args.finalPrice),
        }
      : {}),
  });
  return `https://www.${BRAND_DOMAIN}/flight/booking?${params.toString()}`;
}

/**
 * Parties with children or infants are not locked yet. The shared formula
 * charges a child the adult fare and an infant nothing, while Faresdream's
 * suppliers price both separately, so the saved price would not be what
 * ticketing costs. Owner decision pending (EazAir docs/fare-gateway.md,
 * rollout step 4: "the formula question ... with child and infant fares").
 */
export function partySupported(passengers: LockOffer["passengers"]): boolean {
  return passengers.children === 0 && passengers.infants === 0;
}

export async function runMetaLock(input: MetaLockInput): Promise<MetaLockOutcome> {
  const startedAt = Date.now();
  const { offer, expected } = input;
  if (!partySupported(offer.passengers)) {
    console.warn(
      `[meta-lock] refused: party with children or infants (search_id=${input.search_id})`,
    );
    return { status: 502, body: { error: "lock_failed" } };
  }
  const quote = await freshQuote(offer, offer.source);

  if (quote.kind === "failed") {
    console.error(`[meta-lock] ${quote.reason} (search_id=${input.search_id})`);
    return { status: 502, body: { error: "lock_failed" } };
  }
  if (quote.kind === "gone") {
    console.log(
      `[meta-lock] flight gone: ${offer.airline_code} ${offer.flight_number} ${offer.origin}-${offer.destination} ${offer.departure_date}`,
    );
    return { status: 410, body: { error: "no_longer_available" } };
  }

  const { fresh, provider, pricing, total, base, taxes, finalPrice, discountApplied } = quote;
  const outboundSegment = segmentOf(fresh);
  if (!outboundSegment) {
    console.error(`[meta-lock] fresh fare has no departure time (search_id=${input.search_id})`);
    return { status: 502, body: { error: "lock_failed" } };
  }
  const returnSegment = fresh.inbound ? segmentOf(fresh.inbound) : null;
  const priceChanged = Math.abs(finalPrice - expected.final_price) >= 1;
  const itineraryId = crypto.randomUUID();
  const wantsReturn = offer.trip_type === "round_trip" && Boolean(offer.return_date);
  const returnDate = wantsReturn ? (offer.return_date ?? null) : null;
  const promoCode = discountApplied ? pricing.discount.promoCode : null;

  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("meta_itineraries").insert({
      id: itineraryId,
      search_id: input.search_id,
      partner: "eazair",
      source: provider,
      trip_type: offer.trip_type,
      origin: offer.origin,
      destination: offer.destination,
      cabin_class: offer.cabin_class,
      adults: offer.passengers.adults,
      children: offer.passengers.children,
      infants: offer.passengers.infants,
      airline: fresh.airline,
      airline_code: fresh.carrierCode,
      flight_number: fresh.flightNo,
      depart_date: offer.departure_date,
      return_date: returnDate,
      outbound: outboundSegment,
      return_segment: returnSegment,
      base_fare: base,
      taxes_and_fees: taxes,
      total_price: total,
      final_price: finalPrice,
      net_price_per_adult: fresh.price,
      promo_code: promoCode,
      previous_final_price: priceChanged ? expected.final_price : null,
      currency: offer.currency,
      // A checked fare is good for a short while only; after that the
      // traveller searches again rather than booking an old price.
      expires_at: new Date(Date.now() + LOCK_TTL_MINUTES * 60_000).toISOString(),
    });
    // A lock without a saved row is useless: checkout could not load the
    // price, so fail rather than hand out a dead link.
    if (error) {
      console.error(`[meta-lock] itinerary save failed (search_id=${input.search_id})`, error);
      return { status: 502, body: { error: "lock_failed" } };
    }
  } catch (error) {
    console.error(`[meta-lock] itinerary save threw (search_id=${input.search_id})`, error);
    return { status: 502, body: { error: "lock_failed" } };
  }

  const deepLinkUrl = lockDeepLink({
    searchId: input.search_id,
    itineraryId,
    offer,
    returnDate,
    fresh,
    provider,
    total,
    base,
    taxes,
    finalPrice,
    promoCode,
  });

  console.log(
    `[meta-lock] ok via ${provider} ${offer.origin}-${offer.destination} final=${finalPrice} expected=${expected.final_price} changed=${priceChanged} ms=${Date.now() - startedAt}`,
  );

  return {
    status: 200,
    body: {
      itinerary_id: itineraryId,
      final_price: finalPrice,
      total,
      currency: offer.currency,
      ...(promoCode ? { promo_code: promoCode } : {}),
      price_changed: priceChanged,
      ...(priceChanged ? { previous_final_price: expected.final_price } : {}),
      rule_version: pricing.version,
      source: provider,
      checked_at: new Date().toISOString(),
      deep_link_url: deepLinkUrl,
    },
  };
}

/* --------------------------- payment re-check --------------------------- */

export type RecheckResult =
  | { status: "fresh" }
  | { status: "missing" }
  | { status: "gone" }
  | { status: "failed" }
  | {
      status: "checked";
      changed: boolean;
      finalPrice: number;
      previousFinalPrice: number | null;
    };

const CABINS = ["economy", "premium_economy", "business", "first"] as const;
type Cabin = (typeof CABINS)[number];

/**
 * Called when the traveller submits payment (and again by createBooking). If
 * the saved price is older than recheckAfterMinutes(), run the same fresh
 * check as the lock and update the saved row. Checkout then shows the new
 * price and asks the traveller to confirm before the booking goes through. A
 * fresher price needs no search.
 */
export async function recheckSavedItinerary(id: string): Promise<RecheckResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: row, error } = await supabaseAdmin
    .from("meta_itineraries")
    .select(
      "id, trip_type, origin, destination, cabin_class, adults, children, infants, airline_code, flight_number, depart_date, return_date, outbound, return_segment, total_price, final_price, net_price_per_adult, currency, source, updated_at, expires_at, last_check_failed",
    )
    .eq("id", id)
    .maybeSingle();
  if (error) {
    console.error("[meta-recheck] lookup failed", error);
    return { status: "failed" };
  }
  if (!row || Date.parse(row.expires_at) < Date.now()) return { status: "missing" };

  if (!needsRecheck(row.updated_at, Date.now(), recheckAfterMinutes())) {
    // A check that failed a moment ago is still a failed check: no new
    // search (that's the anti-farming window), but never reported as fresh.
    return row.last_check_failed ? { status: "failed" } : { status: "fresh" };
  }

  const outbound = savedSegment(row.outbound);
  const back = row.return_segment ? savedSegment(row.return_segment) : null;
  const tripType =
    row.trip_type === "round_trip" && row.return_date && back ? "round_trip" : "one_way";
  if (!outbound || !row.depart_date || !row.airline_code || !row.flight_number) {
    console.warn(`[meta-recheck] row ${id} lacks trip details; skipping re-check`);
    return { status: "failed" };
  }
  const cabin: Cabin = (CABINS as readonly string[]).includes(row.cabin_class)
    ? (row.cabin_class as Cabin)
    : "economy";
  const travellers = Math.max(1, row.adults + row.children);
  const previous = Number(row.final_price ?? row.total_price) || 0;

  const source: LockProvider = (LOCK_PROVIDERS as readonly string[]).includes(row.source ?? "")
    ? (row.source as LockProvider)
    : "pkfare";
  const offer: LockOffer = {
    source,
    trip_type: tripType,
    origin: row.origin.toUpperCase(),
    destination: row.destination.toUpperCase(),
    departure_date: row.depart_date,
    return_date: tripType === "round_trip" ? row.return_date : null,
    cabin_class: cabin,
    currency: (row.currency || "USD").toUpperCase(),
    passengers: { adults: row.adults, children: row.children, infants: row.infants },
    // Picks between fare brands of the same flights: the supplier net saved
    // at the lock, so a re-check keeps the brand the traveller clicked.
    net_price_per_person: Math.max(
      1,
      Number(row.net_price_per_adult) || (Number(row.total_price) || 1) / travellers,
    ),
    airline_code: row.airline_code.toUpperCase().slice(0, 2),
    flight_number: row.flight_number,
    outbound_segment: outbound,
    ...(tripType === "round_trip" && back ? { return_segment: back } : {}),
  };

  const quote = await freshQuote(offer, source);
  if (quote.kind !== "ok") {
    // Record the attempt either way, so this row can't be used to run
    // supplier searches again and again: a gone fare is closed, a failed
    // check waits a full re-check window before the next one.
    const now = new Date().toISOString();
    await supabaseAdmin
      .from("meta_itineraries")
      .update(
        quote.kind === "gone"
          ? { updated_at: now, expires_at: now }
          : { updated_at: now, last_check_failed: true },
      )
      .eq("id", id);
    if (quote.kind === "gone") return { status: "gone" };
    console.error(`[meta-recheck] ${quote.reason} (itinerary=${id})`);
    return { status: "failed" };
  }

  const changed = Math.abs(quote.finalPrice - previous) >= 1;
  const { error: saveError } = await supabaseAdmin
    .from("meta_itineraries")
    .update({
      source: quote.provider,
      base_fare: quote.base,
      taxes_and_fees: quote.taxes,
      total_price: quote.total,
      final_price: quote.finalPrice,
      net_price_per_adult: quote.fresh.price,
      promo_code: quote.discountApplied ? quote.pricing.discount.promoCode : null,
      ...(changed ? { previous_final_price: previous } : {}),
      last_check_failed: false,
      // Restart the re-check window from this check. The table trigger sets
      // it too; sending it keeps the window right if the trigger is missing.
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (saveError) {
    console.error(`[meta-recheck] save failed (itinerary=${id})`, saveError);
    return { status: "failed" };
  }

  return {
    status: "checked",
    changed,
    finalPrice: quote.finalPrice,
    previousFinalPrice: changed ? previous : null,
  };
}
