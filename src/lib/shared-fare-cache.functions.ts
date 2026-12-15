/**
 * Website search through EazAir's shared fare cache, and the live check when
 * checkout opens a fare that came from it. Rules: .claude/rules/shared-fare-cache.md.
 *
 * Off unless SHARED_FARE_CACHE is "on". EazAir must also list "faresdream" in
 * its FARE_CACHE_CLIENTS. Either side off, a miss, a timeout or an error: the
 * page runs its normal live search on every flight API, exactly as before.
 *
 * Pricing: Faresdream's website shows each supplier's own price with no markup,
 * so cached (net) fares are shown the same way and nothing is added here.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { querySchema } from "./pkfare.functions";
import type { PkfareNormalisedFare } from "./pkfare-types";
import type { SharedCacheAnswer } from "./shared-fare-cache";

const DEFAULT_URL = "https://www.eazair.com/api/public/fare-cache";
/** EazAir's name for this site; it must be on EazAir's FARE_CACHE_CLIENTS. */
const PARTNER_SLUG = "faresdream";
/** EazAir answers hits only, in well under a second; past this the live search runs. */
const TIMEOUT_MS = 2_500;
/** Fewer fares than this and the live search (all three APIs) runs instead. */
const MIN_FARES = 10;
/** A cached fare older than a day is never shown. */
const MAX_AGE_MS = 24 * 3_600_000;

const CABIN_KEY = {
  Economy: "economy",
  PremiumEconomy: "premium_economy",
  Business: "business",
  First: "first",
} as const;

type Query = z.infer<typeof querySchema>;

export function sharedCacheEnabled(): boolean {
  return (process.env["SHARED_FARE_CACHE"] ?? "").trim().toLowerCase() === "on";
}

async function askEazair(query: Query): Promise<SharedCacheAnswer | null> {
  const key = (process.env["META_SEARCH_API_KEY"] ?? "").trim();
  if (!key) return null;
  const url = (process.env["SHARED_FARE_CACHE_URL"] ?? "").trim() || DEFAULT_URL;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-partner": PARTNER_SLUG,
        "x-api-key": key,
      },
      body: JSON.stringify({
        origin: query.origin.toUpperCase(),
        destination: query.destination.toUpperCase(),
        departure_date: query.departDate,
        return_date: query.returnDate ?? null,
        cabin_class: CABIN_KEY[query.cabinClass ?? "Business"],
        adults: query.adults ?? 1,
        children: 0,
        infants: 0,
        currency: "USD",
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.warn(`[shared-cache] EazAir answered ${res.status}`);
      return null;
    }
    const body = (await res.json()) as SharedCacheAnswer;
    return body && body.ok === true && Array.isArray(body.fares) ? body : null;
  } catch (error) {
    console.warn("[shared-cache] EazAir unreachable or slow", error);
    return null;
  }
}

export type SharedSearchResult = {
  fares: PkfareNormalisedFare[];
  /** ISO time EazAir really checked these fares with the supplier. */
  checkedAt: string;
};

/**
 * The shared-cache result for this search, or null so the page runs its live
 * search. Only USD searches: every supplier prices in USD and the display
 * currency is converted in the browser.
 */
export const readSharedCache = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => querySchema.parse(input))
  .handler(async ({ data }): Promise<SharedSearchResult | { off: true } | null> => {
    // "off" lets the page skip this call for the rest of the visit.
    if (!sharedCacheEnabled()) return { off: true };
    if ((data.currency ?? "USD").toUpperCase() !== "USD") return null;
    // EazAir keeps one blended price per traveller, so a party with children
    // or infants would show a wrong per-person price; and an airline filter
    // is a supplier-side filter the cached list never had. Both go live.
    if ((data.children ?? 0) > 0 || (data.infants ?? 0) > 0 || data.airline) return null;
    if (!/^[A-Za-z]{3}$/.test(data.origin) || !/^[A-Za-z]{3}$/.test(data.destination)) return null;
    const { admitCacheRead } = await import("./search-guard.server");
    if (!admitCacheRead()) return null;

    const answer = await askEazair(data);
    if (!answer) return null;
    const age = Date.now() - Date.parse(answer.checked_at);
    if (!Number.isFinite(age) || age > MAX_AGE_MS) return null;

    const { toWebsiteFare } = await import("./shared-fare-cache");
    const { LIST_CURRENCY, withAirlineDetails } = await import("./flight-providers");
    const { AIRLINES } = await import("./airlines.gen");
    const { withoutPausedFares } = await import("./provider-switch.server");
    const { providerConfigured } = await import("./provider-search.server");
    const cabin = data.cabinClass ?? "Business";
    const fares = await withoutPausedFares(
      answer.fares
        .map((c) => toWebsiteFare(c, cabin))
        .filter((f): f is PkfareNormalisedFare => f !== null && f.currency === LIST_CURRENCY)
        // A supplier Faresdream has no keys for could never be checked at
        // checkout, so its cached fares are not shown.
        .filter((f) => !f.provider || providerConfigured(f.provider))
        .map((f) => withAirlineDetails(f, AIRLINES)),
    );
    // Few fares usually means one API answered thinly: the merged live search
    // shows more flights, so it runs instead.
    if (fares.length < MIN_FARES) return null;
    console.info(
      `[shared-cache] ${data.origin}-${data.destination} ${data.departDate}: ${fares.length} fares, checked ${answer.checked_at}`,
    );
    return { fares, checkedAt: answer.checked_at };
  });

const ymd = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const checkoutFareInput = z.object({
  provider: z.enum(["pkfare", "duffel", "mcontent"]),
  origin: z.string().regex(/^[A-Za-z]{3}$/),
  destination: z.string().regex(/^[A-Za-z]{3}$/),
  departDate: ymd,
  returnDate: ymd.optional(),
  cabinClass: z.enum(["Economy", "PremiumEconomy", "Business", "First"]),
  carrier: z.string().regex(/^[A-Za-z0-9]{2}$/),
  flightNo: z.string().min(1).max(40),
  departTime: z.string().max(8),
  arriveDate: ymd,
  arriveTime: z.string().max(8),
  stops: z.number().int().min(0).max(5),
  retFlightNo: z.string().max(40).optional(),
  retDepartTime: z.string().max(8).optional(),
  retArriveDate: ymd.optional(),
  retArriveTime: z.string().max(8).optional(),
  retStops: z.number().int().min(0).max(5).optional(),
  adults: z.number().int().min(1).max(9),
  /** The price shown for the whole party (checkout's `price`). */
  shownTotal: z.number().positive(),
  /** The supplier's net per adult behind the shown price. */
  netPrice: z.number().positive().optional(),
});

export type CheckoutRefresh =
  | { status: "ok"; price: number; baseFare: number; taxes: number; changed: boolean }
  | { status: "gone" }
  | { status: "failed" };

/**
 * One live search for the fare checkout opened from a shared-cache result,
 * shown exactly like a live website result (the supplier's own price, no
 * markup). Amounts are for the whole party, as checkout's `price` is.
 * "ok" with changed=true means checkout shows "Price updated". "failed" (no
 * supplier answered) keeps the shown price; the travel desk confirms before
 * any charge.
 */
export const refreshCachedFare = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => checkoutFareInput.parse(input))
  .handler(async ({ data }): Promise<CheckoutRefresh> => {
    const { admitSearch } = await import("./search-guard.server");
    if (!(await admitSearch(data.provider))) return { status: "failed" };
    const { checkoutOffer } = await import("./shared-fare-cache");
    const offer = checkoutOffer({
      ...data,
      cabinClass: CABIN_KEY[data.cabinClass],
      currency: "USD",
      shownPrice: data.shownTotal / data.adults,
    });
    if (!offer) return { status: "failed" };

    const query = {
      origin: offer.origin,
      destination: offer.destination,
      departDate: offer.departure_date,
      ...(offer.return_date ? { returnDate: offer.return_date } : {}),
      adults: offer.passengers.adults,
      children: 0,
      infants: 0,
      cabinClass: data.cabinClass,
      currency: "USD",
      // Same reason as the Book check: a capped answer must still hold this flight.
      airline: offer.airline_code,
      solutions: 50,
    };
    const { searchOnce } = await import("./meta-lock.server");
    const { searchForMatch } = await import("./meta-lock-match");
    try {
      const found = await searchForMatch(
        offer.source,
        offer,
        (p) => searchOnce(p, query),
        (p, e) => console.warn(`[shared-cache] checkout ${p} search failed`, e),
      );
      if (found.kind === "gone") return { status: "gone" };
      if (found.kind !== "match") return { status: "failed" };
      if (found.fare.currency.toUpperCase() !== "USD") return { status: "failed" };
      const adults = offer.passengers.adults;
      const price = found.fare.price * adults;
      const taxes =
        found.fare.taxes !== undefined && found.fare.baseFare !== undefined
          ? Math.min(price, found.fare.taxes * adults)
          : 0;
      return {
        status: "ok",
        price,
        baseFare: price - taxes,
        taxes,
        changed: Math.abs(price - data.shownTotal) >= 1,
      };
    } catch (error) {
      console.error("[shared-cache] checkout refresh failed", error);
      return { status: "failed" };
    }
  });
