# FaresDream

Flight search and booking website: [faresdream.com](https://www.faresdream.com).

- **App:** TanStack Start, React and Tailwind CSS
- **Hosting:** Cloudflare Workers (deploys automatically from `main`)
- **Database and sign-in:** Supabase
- **Flight data:** PKFARE, Duffel and mcontent, searched together

## Run it locally

```bash
npm install
npm run dev
```

Secrets go in `.env.local`, which is never committed. `.env` only holds the public Supabase values.

Cloudflare builds with npm 10, which checks the lockfile more strictly than npm 11. After changing packages, refresh the lockfile with `npx npm@10.9.2 install`.

## Airports

The search boxes load every airport from `src/lib/airports-all.gen.ts`, built from Duffel's airport list. Refresh it with `node scripts/update-airports.mjs`.

## EazAir fare gateway and shared fare cache

Faresdream is a partner of EazAir's one-search fare cache, the same way as Way4Fly.

- **Gateway** (`.claude/rules/eazair-gateway.md`): EazAir prices Faresdream from its own
  cached supplier search with the rule published at `GET /api/meta/pricing-rule` (set in
  Mission Control → EAZAIR pricing). When a traveller clicks Book, EazAir calls
  `POST /api/meta/lock`; Faresdream checks the fare live once and checkout charges that saved
  price (`?flight_id=`). `/api/meta/search` is unchanged and stays the fallback.
- **Shared cache** (`.claude/rules/shared-fare-cache.md`): `/flight/search` asks EazAir's cache
  first and falls back to the live search; checkout re-checks a cached fare live once.
- **Switches:** apply `supabase/migrations/20261215120000_eazair_fare_gateway.sql` (rollback in
  `supabase/rollbacks/`), save the EAZAIR pricing section, then add `faresdream` to EazAir's
  `FARE_GATEWAY_PARTNERS`. Set `SHARED_FARE_CACHE=on` here and add `faresdream` to EazAir's
  `FARE_CACHE_CLIENTS` for the cache. Optional: `CHECKOUT_RECHECK_MINUTES` (default 20),
  `SHARED_FARE_CACHE_URL`.

## Checks

```bash
npx tsc --noEmit
node --test scripts/flight-providers.test.ts scripts/admin-logic.test.ts scripts/fare-filters.test.ts scripts/airports.test.ts scripts/regional.test.ts scripts/eazair-quote.test.ts scripts/eazair-gateway.test.ts scripts/eazair-lock-link.test.ts scripts/eazair-discount-guard.test.ts scripts/shared-fare-cache.test.ts
npm run build
```
