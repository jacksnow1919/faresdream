# Website search through EazAir's shared fare cache

**Status:** active once switched on. Every fare is a real supplier quote,
shown exactly as Faresdream shows a live one; nothing is estimated.
**Built:** 2026-12-15, ported from Way4Fly (`.claude/rules/shared-fare-cache.md`
in jacksnow1919/way4fly). Owner decision (28 Nov 2026): one 24 hour cache for
every site in the group, hosted on EazAir, first supplier that answers, and
"when user went to checkout the price should be refreshed by saying updated
price". EazAir side: `docs/fare-gateway.md` §11.

## How it works

1. `/flight/search` asks `readSharedCache` first. Faresdream calls EazAir's
   `POST https://www.eazair.com/api/public/fare-cache`
   (`x-partner: faresdream`, `x-api-key: META_SEARCH_API_KEY`). EazAir answers
   hits only: a route EazAir searched in the last 24 h costs no supplier
   call; a miss answers at once and the normal live search runs.
2. The answer is NET. **Faresdream's website shows the supplier's own price
   with no markup** (the PKFARE, Duffel and mContent normalisers set `price`
   to the supplier price per traveller), so `toWebsiteFare` shows a cached
   fare the same way: `price` = `net_per_adult` rounded to whole dollars, and
   the supplier's tax split when EazAir has it. No markup is added. If the
   website ever gets a markup, it must apply to cached fares in the same place.
3. The page says "Prices checked N minutes ago" above the results.
4. Continue on a cached fare carries `src=shared&prov=<supplier>&cab=<cabin
   searched>&net=<supplier net per adult>` plus the flights' local clocks.
   When checkout opens it runs `refreshCachedFare`: one live search on that
   supplier (others only if it fails), same flights matched exactly (the
   gateway's `searchForMatch`). A moved price shows "Price updated after a
   live check of this flight: it was X, it is now Y" and the new price is
   used; a gone flight blocks payment; no answer keeps the shown price, says
   so, and the travel desk confirms before any charge.

## Rules

1. **Live is the fallback, never removed.** Shared cache off, EazAir down,
   slow (2.5 s), a miss, an error, fewer than 10 fares or a row older than
   24 h: the page runs the three live provider queries exactly as before.
   When the server says the cache is off the page stops asking for the rest
   of the visit, so an off switch costs one call per visit, not per search.
   1a. **Skipped for parties with children or infants and for
   airline-filtered searches.** EazAir stores one blended price per
   traveller, and an airline filter is a supplier-side filter the cached list
   never had. (The website form sends adults only today; the server refuses
   the others anyway.)
   1b. **Checkout asks the same question.** The link carries the cabin
   searched (`cab`); the supplier's cabin label never decides the live check.
   No `cab` or no clocks: no check, the shown price stands and the desk
   confirms.
2. **USD only.** Every supplier quotes USD; other display currencies are
   converted in the browser and never sent here.
3. **Paused providers stay paused.** Shared fares from a paused API are
   dropped (`withoutPausedFares`), and so are fares from a supplier
   Faresdream has no keys for (`providerConfigured`), since checkout could
   never check them live.
4. **Never show a cached fare as live.** The "Prices checked" line stays on
   the page whenever the fares came from the shared cache, and fare details
   says "Price checked earlier · checked live again when checkout opens".
5. **Bots don't read it.** `admitCacheRead` applies the search guard's
   automation and country checks (no budget: a cache read calls no flight
   API). The checkout refresh is a real supplier search and goes through
   `admitSearch` like any other.

## Switches

- Faresdream: `SHARED_FARE_CACHE=on` (Worker variable). Anything else = off.
  Optional `SHARED_FARE_CACHE_URL` for testing. Needs `META_SEARCH_API_KEY`.
- EazAir: `faresdream` in `FARE_CACHE_CLIENTS`, and `PARTNER_FARESDREAM_KEY`
  equal to Faresdream's `META_SEARCH_API_KEY`.

## Surfaces

`src/lib/shared-fare-cache.ts` (pure), `src/lib/shared-fare-cache.functions.ts`,
`src/services/pkfareApi.ts` (`readSharedFares`), `src/routes/flight.search.tsx`,
`src/routes/flight.fare-details.tsx`, `src/routes/flight.booking.tsx`.
Tests: `node --test scripts/shared-fare-cache.test.ts`.
