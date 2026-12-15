/**
 * The pure half of the EazAir lock check: the request schema, the same-trip
 * match and the fare-brand pick. No database, no supplier, no path aliases, so
 * tests can load it directly. The server half is meta-lock.server.ts.
 *
 * Adapted from ASAirspace PR #63 (the same code Business Class Deal runs).
 * Ported to Faresdream from Way4Fly / Flyingscanner, 15 Dec 2026, with
 * Way4Fly's review fixes (fallback 410, zero-padded flight numbers, brand
 * pinning). Faresdream's fares carry the return trip as `inbound` and the
 * local arrival date on each segment's `arriveAt`, so `arriveDateOf` reads it
 * from there; nothing is estimated.
 */
import { z } from "zod";
import type { FareSegment, PkfareNormalisedFare } from "./pkfare-types.ts";
import { arrivalIso, clockOf, departureIso } from "./fare-times.ts";

const iata = z
  .string()
  .trim()
  .regex(/^[A-Za-z]{3}$/)
  .transform((v) => v.toUpperCase());
const isoDate = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/);
/**
 * The supplier's LOCAL wall-clock time at that airport, "YYYY-MM-DDTHH:MM",
 * never converted to UTC. Seconds and any zone suffix are ignored.
 */
const isoDateTime = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/);

const segmentInput = z
  .object({
    departure_time: isoDateTime,
    arrival_time: isoDateTime,
    stops: z.number().int().min(0).max(5),
    flight_number: z.string().trim().min(1).max(40).optional(),
  })
  .passthrough();

export const LOCK_PROVIDERS = ["mcontent", "duffel", "pkfare"] as const;
export type LockProvider = (typeof LOCK_PROVIDERS)[number];

export const metaLockSchema = z.object({
  search_id: z.string().trim().min(1).max(120),
  offer: z
    .object({
      /** The fare API that produced this fare; the lock re-searches that one. */
      source: z.enum(LOCK_PROVIDERS),
      trip_type: z.enum(["one_way", "round_trip"]),
      origin: iata,
      destination: iata,
      departure_date: isoDate,
      return_date: isoDate.nullable().optional(),
      cabin_class: z.enum(["economy", "premium_economy", "business", "first"]),
      currency: z
        .string()
        .trim()
        .regex(/^[A-Za-z]{3}$/)
        .transform((v) => v.toUpperCase()),
      passengers: z.object({
        adults: z.number().int().min(1).max(9),
        children: z.number().int().min(0).max(9).default(0),
        infants: z.number().int().min(0).max(9).default(0),
      }),
      /** Used only to pick between fare brands of the same flights; never priced from. */
      net_price_per_person: z.number().positive(),
      /** The fare's owning or plating carrier, as the normalisers set carrierCode. */
      airline_code: z
        .string()
        .trim()
        .regex(/^[A-Za-z0-9]{2}$/)
        .transform((v) => v.toUpperCase()),
      airline_name: z.string().trim().max(120).optional(),
      flight_number: z.string().trim().min(1).max(40),
      outbound_segment: segmentInput,
      return_segment: segmentInput.optional(),
      checked_at: z.string().trim().max(40).optional(),
    })
    .refine((o) => o.trip_type === "round_trip" || !o.return_segment, {
      message: "one_way offers must not carry a return_segment",
    })
    .refine((o) => o.trip_type === "one_way" || (o.return_date && o.return_segment), {
      message: "round_trip offers need return_date and return_segment",
    }),
  expected: z.object({
    rule_version: z.string().trim().max(60).nullable().optional(),
    total: z.number().nonnegative(),
    final_price: z.number().nonnegative(),
  }),
});

export type MetaLockInput = z.infer<typeof metaLockSchema>;
export type LockOffer = MetaLockInput["offer"];

export type MetaLockOutcome =
  | { status: 200; body: Record<string, unknown> }
  | { status: 410; body: { error: "no_longer_available" } }
  | { status: 502; body: { error: "lock_failed" } };

/** Upper-case letters and digits only: "AA 1234" and "aa1234" compare equal. */
function norm(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Flight numbers with or without the carrier prefix ("1234" vs "AA1234"), and
 * with or without leading zeros ("BA 0117" vs "BA117"): suppliers and EazAir
 * disagree on the zeros.
 */
export function sameFlightNumber(a: string, b: string, carrier: string): boolean {
  const strip = (v: string) => {
    const n = norm(v);
    const digits = n.startsWith(carrier) ? n.slice(carrier.length) : n;
    return digits.replace(/^0+(?=\d)/, "");
  };
  return norm(a) === norm(b) || strip(a) === strip(b);
}

/** "YYYY-MM-DDTHH:MM" from the supplier's local date and time ("9:40" padded). */
function localStamp(date: string | undefined, time: string): string {
  return `${date ?? ""}T${clockOf(time)}`;
}

const DAY = /^\d{4}-\d{2}-\d{2}/;

/**
 * The journey's local arrival date: the one stated on the journey (shared-cache
 * fares), else the last flight's local arrival stamp. Undefined when the
 * supplier gave neither, and then the trip can't be pinned. Never estimated.
 */
export function arriveDateOf(journey: {
  arriveDate?: string | undefined;
  segments?: FareSegment[] | undefined;
}): string | undefined {
  if (journey.arriveDate && DAY.test(journey.arriveDate)) return journey.arriveDate.slice(0, 10);
  const last = journey.segments?.at(-1)?.arriveAt ?? "";
  return DAY.test(last) ? last.slice(0, 10) : undefined;
}

/**
 * Normalised fares carry only the FIRST flight number of a connection, so the
 * rest of the routing is pinned by origin, final destination, departure,
 * arrival and stop count on each leg: a different onward connection or a
 * different arrival airport does not match.
 */
export function isSameTrip(fare: PkfareNormalisedFare, offer: LockOffer): boolean {
  const carrier = offer.airline_code;
  const out = offer.outbound_segment;
  if (norm(fare.carrierCode) !== carrier) return false;
  if (!sameFlightNumber(fare.flightNo, offer.flight_number, carrier)) return false;
  if (fare.origin.toUpperCase() !== offer.origin) return false;
  if (fare.destination.toUpperCase() !== offer.destination) return false;
  if (localStamp(fare.departDate, fare.departTime) !== out.departure_time.slice(0, 16))
    return false;
  // No local arrival date from the supplier: the connection can't be pinned.
  const arriveDate = arriveDateOf(fare);
  if (!arriveDate) return false;
  if (localStamp(arriveDate, fare.arriveTime) !== out.arrival_time.slice(0, 16)) return false;
  if (fare.stops !== out.stops) return false;

  const back = offer.return_segment;
  if (!back) return !fare.inbound;
  const leg = fare.inbound;
  if (!leg) return false;
  if (back.flight_number && !sameFlightNumber(leg.flightNo, back.flight_number, carrier))
    return false;
  if (leg.origin.toUpperCase() !== offer.destination) return false;
  if (leg.destination.toUpperCase() !== offer.origin) return false;
  if (localStamp(leg.departDate, leg.departTime) !== back.departure_time.slice(0, 16)) return false;
  const legArrive = arriveDateOf(leg);
  if (!legArrive) return false;
  if (localStamp(legArrive, leg.arriveTime) !== back.arrival_time.slice(0, 16)) return false;
  return leg.stops === back.stops;
}

/**
 * Several fares can fly exactly the same flights (refundable and
 * non-refundable brands, say). Pick the one whose per-adult price is closest
 * to what EazAir showed, so the traveller gets the product they clicked; ties
 * go to the cheaper. Deterministic for the same inputs.
 */
export function pickMatch(
  fares: PkfareNormalisedFare[],
  offer: LockOffer,
): PkfareNormalisedFare | null {
  const matches = fares.filter((fare) => isSameTrip(fare, offer));
  if (matches.length === 0) return null;
  const target = offer.net_price_per_person;
  return matches.reduce((best, fare) => {
    const gap = Math.abs(fare.price - target);
    const bestGap = Math.abs(best.price - target);
    return gap < bestGap || (gap === bestGap && fare.price < best.price) ? fare : best;
  });
}

export type ProviderSearchOutcome =
  | { kind: "match"; fare: PkfareNormalisedFare; provider: LockProvider }
  | { kind: "gone" }
  | { kind: "failed"; reason: string };

/**
 * Searches the producing API first; the others only if it throws. Only the
 * producing API may say "gone": a fallback that answers without the flight
 * may simply not sell it, so that is a failure (EazAir shows "couldn't
 * confirm"), never "no longer available".
 */
export async function searchForMatch(
  source: LockProvider,
  offer: LockOffer,
  search: (provider: LockProvider) => Promise<PkfareNormalisedFare[]>,
  onError: (provider: LockProvider, error: unknown) => void = () => {},
): Promise<ProviderSearchOutcome> {
  let answeredWithoutMatch = false;
  for (const candidate of providerOrder(source)) {
    let fares: PkfareNormalisedFare[];
    try {
      fares = await search(candidate);
    } catch (error) {
      onError(candidate, error);
      continue;
    }
    const fare = pickMatch(fares, offer);
    if (fare) return { kind: "match", fare, provider: candidate };
    if (candidate === source) return { kind: "gone" };
    answeredWithoutMatch = true;
    break;
  }
  return {
    kind: "failed",
    reason: answeredWithoutMatch ? "fallback provider had no match" : "no provider answered",
  };
}

/** The producing API first, then the others, which are tried ONLY if it throws. */
export function providerOrder(source: LockProvider): LockProvider[] {
  return [source, ...LOCK_PROVIDERS.filter((p) => p !== source)];
}

/** A saved leg: airport-local clocks, the real arrival or null (never estimated). */
export type LockSegment = {
  flight_number: string;
  departure_time: string;
  arrival_time: string | null;
  duration_minutes: number;
  stops: number;
};

export function segmentOf(leg: {
  flightNo: string;
  departDate: string;
  departTime: string;
  arriveDate?: string | undefined;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  segments?: FareSegment[] | undefined;
}): LockSegment | null {
  const departure = departureIso(leg.departDate, leg.departTime);
  if (!departure) return null;
  return {
    flight_number: leg.flightNo,
    departure_time: departure,
    arrival_time: arrivalIso(arriveDateOf(leg), leg.arriveTime),
    duration_minutes: leg.durationMinutes,
    stops: leg.stops,
  };
}

const STAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

/** A saved segment back in lock-offer shape; null when it can't be matched on. */
export function savedSegment(raw: unknown) {
  const seg = (raw ?? {}) as Record<string, unknown>;
  const departure = typeof seg["departure_time"] === "string" ? seg["departure_time"] : "";
  const arrival = typeof seg["arrival_time"] === "string" ? seg["arrival_time"] : "";
  // Without a real local arrival the connection can't be pinned, so don't
  // guess: the re-check reports "failed" and an advisor confirms the fare.
  if (!STAMP.test(departure) || !STAMP.test(arrival)) return null;
  const flightNumber = seg["flight_number"];
  return {
    departure_time: departure,
    arrival_time: arrival,
    stops: Number.isInteger(seg["stops"]) ? (seg["stops"] as number) : 0,
    ...(typeof flightNumber === "string" && flightNumber ? { flight_number: flightNumber } : {}),
  };
}

/**
 * How long a link from the Book check works (meta_itineraries.expires_at).
 * Was the table default of 7 days; a fare that old is not a price anyone
 * should book against, so checkout and createBooking refuse it after this.
 */
export const LOCK_TTL_MINUTES = 120;

/**
 * Error messages createBooking throws for an EazAir fare it will not book.
 * Checkout matches on them to show the right text, so keep them stable.
 */
export const FARE_GONE_ERROR = "EAZAIR_FARE_GONE";
export const FARE_CHANGED_ERROR = "EAZAIR_FARE_CHANGED";

/** Minutes a saved price stays good before payment re-checks it (CHECKOUT_RECHECK_MINUTES, default 20). */
export function recheckAfterMinutes(env: Record<string, string | undefined> = process.env): number {
  const raw = Number((env["CHECKOUT_RECHECK_MINUTES"] ?? "").trim());
  return Number.isFinite(raw) && raw > 0 ? raw : 20;
}

/** True when a price saved at `pricedAt` (ISO) is old enough to re-check. */
export function needsRecheck(
  pricedAt: string | null | undefined,
  now: number,
  minutes: number,
): boolean {
  const at = Date.parse(String(pricedAt ?? ""));
  if (!Number.isFinite(at)) return true;
  return now - at >= minutes * 60_000;
}
