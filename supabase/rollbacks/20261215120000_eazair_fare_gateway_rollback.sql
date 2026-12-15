-- Rollback for migrations/20261215120000_eazair_fare_gateway.sql.
-- First take faresdream off EazAir's FARE_GATEWAY_PARTNERS, so nothing calls the
-- endpoints that read these tables. Dropping meta_itineraries deletes saved
-- EazAir trips: export it first if any checkout may still need one. Dropping
-- bookings.meta_itinerary_id loses which saved trip a booking came from.
alter table public.bookings drop column if exists meta_itinerary_id;
drop trigger if exists set_meta_itineraries_updated_at on public.meta_itineraries;
drop function if exists public.meta_itineraries_touch_updated_at();
drop table if exists public.meta_itineraries;
drop table if exists public.eazair_discount_settings;
