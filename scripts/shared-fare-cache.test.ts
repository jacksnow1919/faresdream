/**
 * EazAir's shared fare cache on Faresdream's website: a cached fare is shown
 * exactly like a live one (the supplier's own price, no markup), and checkout
 * can find the same flights again. Ported from Way4Fly.
 * Run: node --test scripts/shared-fare-cache.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  checkedAgo,
  checkoutOffer,
  toWebsiteFare,
  type SharedCachedFare,
} from "../src/lib/shared-fare-cache.ts";
import { isSameTrip } from "../src/lib/meta-lock-match.ts";
import { parseFlightSearch } from "../src/lib/flight-search-params.ts";

const cached: SharedCachedFare = {
  key: "abc",
  supplier: "duffel",
  airline_code: "aa",
  airline_name: "American Airlines",
  flight_number: "AA 842",
  cabin: "Economy",
  net_per_adult: 385.6,
  net_tax_per_adult: 60.2,
  currency: "usd",
  outbound: {
    origin: "LAX",
    destination: "FLL",
    flight_number: "AA 842",
    departure_time: "2026-12-05T00:55",
    arrival_time: "2026-12-05T10:48",
    duration_minutes: 413,
    stops: 1,
    stop_airports: ["DFW"],
    segments: [
      {
        carrier: "AA",
        flight_number: "842",
        origin: "LAX",
        destination: "DFW",
        departure_time: "2026-12-05T00:55:00",
        arrival_time: "2026-12-05T05:50:00",
      },
      {
        carrier: "AA",
        flight_number: "AA 1290",
        origin: "DFW",
        destination: "FLL",
        departure_time: "2026-12-05T07:05:00",
        arrival_time: "2026-12-05T10:48:00",
      },
    ],
  },
};

test("a cached fare is the supplier's own price, rounded as the live normalisers round it", () => {
  const f = toWebsiteFare(cached, "Business");
  assert.ok(f);
  assert.equal(f.price, 386);
  assert.equal(f.taxes, 60);
  assert.equal(f.baseFare, 326);
  assert.equal(f.provider, "duffel");
  assert.equal(f.carrierCode, "AA");
  assert.equal(f.currency, "USD");
  assert.equal(f.cabin, "Economy");
  assert.equal(f.departDate, "2026-12-05");
  assert.equal(f.departTime, "00:55");
  assert.equal(f.arriveDate, "2026-12-05");
  assert.equal(f.arriveTime, "10:48");
  assert.equal(f.maxLayoverMinutes, 75);
  assert.equal(f.id, "shared-abc");
});

test("flights are listed only when EazAir sent every one complete", () => {
  const f = toWebsiteFare(cached, "Economy")!;
  assert.deepEqual(
    f.segments?.map((s) => [s.flightNo, s.origin, s.destination, s.departAt, s.arriveAt]),
    [
      ["AA 842", "LAX", "DFW", "2026-12-05T00:55", "2026-12-05T05:50"],
      ["AA 1290", "DFW", "FLL", "2026-12-05T07:05", "2026-12-05T10:48"],
    ],
  );
  const partial = toWebsiteFare(
    {
      ...cached,
      outbound: {
        ...cached.outbound,
        segments: [
          cached.outbound.segments![0]!,
          { ...cached.outbound.segments![1]!, flight_number: null },
        ],
      },
    },
    "Economy",
  )!;
  assert.equal(partial.segments, undefined);
  assert.equal(partial.arriveDate, "2026-12-05");
});

test("no split means no guessed one, and broken fares are dropped", () => {
  const { net_tax_per_adult: _drop, ...noTax } = cached;
  const f = toWebsiteFare(noTax, "Economy");
  assert.equal(f?.taxes, undefined);
  assert.equal(f?.baseFare, undefined);
  assert.equal(toWebsiteFare({ ...cached, net_per_adult: 0 }, "Economy"), null);
  assert.equal(
    toWebsiteFare({ ...cached, outbound: { ...cached.outbound, arrival_time: "" } }, "Economy"),
    null,
  );
});

test("an unknown supplier cabin label falls back to the cabin searched", () => {
  assert.equal(toWebsiteFare({ ...cached, cabin: "Main Cabin" }, "Business")?.cabin, "Business");
  assert.equal(
    toWebsiteFare({ ...cached, cabin: "premium_economy" }, "Economy")?.cabin,
    "PremiumEconomy",
  );
});

test("checkout can find the same flights again from the link", () => {
  const f = toWebsiteFare(cached, "Economy")!;
  const offer = checkoutOffer({
    provider: "duffel",
    origin: "LAX",
    destination: "FLL",
    departDate: "2026-12-05",
    cabinClass: "economy",
    carrier: "AA",
    flightNo: "AA 842",
    departTime: "0:55",
    arriveDate: "2026-12-05",
    arriveTime: "10:48",
    stops: 1,
    adults: 1,
    currency: "USD",
    shownPrice: 386,
  });
  assert.ok(offer);
  assert.equal(offer.outbound_segment.departure_time, "2026-12-05T00:55");
  assert.equal(isSameTrip(f, offer), true);
});

test("a round trip pins its return leg, or can't be checked", () => {
  const round: SharedCachedFare = {
    ...cached,
    inbound: {
      origin: "FLL",
      destination: "LAX",
      flight_number: "AA 2001",
      departure_time: "2026-12-12T09:00",
      arrival_time: "2026-12-12T11:59",
      duration_minutes: 359,
      stops: 0,
    },
  };
  const f = toWebsiteFare(round, "Economy")!;
  assert.equal(f.inbound?.arriveDate, "2026-12-12");
  const base = {
    provider: "duffel" as const,
    origin: "LAX",
    destination: "FLL",
    departDate: "2026-12-05",
    returnDate: "2026-12-12",
    cabinClass: "economy" as const,
    carrier: "AA",
    flightNo: "AA 842",
    departTime: "00:55",
    arriveDate: "2026-12-05",
    arriveTime: "10:48",
    stops: 1,
    adults: 2,
    currency: "USD",
    shownPrice: 386,
  };
  const offer = checkoutOffer({
    ...base,
    retFlightNo: "AA 2001",
    retDepartTime: "09:00",
    retArriveDate: "2026-12-12",
    retArriveTime: "11:59",
    retStops: 0,
  });
  assert.ok(offer);
  assert.equal(offer.trip_type, "round_trip");
  assert.equal(isSameTrip(f, offer), true);
  // A round-trip search without its return flight must not be checked as one-way.
  assert.equal(checkoutOffer(base), null);
});

test("a link without its clocks can't be pinned", () => {
  assert.equal(
    checkoutOffer({
      provider: "pkfare",
      origin: "LAX",
      destination: "FLL",
      departDate: "2026-12-05",
      cabinClass: "economy",
      carrier: "AA",
      flightNo: "AA 842",
      departTime: "",
      arriveDate: "",
      arriveTime: "",
      stops: 0,
      adults: 1,
      currency: "USD",
      shownPrice: 399,
    }),
    null,
  );
});

test("checkout keeps only well-formed shared-cache fields from the link", () => {
  const s = parseFlightSearch({
    src: "shared",
    prov: "duffel",
    ck: "2026-12-05T00:00:00.000Z",
    cab: "Economy",
    net: "386",
    carrier: "AA",
    departTime: "00:55",
    arriveDate: "2026-12-05",
    arriveTime: "10:48",
    stops: "1",
    was: "399",
  });
  assert.equal(s.src, "shared");
  assert.equal(s.prov, "duffel");
  assert.equal(s.cab, "Economy");
  assert.equal(s.carrier, "AA");
  assert.equal(s.stops, "1");
  const bad = parseFlightSearch({
    src: "live",
    prov: "amadeus",
    cab: "Delta One",
    carrier: "AAA",
    departTime: "soon",
    net: "-1",
  });
  for (const k of ["src", "prov", "cab", "carrier", "departTime", "net"] as const) {
    assert.equal(bad[k], undefined, k);
  }
});

test("the checked line reads in minutes, then hours", () => {
  const now = Date.parse("2026-12-05T12:00:00Z");
  assert.equal(checkedAgo("2026-12-05T11:59:30Z", now), "1 minute ago");
  assert.equal(checkedAgo("2026-12-05T11:48:00Z", now), "12 minutes ago");
  assert.equal(checkedAgo("2026-12-05T09:00:00Z", now), "3 hours ago");
  assert.equal(checkedAgo("nonsense", now), "recently");
});

test("the website read asks as faresdream, hits only, and adds no markup", () => {
  const src = readFileSync(
    new URL("../src/lib/shared-fare-cache.functions.ts", import.meta.url),
    "utf8",
  );
  assert.match(src, /"x-partner": PARTNER_SLUG/);
  assert.match(src, /PARTNER_SLUG = "faresdream"/);
  assert.match(src, /TIMEOUT_MS = 2_500/);
  assert.match(src, /MIN_FARES = 10/);
  assert.match(src, /MAX_AGE_MS = 24 \* 3_600_000/);
  assert.match(src, /withoutPausedFares/);
  // No pricing step of any kind: the website shows supplier prices as they come.
  assert.doesNotMatch(src, /PARTNER_MARKUP_PCT|priceForSite|quoteEazairPrice|applyMarkup/);
});
