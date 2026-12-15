-- EazAir fare gateway for Faresdream (same contract as Way4Fly and Flyingscanner;
-- EazAir's side is docs/fare-gateway.md in adsbymanish/eazair-voyage-finder).
--
-- 1. eazair_discount_settings: the EAZAIR pricing rule (markup % per cabin and
--    one discount) that EazAir reads at /api/meta/pricing-rule and applies to
--    its own cached supplier search. Same columns as Way4Fly's table.
--    No row is inserted: the rule is published only after a manager saves the
--    console's EAZAIR pricing section. Until then the endpoint answers 503
--    rule_unavailable and EazAir keeps Faresdream off the gateway.
-- 2. meta_itineraries: the trip and price saved by the Book check
--    (/api/meta/lock), loaded by checkout through ?flight_id= so the price is
--    read from the server, not from the link.
-- 3. bookings.meta_itinerary_id: which saved EazAir trip a booking came from,
--    so the travel desk sees what was priced. Null for every other booking.
--
-- Both new tables are server-side only: RLS on, a restrictive deny-all policy
-- for anon and authenticated, service role only (as provider_switches).
-- Safe to run twice.
-- Rollback: supabase/rollbacks/20261215120000_eazair_fare_gateway_rollback.sql

create table if not exists public.eazair_discount_settings (
  id uuid primary key default gen_random_uuid(),
  is_active boolean not null default false,
  discount_type text not null default 'percentage'
    check (discount_type = any (array['percentage'::text, 'flat'::text])),
  discount_value numeric not null default 0 check (discount_value >= 0),
  promo_code text not null default 'EAZAIR',
  updated_by text,
  updated_at timestamptz not null default now(),
  markup_economy numeric not null default 0
    check (markup_economy >= 0 and markup_economy <= 100),
  markup_premium_economy numeric not null default 0
    check (markup_premium_economy >= 0 and markup_premium_economy <= 100),
  markup_business numeric not null default 0
    check (markup_business >= 0 and markup_business <= 100),
  markup_first numeric not null default 0
    check (markup_first >= 0 and markup_first <= 100),
  constraint eazair_discount_pct_range
    check (discount_type <> 'percentage'::text or discount_value <= 100::numeric)
);

create table if not exists public.meta_itineraries (
  id uuid not null default gen_random_uuid() primary key,
  search_id text not null,
  partner text not null default 'eazair',
  source text check (source is null or source in ('pkfare', 'duffel', 'mcontent')),
  trip_type text not null default 'one_way',
  origin text not null,
  destination text not null,
  cabin_class text not null default 'economy',
  adults integer not null default 1,
  children integer not null default 0,
  infants integer not null default 0,
  airline text not null,
  airline_code text,
  flight_number text,
  depart_date date,
  return_date date,
  outbound jsonb not null default '{}'::jsonb,
  return_segment jsonb,
  base_fare numeric not null default 0,
  taxes_and_fees numeric not null default 0,
  total_price numeric not null default 0,
  final_price numeric check (final_price is null or final_price >= 0),
  -- The supplier's net price for one adult when it was priced: the payment
  -- re-check uses it to pick the same fare brand, never the marked-up price.
  net_price_per_adult numeric,
  promo_code text,
  previous_final_price numeric,
  -- True after a payment re-check that no supplier answered. updated_at still
  -- moves (so the row can't be used to farm supplier searches), and this flag
  -- keeps the failure visible to createBooking and the travel desk.
  last_check_failed boolean not null default false,
  currency text not null default 'USD',
  -- The lock sets 2 hours (LOCK_TTL_MINUTES); this default only covers a
  -- row written some other way.
  expires_at timestamptz not null default (now() + interval '2 hours'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists meta_itineraries_search_id_idx on public.meta_itineraries (search_id);

alter table public.eazair_discount_settings enable row level security;
alter table public.meta_itineraries enable row level security;

drop policy if exists "Server-side access only" on public.eazair_discount_settings;
create policy "Server-side access only" on public.eazair_discount_settings as restrictive for all
  to anon, authenticated using (false) with check (false);
drop policy if exists "Server-side access only" on public.meta_itineraries;
create policy "Server-side access only" on public.meta_itineraries as restrictive for all
  to anon, authenticated using (false) with check (false);

revoke all on public.eazair_discount_settings, public.meta_itineraries from anon, authenticated;
grant all on public.eazair_discount_settings, public.meta_itineraries to service_role;

alter table public.bookings
  add column if not exists meta_itinerary_id uuid;

-- For a database where an earlier draft of this file already made the table.
alter table public.meta_itineraries
  add column if not exists last_check_failed boolean not null default false;

-- Own trigger function, so this migration does not depend on a helper that
-- may or may not exist in this database.
create or replace function public.meta_itineraries_touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists set_meta_itineraries_updated_at on public.meta_itineraries;
create trigger set_meta_itineraries_updated_at
before update on public.meta_itineraries
for each row execute function public.meta_itineraries_touch_updated_at();
