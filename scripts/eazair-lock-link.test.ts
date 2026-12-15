/**
 * Faresdream's Book-check link: checkout must be able to read it back, keep
 * the saved itinerary id, and never need a price the server did not save.
 * Ported from Way4Fly. Run: node --test scripts/eazair-lock-link.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { lockDeepLink, partySupported } from "../src/lib/meta-lock.server.ts";
import { sameFlightNumber, searchForMatch } from "../src/lib/meta-lock-match.ts";
import { parseFlightSearch } from "../src/lib/flight-search-params.ts";
import type { LockOffer } from "../src/lib/meta-lock-match.ts";
import type { PkfareNormalisedFare } from "../src/lib/pkfare-types.ts";

const offer: LockOffer = {
  source: "pkfare",
  trip_type: "one_way",
  origin: "LAX",
  destination: "LAS",
  departure_date: "2026-12-10",
  return_date: null,
  cabin_class: "economy",
  currency: "USD",
  passengers: { adults: 2, children: 1, infants: 0 },
  net_price_per_person: 100,
  airline_code: "F9",
  flight_number: "F9 1184",
  outbound_segment: {
    departure_time: "2026-12-10T07:00",
    arrival_time: "2026-12-10T08:10",
    stops: 0,
  },
};

const fresh = {
  airline: "Frontier Airlines",
  carrierCode: "F9",
  flightNo: "F9 1184",
} as PkfareNormalisedFare;

const ID = "8a2d7c90-1b2c-4d5e-8f90-0123456789ab";

const link = (finalPrice: number, promoCode: string | null) =>
  new URL(
    lockDeepLink({
      searchId: "EZ-123",
      itineraryId: ID,
      offer,
      returnDate: null,
      fresh,
      provider: "pkfare",
      total: 330,
      base: 270,
      taxes: 60,
      finalPrice,
      promoCode,
    }),
  );

test("the lock link reaches checkout with its itinerary id and a quoted fare", () => {
  const url = link(317, "EAZAIR");
  assert.equal(url.origin + url.pathname, "https://www.faresdream.com/flight/booking");
  const search = parseFlightSearch(Object.fromEntries(url.searchParams));
  assert.equal(search.flight_id, ID);
  assert.equal(search.locked, true);
  assert.equal(search.utm_source, "eazair");
  assert.equal(search.click_id, "EZ-123");
  assert.equal(search.price, "330");
  assert.equal(search.baseFare, "270");
  assert.equal(search.taxes, "60");
  assert.equal(search.final_price, "317");
  assert.equal(search.promo_code, "EAZAIR");
  assert.equal(search.discount_amount, "13");
  assert.equal(search.airline, "Frontier Airlines");
  assert.equal(search.airlineCode, "F9");
  assert.equal(search.flightNo, "F9 1184");
  assert.equal(search.provider, "pkfare");
  assert.equal(search.cabin, "Economy");
  assert.equal(search.adults, 2);
  assert.equal(search.children, 1);
});

test("no discount fields when the rule gave no discount", () => {
  const url = link(330, null);
  assert.equal(url.searchParams.get("promo_code"), null);
  assert.equal(url.searchParams.get("final_price"), null);
  assert.equal(url.searchParams.get("price"), "330");
});

/* ------------------------------ review fixes ------------------------------ */

test("flight numbers match with or without leading zeros", () => {
  assert.equal(sameFlightNumber("BA 0117", "BA117", "BA"), true);
  assert.equal(sameFlightNumber("0117", "BA 117", "BA"), true);
  assert.equal(sameFlightNumber("BA 0", "BA0", "BA"), true);
  assert.equal(sameFlightNumber("BA 117", "BA 1170", "BA"), false);
});

const matching = {
  carrierCode: "F9",
  flightNo: "F9 1184",
  origin: "LAX",
  destination: "LAS",
  departDate: "2026-12-10",
  departTime: "07:00",
  arriveDate: "2026-12-10",
  arriveTime: "08:10",
  stops: 0,
  price: 100,
} as PkfareNormalisedFare;
const adultOffer: LockOffer = { ...offer, passengers: { adults: 1, children: 0, infants: 0 } };

test("only the producing supplier can say the flight is gone", async () => {
  const gone = await searchForMatch("pkfare", adultOffer, async () => []);
  assert.equal(gone.kind, "gone");

  const searched: string[] = [];
  const fallbackMiss = await searchForMatch("mcontent", adultOffer, async (p) => {
    searched.push(p);
    if (p === "mcontent") throw new Error("429 too many requests for same routes");
    return [];
  });
  assert.equal(fallbackMiss.kind, "failed");
  assert.deepEqual(searched, ["mcontent", "duffel"]);

  const fallbackHit = await searchForMatch("mcontent", adultOffer, async (p) => {
    if (p === "mcontent") throw new Error("down");
    return [matching];
  });
  assert.equal(fallbackHit.kind, "match");
  if (fallbackHit.kind === "match") assert.equal(fallbackHit.provider, "duffel");

  const allDown = await searchForMatch("pkfare", adultOffer, async () => {
    throw new Error("down");
  });
  assert.equal(allDown.kind, "failed");
});

test("parties with children or infants are not locked until the formula is settled", () => {
  assert.equal(partySupported({ adults: 2, children: 0, infants: 0 }), true);
  assert.equal(partySupported({ adults: 2, children: 1, infants: 0 }), false);
  assert.equal(partySupported({ adults: 1, children: 0, infants: 1 }), false);
});
