# EazAir fare gateway (EAZAIR pricing)

**Status:** active once switched on (see below). Every price is a real
supplier fare plus a percentage the owner set; nothing is estimated.
**Built:** 2026-12-15, ported from Way4Fly (`.claude/rules/eazair-gateway.md`
in jacksnow1919/way4fly, which took it from Flyingscanner). EazAir's side is
`docs/fare-gateway.md` in `adsbymanish/eazair-voyage-finder`.

## How it works

1. EazAir searches PKfare, Duffel and mContent **once** per route, dates,
   cabin and party, keeps the answer for 24 hours, and prices Faresdream from
   it with the rule Faresdream publishes at `GET /api/meta/pricing-rule`.
   Faresdream makes no supplier call for an EazAir search.
2. When a traveller clicks Book, EazAir calls `POST /api/meta/lock`.
   Faresdream searches the supplier that produced the fare once, finds the
   same flights, prices them with the same rule, saves the result in
   `meta_itineraries`, and returns a checkout link with `flight_id`.
3. Checkout loads the saved price by `flight_id`. `createBooking` records the
   saved price, trip and `meta_itinerary_id` from the row, not from the link.
   A price older than `CHECKOUT_RECHECK_MINUTES` (default 20) is checked once
   more at payment, by the browser and again by `createBooking` itself; the
   travel desk confirms the live fare before any charge, as for every booking.

## Rules

1. **One formula.** `src/lib/eazair-quote.ts` is the shared formula and must
   give exactly the same numbers as EazAir's `fare-gateway-pricing.ts`,
   Way4Fly's and Flyingscanner's copies. Its tests
   (`scripts/eazair-quote.test.ts`, including the contract table in
   `docs/fare-gateway.md` §5) are the contract. Changing it means changing
   every site at once.
2. **The rule is published only after a save.** The migration inserts no row.
   With no row the endpoint answers `503 rule_unavailable` and EazAir hides
   Faresdream; it never prices from a guessed rule.
3. **EAZAIR pricing is for EazAir gateway traffic only.** The website keeps
   showing each supplier's own price with no markup, and the older
   `POST /api/meta/search` feed keeps its `PARTNER_MARKUP_PCT` (fare part
   only) pricing; it stays the fallback whenever EazAir is not using the
   gateway for Faresdream. The EAZAIR markup is a % of the whole fare per
   traveller, so the same number gives a higher price than PARTNER_MARKUP_PCT.
4. **The price charged is the price checked.** The lock never returns a price
   it did not just compute from a fresh supplier answer. A supplier that is
   not set up or paused is skipped. Only the supplier that produced the fare
   can answer "flight gone" (410); a fallback that misses answers 502.
   Flight numbers match with or without leading zeros; the fare brand closest
   to the supplier net EazAir showed is kept (and the re-check keeps the same
   brand through `net_price_per_adult`).
5. **Adult-only parties for now.** The shared formula charges a child the
   adult fare and an infant nothing, while Faresdream's suppliers price both
   separately, so the lock refuses parties with children or infants (502,
   EazAir shows "couldn't confirm") until the owner and EazAir settle the
   formula on every site at once.
6. **The re-check can't be farmed.** Every re-check attempt updates the row,
   a gone fare closes it, and expired rows are refused.
   6a. **The server enforces the re-check.** `createBooking` runs
   `recheckSavedItinerary` before saving an EazAir booking and refuses a gone
   fare (`EAZAIR_FARE_GONE`) or a moved one (`EAZAIR_FARE_CHANGED`); checkout
   shows the matching message. A booking that names a `flight_id` is saved at
   that row's price or not at all, never at the browser's price. A link works
   for `LOCK_TTL_MINUTES` (2 hours) after the Book check. A re-check that no
   supplier answered sets `last_check_failed`; the booking still saves at the
   saved price, with a `verification_remarks` line telling the desk to confirm
   the fare with the supplier before any charge.
   Re-searches look for the flight's own carrier: mContent through its
   airline filter (it keeps only 50 fares), Duffel by keeping that carrier's
   offers, every fare brand and no 100-fare cap (`forMatch`), so Flex is never
   swapped for Basic. PKfare gets no airline filter: its filter may key on the
   marketing carrier and hide a codeshare.
   6b. **The discount is never bigger than the markup.**
   `src/lib/eazair-discount-guard.ts`: the console and the server save refuse
   an active discount when any cabin has 0% markup, or a percentage discount
   above `100·m/(100+m)` of the lowest cabin markup `m`. A flat discount can
   still beat the markup on a cheap fare, so the Book check and the re-check
   never charge below the supplier's net fare for the party (`floorAtNet`);
   when that raises EazAir's number the lock reports `price_changed`.
7. **Authz.** `/api/meta/*` endpoints: `x-api-key` = `META_SEARCH_API_KEY`
   (the key EazAir already sends to `/api/meta/search`, as
   `PARTNER_FARESDREAM_KEY`). Console section: any staff read; manager or
   superadmin save, recorded in the Activity log (`admin_activity`) as
   `eazair_pricing.save`. Faresdream has no separate audit table; the
   Activity log is its audit trail.

## Turning it on and off

- On: apply `supabase/migrations/20261215120000_eazair_fare_gateway.sql`,
  deploy, save Mission Control → EAZAIR pricing, then add `faresdream` to
  EazAir's `FARE_GATEWAY_PARTNERS` Worker secret. EazAir derives the
  endpoints from `PARTNER_FARESDREAM_URL` by replacing the trailing `/search`.
- Off at once: remove `faresdream` from `FARE_GATEWAY_PARTNERS`. EazAir goes
  back to calling `/api/meta/search` live; nothing on Faresdream changes.
- Schema rollback: `supabase/rollbacks/20261215120000_eazair_fare_gateway_rollback.sql`,
  run only after the code is reverted and deployed (the file lists the order).
- Merging before the migration is safe for the website: ordinary bookings
  never write `meta_itinerary_id`. Switch EazAir on only after the migration.

## Surfaces

- Endpoints: `src/routes/api/meta/{pricing-rule,lock}.ts` and the
  `/api/public/meta/` copies; logic in `src/lib/meta-pricing-rule.ts`,
  `meta-lock-handler.ts`, `meta-lock-match.ts`, `meta-lock.server.ts`.
- Rule storage: `src/lib/eazair-discount.server.ts` (`eazair_discount_settings`).
- Console: Mission Control → EAZAIR pricing
  (`src/components/admin/EazairPricingPanel.tsx`,
  `src/lib/eazair-pricing.functions.ts`).
- Checkout: `src/routes/flight.booking.tsx`, `src/lib/meta-itinerary.functions.ts`,
  `createBooking` in `src/lib/bookings.functions.ts`.
- Tests: `node --test scripts/eazair-*.test.ts`.
