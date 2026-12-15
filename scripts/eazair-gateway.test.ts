/**
 * EazAir fare gateway, Part 2: the shared price formula, the Book-check flight
 * matching, the lock endpoint's request handling, the payment re-check window
 * and checkout's flight_id parsing. Runs with the repo's own `npm test`.
 *
 * The four price cases are the worked examples in the partner spec. EazAir
 * runs the same arithmetic from our published rule, so these numbers must
 * never change silently.
 *
 * Adapted from ASAirspace PR #63, ported from Way4Fly. Faresdream's fares
 * carry the return trip as `inbound` and the local arrival date on each
 * segment, so the fixtures here use that shape.
 * Run: node --test scripts/eazair-gateway.test.ts
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { quoteEazairPrice, type EazairPricingRule } from "../src/lib/eazair-quote.ts";
import {
  isSameTrip,
  metaLockSchema,
  needsRecheck,
  pickMatch,
  providerOrder,
  recheckAfterMinutes,
  savedSegment,
  segmentOf,
  type MetaLockInput,
} from "../src/lib/meta-lock-match.ts";
import { respondLock } from "../src/lib/meta-lock-handler.ts";
import { arrivalIso, departureIso } from "../src/lib/fare-times.ts";
import { parseFlightSearch } from "../src/lib/flight-search-params.ts";
import type { FareJourney, FareSegment, PkfareNormalisedFare } from "../src/lib/pkfare-types.ts";

const seg = (over: Partial<FareSegment> = {}): FareSegment => ({
  carrierCode: "AA",
  flightNo: "AA 1234",
  origin: "JFK",
  destination: "MIA",
  departAt: "2026-12-12T08:15",
  arriveAt: "2026-12-12T11:30",
  durationMinutes: 195,
  ...over,
});

const ZERO = { economy: 0, premium_economy: 0, business: 0, first: 0 };
const off: EazairPricingRule["discount"] = {
  isActive: false,
  discountType: "flat",
  discountValue: 0,
  promoCode: "EAZAIR",
};
const flat = (v: number) => ({ ...off, isActive: true, discountValue: v });
const pct = (v: number) => ({
  ...off,
  isActive: true,
  discountType: "percentage" as const,
  discountValue: v,
});

describe("quoteEazairPrice: spec worked examples", () => {
  test("200, 1 traveller, no markup, flat 5 off", () => {
    assert.deepEqual(quoteEazairPrice(200, "economy", 1, { markup: ZERO, discount: flat(5) }), {
      total: 200,
      finalPrice: 195,
      discountApplied: true,
    });
  });

  test("312.40, 2 travellers, 5% economy markup, 4% off", () => {
    const markup = { ...ZERO, economy: 5 };
    assert.deepEqual(quoteEazairPrice(312.4, "economy", 2, { markup, discount: pct(4) }), {
      total: 656,
      finalPrice: 630,
      discountApplied: true,
    });
  });

  test("150, 3 travellers, discount inactive", () => {
    assert.deepEqual(quoteEazairPrice(150, "economy", 3, { markup: ZERO, discount: off }), {
      total: 450,
      finalPrice: 450,
      discountApplied: false,
    });
  });

  test("a flat discount larger than the fare floors at 0", () => {
    assert.deepEqual(quoteEazairPrice(3, "economy", 1, { markup: ZERO, discount: flat(5) }), {
      total: 3,
      finalPrice: 0,
      discountApplied: true,
    });
  });
});

const fare = (over: Partial<PkfareNormalisedFare> = {}): PkfareNormalisedFare => ({
  id: "x",
  airline: "American Airlines",
  carrierCode: "AA",
  flightNo: "AA 1234",
  origin: "JFK",
  destination: "MIA",
  departDate: "2026-12-12",
  departTime: "08:15",
  arriveTime: "11:30",
  segments: [seg()],
  duration: "3h 15m",
  durationMinutes: 195,
  departMinutes: 495,
  arriveMinutes: 690,
  maxLayoverMinutes: 0,
  cabin: "Economy",
  currency: "USD",
  price: 312,
  refundable: false,
  stops: 0,
  ...over,
});

const back: FareJourney = {
  origin: "MIA",
  destination: "JFK",
  flightNo: "AA2345",
  departDate: "2026-12-19",
  departTime: "17:40",
  arriveTime: "20:55",
  duration: "3h 15m",
  durationMinutes: 195,
  departMinutes: 1060,
  arriveMinutes: 1255,
  maxLayoverMinutes: 0,
  stops: 0,
  segments: [
    seg({
      flightNo: "AA 2345",
      origin: "MIA",
      destination: "JFK",
      departAt: "2026-12-19T17:40",
      arriveAt: "2026-12-19T20:55",
    }),
  ],
};

const lockBody = (offer: Record<string, unknown> = {}) => ({
  search_id: "s1",
  offer: {
    source: "mcontent",
    trip_type: "one_way",
    origin: "jfk",
    destination: "MIA",
    departure_date: "2026-12-12",
    cabin_class: "economy",
    currency: "usd",
    passengers: { adults: 2, children: 0, infants: 0 },
    net_price_per_person: 312,
    airline_code: "AA",
    flight_number: "1234",
    outbound_segment: {
      departure_time: "2026-12-12T08:15",
      arrival_time: "2026-12-12T11:30",
      stops: 0,
    },
    ...offer,
  },
  expected: { rule_version: "2026-11-01T09:30:00.000Z", total: 624, final_price: 624 },
});

const parseLock = (offer: Record<string, unknown> = {}) =>
  metaLockSchema.parse(lockBody(offer)).offer;

const roundTrip = {
  trip_type: "round_trip",
  return_date: "2026-12-19",
  return_segment: {
    departure_time: "2026-12-19T17:40",
    arrival_time: "2026-12-19T20:55",
    stops: 0,
    flight_number: "AA2345",
  },
};

describe("isSameTrip", () => {
  test("exact match, flight number with or without the carrier prefix", () => {
    assert.equal(isSameTrip(fare(), parseLock()), true);
    assert.equal(isSameTrip(fare(), parseLock({ flight_number: "AA1234" })), true);
    assert.equal(isSameTrip(fare({ flightNo: "1234" }), parseLock()), true);
  });

  test("seconds and a zone suffix on EazAir's stamps are ignored", () => {
    const offer = parseLock({
      outbound_segment: {
        departure_time: "2026-12-12T08:15:00.000Z",
        arrival_time: "2026-12-12T11:30:00",
        stops: 0,
      },
    });
    assert.equal(isSameTrip(fare(), offer), true);
  });

  test("an unpadded supplier clock like 8:15 still matches", () => {
    assert.equal(isSameTrip(fare({ departTime: "8:15" }), parseLock()), true);
  });

  test("a different flight or carrier does not match", () => {
    assert.equal(isSameTrip(fare({ flightNo: "AA 1235" }), parseLock()), false);
    assert.equal(isSameTrip(fare({ carrierCode: "DL" }), parseLock()), false);
    assert.equal(isSameTrip(fare({ departTime: "08:20" }), parseLock()), false);
  });

  test("same first flight but a different onward connection does not match", () => {
    assert.equal(isSameTrip(fare({ stops: 1, arriveTime: "14:05" }), parseLock()), false);
    assert.equal(isSameTrip(fare({ stops: 1 }), parseLock()), false);
    // Same clock, next day: read from the last flight's local arrival stamp.
    assert.equal(
      isSameTrip(fare({ segments: [seg({ arriveAt: "2026-12-13T11:30" })] }), parseLock()),
      false,
    );
  });

  test("an arrival date stated on the fare (shared-cache fares) is used when there are no segments", () => {
    const { segments: _s, ...bare } = fare();
    assert.equal(isSameTrip({ ...bare, arriveDate: "2026-12-12" }, parseLock()), true);
    assert.equal(isSameTrip({ ...bare, arriveDate: "2026-12-13" }, parseLock()), false);
  });

  test("a different arrival airport does not match", () => {
    assert.equal(isSameTrip(fare({ destination: "FLL" }), parseLock()), false);
  });

  test("a fare with no local arrival date can't be pinned, so it doesn't match", () => {
    const { segments: _drop, ...noArrival } = fare();
    assert.equal(isSameTrip(noArrival, parseLock()), false);
    // PKFARE without strArrivalDate leaves "T11:30" on the segment: not a date.
    assert.equal(isSameTrip(fare({ segments: [seg({ arriveAt: "T11:30" })] }), parseLock()), false);
  });

  test("a round trip must match the return leg too", () => {
    const offer = parseLock(roundTrip);
    assert.equal(isSameTrip(fare({ inbound: back }), offer), true);
    assert.equal(isSameTrip(fare({ inbound: { ...back, stops: 1 } }), offer), false);
    assert.equal(isSameTrip(fare({ inbound: { ...back, flightNo: "AA9999" } }), offer), false);
    assert.equal(isSameTrip(fare({ inbound: { ...back, arriveTime: "21:55" } }), offer), false);
    assert.equal(isSameTrip(fare(), offer), false);
  });

  test("a one-way offer doesn't match a round-trip fare", () => {
    assert.equal(isSameTrip(fare({ inbound: back }), parseLock()), false);
  });
});

describe("pickMatch", () => {
  test("picks the fare type closest to the price EazAir showed", () => {
    const basic = fare({ id: "basic", price: 280 });
    const main = fare({ id: "main", price: 315 });
    const flexible = fare({ id: "flex", price: 420 });
    const other = fare({ id: "other", price: 312, flightNo: "AA 777" });
    assert.equal(pickMatch([basic, flexible, other, main], parseLock())?.id, "main");
  });

  test("a tie goes to the cheaper fare", () => {
    const lower = fare({ id: "lower", price: 302 });
    const higher = fare({ id: "higher", price: 322 });
    assert.equal(pickMatch([higher, lower], parseLock())?.id, "lower");
  });

  test("no matching flight returns null (the lock answers 410)", () => {
    assert.equal(pickMatch([fare({ destination: "FLL" })], parseLock()), null);
    assert.equal(pickMatch([], parseLock()), null);
  });
});

describe("providerOrder", () => {
  test("the API named in source first, then the others once each", () => {
    assert.deepEqual(providerOrder("duffel"), ["duffel", "mcontent", "pkfare"]);
    assert.deepEqual(providerOrder("pkfare"), ["pkfare", "mcontent", "duffel"]);
  });
});

describe("metaLockSchema", () => {
  test("accepts the spec's example and upper-cases codes", () => {
    const offer = parseLock(roundTrip);
    assert.equal(offer.origin, "JFK");
    assert.equal(offer.currency, "USD");
  });

  test("rejects a one-way offer that carries a return segment", () => {
    assert.throws(() => parseLock({ return_segment: roundTrip.return_segment }));
  });

  test("rejects a round trip without return_date or return_segment", () => {
    assert.throws(() => parseLock({ trip_type: "round_trip", return_date: "2026-12-19" }));
    assert.throws(() =>
      parseLock({ trip_type: "round_trip", return_segment: roundTrip.return_segment }),
    );
  });

  test("requires arrival time and stops on each segment", () => {
    assert.throws(() =>
      parseLock({ outbound_segment: { departure_time: "2026-12-12T08:15", stops: 0 } }),
    );
    assert.throws(() =>
      parseLock({
        outbound_segment: { departure_time: "2026-12-12T08:15", arrival_time: "2026-12-12T11:30" },
      }),
    );
  });

  test("rejects an unknown source", () => {
    assert.throws(() => parseLock({ source: "amadeus" }));
  });
});

describe("POST /api/meta/lock request handling", () => {
  const KEY = "test-key";
  const ok = async () => ({ status: 200 as const, body: { itinerary_id: "abc" } });
  const call = (init: RequestInit & { key?: string } = {}, runLock = ok) => {
    const headers = new Headers(init.headers);
    if (init.key) headers.set("x-api-key", init.key);
    return respondLock(
      new Request("https://www.faresdream.com/api/meta/lock", { ...init, headers }),
      KEY,
      runLock,
    );
  };

  test("OPTIONS answers 204 with no-store", async () => {
    const res = await call({ method: "OPTIONS" });
    assert.equal(res.status, 204);
    assert.equal(res.headers.get("cache-control"), "no-store");
  });

  test("GET is 405", async () => {
    const res = await call({ method: "GET", key: KEY });
    assert.equal(res.status, 405);
  });

  test("a missing or wrong key is 401 and never runs the lock", async () => {
    let ran = false;
    const spy = async () => {
      ran = true;
      return ok();
    };
    const body = JSON.stringify(lockBody());
    assert.equal((await call({ method: "POST", body }, spy)).status, 401);
    assert.equal((await call({ method: "POST", body, key: "nope" }, spy)).status, 401);
    assert.equal(ran, false);
  });

  test("bad JSON is 400, a bad body is 422 invalid_request", async () => {
    assert.equal((await call({ method: "POST", key: KEY, body: "{" })).status, 400);
    const res = await call({
      method: "POST",
      key: KEY,
      body: JSON.stringify(lockBody({ return_segment: roundTrip.return_segment })),
    });
    assert.equal(res.status, 422);
    assert.equal(((await res.json()) as { error: string }).error, "invalid_request");
  });

  test("a valid body runs the lock once and passes its status through", async () => {
    let runs = 0;
    let seen: MetaLockInput | null = null;
    const gone = async (input: MetaLockInput) => {
      runs += 1;
      seen = input;
      return { status: 410 as const, body: { error: "no_longer_available" as const } };
    };
    const res = await call({ method: "POST", key: KEY, body: JSON.stringify(lockBody()) }, gone);
    assert.equal(res.status, 410);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.equal(runs, 1);
    assert.equal((seen as MetaLockInput | null)?.offer.origin, "JFK");
  });

  test("a lock that throws is 502 lock_failed", async () => {
    const boom = async () => {
      throw new Error("db down");
    };
    const res = await call({ method: "POST", key: KEY, body: JSON.stringify(lockBody()) }, boom);
    assert.equal(res.status, 502);
    assert.deepEqual(await res.json(), { error: "lock_failed" });
  });
});

describe("saved segments", () => {
  test("local stamps, padded, never converted to UTC", () => {
    assert.equal(departureIso("2026-12-12", "8:15"), "2026-12-12T08:15:00");
    assert.equal(arrivalIso("2026-12-13", "06:05:00"), "2026-12-13T06:05:00");
    assert.equal(arrivalIso("2026-12-13", ""), null);
    assert.equal(departureIso("", "08:15"), null);
  });

  test("a saved segment round-trips into the re-check's offer shape", () => {
    const seg = segmentOf(fare());
    assert.ok(seg);
    const again = savedSegment(seg);
    assert.ok(again);
    assert.equal(isSameTrip(fare(), parseLock({ outbound_segment: again })), true);
  });

  test("a saved segment without a real arrival can't be re-checked", () => {
    assert.equal(savedSegment({ departure_time: "2026-12-12T08:15:00", arrival_time: null }), null);
  });
});

describe("payment re-check window", () => {
  const now = Date.parse("2026-11-01T10:30:00Z");
  test("defaults to 20 minutes, CHECKOUT_RECHECK_MINUTES overrides", () => {
    assert.equal(recheckAfterMinutes({}), 20);
    assert.equal(recheckAfterMinutes({ CHECKOUT_RECHECK_MINUTES: "5" }), 5);
    assert.equal(recheckAfterMinutes({ CHECKOUT_RECHECK_MINUTES: "nope" }), 20);
  });

  test("paying within 20 minutes runs no re-check; later runs one", () => {
    assert.equal(needsRecheck("2026-11-01T10:15:00Z", now, 20), false);
    assert.equal(needsRecheck("2026-11-01T10:05:00Z", now, 20), true);
    assert.equal(needsRecheck(null, now, 20), true);
  });
});

describe("checkout flight_id parsing", () => {
  test("only a UUID is kept", () => {
    const id = "8a2d7c90-1b2c-4d5e-8f90-0123456789ab";
    assert.equal(parseFlightSearch({ flight_id: id }).flight_id, id);
    assert.equal(parseFlightSearch({ flight_id: "1; drop table" }).flight_id, undefined);
    assert.equal(parseFlightSearch({}).flight_id, undefined);
  });
});

describe("API key whitespace", () => {
  test("a key saved with a trailing space or line break still matches", async () => {
    const ok = async () => ({ status: 200 as const, body: { itinerary_id: "abc" } });
    const res = await respondLock(
      new Request("https://www.faresdream.com/api/meta/lock", {
        method: "POST",
        headers: { "x-api-key": "test-key" },
        body: JSON.stringify(lockBody()),
      }),
      " test-key\n".trim(),
      ok,
    );
    assert.equal(res.status, 200);
  });
});
