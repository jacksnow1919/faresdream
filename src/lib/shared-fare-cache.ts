/**
 * EazAir's shared fare cache, read by Faresdream's own website search (owner
 * decision, 28 Nov 2026: one 24 hour cache for every site in the group, hosted
 * on EazAir). Rules: `.claude/rules/shared-fare-cache.md`. EazAir side:
 * docs/fare-gateway.md §11 in adsbymanish/eazair-voyage-finder.
 *
 * EazAir keeps the supplier answer for a route, dates, cabin and party for 24
 * hours, shared by every site in the group, and answers hits only. It returns
 * NET supplier fares. Faresdream's website shows the supplier's own price with
 * no markup (pkfare.server / duffel.server / mcontent-normalise set `price` to
 * the supplier's price per traveller), so a cached fare is shown exactly the
 * same way: `price` = the supplier's net price for one adult, rounded to whole
 * dollars as the live normalisers round it. Nothing is added or estimated.
 *
 * Pure module (no I/O, no path aliases): the fare conversion and the checkout
 * offer builder, shared by the server and the tests. Ported from Way4Fly.
 */
import type { FareJourney, FareSegment, PkfareNormalisedFare } from "./pkfare-types.ts";
import type { LockOffer, LockProvider } from "./meta-lock-match.ts";

/** One flight of a leg, in EazAir's partner contract v2 shape (fare-v2.ts there). */
export type SharedCachedSegment = {
  carrier: string;
  carrier_name?: string;
  operating_carrier?: string;
  flight_number: string | null;
  origin: string;
  destination: string;
  departure_time: string | null;
  arrival_time: string | null;
  duration?: string | null;
  aircraft?: string | null;
};

/** One leg as EazAir caches it. Times are the airport's local "YYYY-MM-DDTHH:MM". */
export type SharedCachedLeg = {
  origin: string;
  destination: string;
  flight_number: string;
  departure_time: string;
  arrival_time: string;
  duration_minutes: number;
  stops: number;
  stop_airports?: string[];
  segments?: SharedCachedSegment[];
};

/** One fare as EazAir caches it (fare-gateway-types.ts CachedFare there). */
export type SharedCachedFare = {
  key: string;
  supplier: LockProvider;
  airline_code: string;
  airline_name: string;
  flight_number: string;
  cabin: string;
  net_per_adult: number;
  net_tax_per_adult?: number;
  currency: string;
  refundable?: boolean;
  fare_brand?: string;
  outbound: SharedCachedLeg;
  inbound?: SharedCachedLeg;
};

export type SharedCacheAnswer = {
  ok: true;
  searched: boolean;
  supplier: string | null;
  checked_at: string;
  expires_at: string;
  currency: string;
  fares: SharedCachedFare[];
};

export type SiteCabin = "Economy" | "PremiumEconomy" | "Business" | "First";

const STAMP = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/;

function split(stamp: string | null | undefined): { date: string; time: string } | null {
  const m = STAMP.exec(stamp ?? "");
  return m ? { date: m[1]!, time: m[2]! } : null;
}

const minutesOfDay = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h! * 60 + m! : 0;
};

const durationLabel = (minutes: number) =>
  minutes > 0 ? `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m` : "—";

/** Longest gap between flights of a leg, from the segments' local clocks. 0 when unknown. */
function longestLayover(leg: SharedCachedLeg): number {
  const segs = leg.segments ?? [];
  let longest = 0;
  for (let i = 1; i < segs.length; i += 1) {
    const a = Date.parse(`${(segs[i - 1]!.arrival_time ?? "").slice(0, 16)}:00Z`);
    const b = Date.parse(`${(segs[i]!.departure_time ?? "").slice(0, 16)}:00Z`);
    if (Number.isFinite(a) && Number.isFinite(b) && b > a)
      longest = Math.max(longest, (b - a) / 60_000);
  }
  return Math.round(longest);
}

/** "AA 1234" from a carrier and a flight number that may or may not carry the carrier. */
function flightNoOf(carrier: string, flightNumber: string): string {
  const n = flightNumber.trim().toUpperCase();
  const c = carrier.trim().toUpperCase();
  return n.replace(/\s+/g, "").startsWith(c) ? n : `${c} ${n}`;
}

/**
 * The leg's flights for the itinerary panel, only when EazAir sent every one
 * complete (carrier, flight number, airports, local clocks). Otherwise none:
 * the panel then shows the leg's own summary, never a guessed flight.
 */
function segmentsOf(leg: SharedCachedLeg): FareSegment[] {
  const segs = leg.segments ?? [];
  if (segs.length !== leg.stops + 1) return [];
  const out: FareSegment[] = [];
  for (const s of segs) {
    const dep = split(s.departure_time);
    const arr = split(s.arrival_time);
    if (!s.carrier || !s.flight_number || !s.origin || !s.destination || !dep || !arr) return [];
    out.push({
      carrierCode: s.carrier.toUpperCase(),
      flightNo: flightNoOf(s.carrier, s.flight_number),
      origin: s.origin.toUpperCase(),
      destination: s.destination.toUpperCase(),
      departAt: `${dep.date}T${dep.time}`,
      arriveAt: `${arr.date}T${arr.time}`,
      // EazAir sends a duration label, not minutes; the panel skips a 0.
      durationMinutes: 0,
      ...(s.carrier_name ? { carrierName: s.carrier_name } : {}),
      ...(s.aircraft ? { aircraft: s.aircraft } : {}),
    });
  }
  return out;
}

function journeyOf(leg: SharedCachedLeg): FareJourney | null {
  const out = split(leg.departure_time);
  const arr = split(leg.arrival_time);
  if (!out || !arr) return null;
  return {
    flightNo: leg.flight_number,
    origin: leg.origin.toUpperCase(),
    destination: leg.destination.toUpperCase(),
    departDate: out.date,
    departTime: out.time,
    arriveDate: arr.date,
    arriveTime: arr.time,
    duration: durationLabel(leg.duration_minutes),
    durationMinutes: leg.duration_minutes,
    departMinutes: minutesOfDay(out.time),
    arriveMinutes: minutesOfDay(arr.time),
    maxLayoverMinutes: longestLayover(leg),
    stops: leg.stops,
    segments: segmentsOf(leg),
  };
}

const SITE_CABIN: Record<string, SiteCabin> = {
  economy: "Economy",
  premium_economy: "PremiumEconomy",
  premiumeconomy: "PremiumEconomy",
  business: "Business",
  first: "First",
};

/**
 * EazAir's cached fare in this site's fare shape. `price` is the supplier's
 * price for one adult, exactly what Faresdream's live website search shows for
 * the same fare; baseFare/taxes is the supplier's own split when it gave one.
 * The cabin is the supplier's when it is one plain cabin, else the one
 * searched (as the mContent normaliser does). Null when the cached fare lacks
 * what a results card or the checkout check needs.
 */
export function toWebsiteFare(
  c: SharedCachedFare,
  searchedCabin: SiteCabin,
): PkfareNormalisedFare | null {
  const outbound = journeyOf(c.outbound);
  if (!outbound || !(c.net_per_adult > 0) || !c.currency) return null;
  const price = Math.round(c.net_per_adult);
  const tax =
    typeof c.net_tax_per_adult === "number" &&
    c.net_tax_per_adult > 0 &&
    c.net_tax_per_adult < c.net_per_adult
      ? Math.round(c.net_tax_per_adult)
      : 0;
  let inbound: FareJourney | null = null;
  if (c.inbound) {
    inbound = journeyOf(c.inbound);
    if (!inbound) return null;
  }
  const { segments, ...outboundFields } = outbound;
  const cabinKey = (c.cabin ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
  return {
    id: `shared-${c.key}`,
    provider: c.supplier,
    airline: c.airline_name || c.airline_code,
    carrierCode: c.airline_code.toUpperCase().slice(0, 2),
    ...outboundFields,
    ...(segments.length ? { segments } : {}),
    flightNo: c.flight_number,
    cabin: SITE_CABIN[cabinKey] ?? searchedCabin,
    currency: c.currency.toUpperCase(),
    price,
    ...(tax > 0 && tax < price ? { baseFare: price - tax, taxes: tax } : {}),
    refundable: c.refundable === true,
    ...(c.fare_brand ? { fareBrand: c.fare_brand } : {}),
    ...(inbound ? { inbound } : {}),
  };
}

/** What checkout knows about a fare picked from a shared-cache result. */
export type CheckoutFare = {
  provider: LockProvider;
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string | undefined;
  cabinClass: "economy" | "premium_economy" | "business" | "first";
  carrier: string;
  flightNo: string;
  departTime: string;
  arriveDate: string;
  arriveTime: string;
  stops: number;
  retFlightNo?: string | undefined;
  retDepartTime?: string | undefined;
  retArriveDate?: string | undefined;
  retArriveTime?: string | undefined;
  retStops?: number | undefined;
  adults: number;
  currency: string;
  /** The per-adult price shown on the card. */
  shownPrice: number;
  /** The supplier's net per adult behind it; picks between fare brands when given. */
  netPrice?: number | undefined;
};

const pad = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(t.trim());
  return m ? `${m[1]!.padStart(2, "0")}:${m[2]}` : "";
};

/** The fare as a lock offer, so checkout can find the same flights again. Null when it can't be pinned. */
export function checkoutOffer(f: CheckoutFare): LockOffer | null {
  const dep = pad(f.departTime);
  const arr = pad(f.arriveTime);
  if (
    !dep ||
    !arr ||
    !/^\d{4}-\d{2}-\d{2}$/.test(f.departDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(f.arriveDate)
  )
    return null;
  // A round-trip search must pin its return leg; without one it can't be checked.
  if (f.returnDate && !f.retFlightNo) return null;
  const round = Boolean(f.returnDate && f.retFlightNo);
  let back: LockOffer["return_segment"];
  if (round) {
    const rd = pad(f.retDepartTime ?? "");
    const ra = pad(f.retArriveTime ?? "");
    if (!rd || !ra || !f.retArriveDate) return null;
    back = {
      departure_time: `${f.returnDate}T${rd}`,
      arrival_time: `${f.retArriveDate}T${ra}`,
      stops: f.retStops ?? 0,
      ...(f.retFlightNo ? { flight_number: f.retFlightNo } : {}),
    };
  }
  return {
    source: f.provider,
    trip_type: round ? "round_trip" : "one_way",
    origin: f.origin.toUpperCase(),
    destination: f.destination.toUpperCase(),
    departure_date: f.departDate,
    return_date: round ? (f.returnDate ?? null) : null,
    cabin_class: f.cabinClass,
    currency: f.currency.toUpperCase(),
    passengers: { adults: Math.max(1, f.adults), children: 0, infants: 0 },
    net_price_per_person: Math.max(1, f.netPrice ?? f.shownPrice),
    airline_code: f.carrier.toUpperCase().slice(0, 2),
    flight_number: f.flightNo,
    outbound_segment: {
      departure_time: `${f.departDate}T${dep}`,
      arrival_time: `${f.arriveDate}T${arr}`,
      stops: f.stops,
    },
    ...(back ? { return_segment: back } : {}),
  };
}

/** "12 minutes ago" / "3 hours ago" for the "Prices checked" line. */
export function checkedAgo(iso: string, now = Date.now()): string {
  const at = Date.parse(iso);
  if (!Number.isFinite(at)) return "recently";
  const minutes = Math.max(1, Math.round((now - at) / 60_000));
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.round(minutes / 60);
  return `${hours} hour${hours === 1 ? "" : "s"} ago`;
}
