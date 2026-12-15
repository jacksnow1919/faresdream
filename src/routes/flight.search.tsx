import { createFileRoute, Link } from "@tanstack/react-router";
import { currencyByCode } from "@/lib/regional";
import { useCurrency } from "@/components/site/CurrencyContext";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueries, useQuery, type UseQueryResult } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  ArrowUp,
  ChevronRight,
  History,
  Loader2,
  SlidersHorizontal,
  ThumbsUp,
  X,
} from "lucide-react";
import {
  readSharedFares,
  searchFlights,
  sharedCacheMaybeOn,
  type PkfareNormalisedFare,
} from "@/services/pkfareApi";
import { checkedAgo } from "@/lib/shared-fare-cache";
import { mergeFares, PROVIDER_KEYS, type ProviderAnswer } from "@/lib/flight-providers";
import { recordVisitorEvent } from "@/lib/visitor-tracking";
import { saveRecentSearch } from "@/lib/recent-searches";
import { saveSelectedFare } from "@/lib/selected-fare";
import { PHONE_DISPLAY } from "@/lib/brand";
import {
  AIRLINE_NAMES,
  airlineNameOf,
  applyFilters,
  carrierOf,
  computeBounds,
  emptyFilters,
  sortFares,
  tripMinutes,
  type Filters,
  type SortKey,
} from "@/lib/fare-filters";
import { DateStrip, ResultsSearchBar } from "@/components/site/ResultsSearchBar";
import { FareFilters } from "@/components/site/FareFilters";
import { FareCard } from "@/components/site/FareCard";
import { FlightSelectModal } from "@/components/site/FlightSelectModal";
import { cityOf, useAirports } from "@/lib/airports";

type SearchParams = {
  origin: string;
  destination: string;
  date: string;
  /** Present on round trips; fares then cover both directions. */
  returnDate?: string | undefined;
  passengers: number;
  cabin: "Economy" | "PremiumEconomy" | "Business" | "First";
  currency?: string | undefined;
  airline?: string | undefined;
};

const asStr = (v: unknown, fallback: string) =>
  typeof v === "string" && v.trim() !== "" ? v.trim() : fallback;

const isYmd = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

export const Route = createFileRoute("/flight/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    const pax = Number(search["passengers"]);
    const date = asStr(search["date"], format(new Date(), "yyyy-MM-dd"));
    const returnDate = asStr(search["returnDate"], "");
    return {
      origin: asStr(search["origin"], "JFK").toUpperCase(),
      destination: asStr(search["destination"], "MIA").toUpperCase(),
      date,
      ...(isYmd(returnDate) && returnDate >= date ? { returnDate } : {}),
      passengers: Number.isFinite(pax) && pax > 0 ? Math.min(9, Math.round(pax)) : 1,
      airline: asStr(search["airline"], "").toUpperCase().slice(0, 3),
      currency: asStr(search["currency"], "USD").toUpperCase(),
      cabin: (() => {
        const raw = asStr(search["cabin"], "Business").toLowerCase();
        if (raw === "economy") return "Economy" as const;
        if (raw === "premiumeconomy" || raw === "premium economy") return "PremiumEconomy" as const;
        if (raw === "first") return "First" as const;
        return "Business" as const;
      })(),
    };
  },

  head: () => ({
    meta: [
      { title: "Flight Search Results | FaresDream" },
      {
        name: "description",
        content:
          "Compare live flight fares with filters for stops, price, times, airlines and layovers.",
      },
      { property: "og:title", content: "Flight Search Results" },
      {
        property: "og:description",
        content: "Filter live fares by stops, price, airline and departure time.",
      },
    ],
  }),
  component: SearchPage,
  errorComponent: () => (
    <div className="page-gutter mx-auto max-w-2xl py-24 text-center">
      <h1 className="font-display text-2xl font-semibold text-navy">
        We are currently checking live rates with our airline desk.
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Please refresh or call our 24/7 concierge on {PHONE_DISPLAY} for instant options.
      </p>
    </div>
  ),
});

/**
 * What checkout needs to check a shared-cache fare live once: the API that
 * produced it, when it was checked, the cabin searched (never the supplier's
 * cabin label), the supplier's net price per adult and the flights' clocks.
 */
const sharedFareParams = (
  f: PkfareNormalisedFare,
  checkedAt: string,
  cabin: SearchParams["cabin"],
) => ({
  src: "shared" as const,
  prov: f.provider ?? ("pkfare" as const),
  ck: checkedAt,
  cab: cabin,
  net: String(f.price),
  carrier: f.carrierCode,
  departTime: f.departTime,
  ...(f.arriveDate ? { arriveDate: f.arriveDate } : {}),
  arriveTime: f.arriveTime,
  stops: String(f.stops),
  ...(f.inbound
    ? {
        retFlightNo: f.inbound.flightNo,
        retDepartTime: f.inbound.departTime,
        ...(f.inbound.arriveDate ? { retArriveDate: f.inbound.arriveDate } : {}),
        retArriveTime: f.inbound.arriveTime,
        retStops: String(f.inbound.stops),
      }
    : {}),
});

/** "06h 05m", as on the sort tabs. */
const clockDuration = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}h ${String(minutes % 60).padStart(2, "0")}m`;

const SEARCH_FRESH_MS = 10 * 60_000;

/** The fares so far from the APIs that have answered, and whether any are still working. */
function combineSearches(results: UseQueryResult<ProviderAnswer>[]) {
  const answers = results.flatMap((r) => (r.data ? [r.data] : []));
  return {
    allFlights: mergeFares(...answers.map((a) => a.fares)).fares,
    stillSearching: results.some((r) => r.isPending),
    // No API gave a real answer: they all failed, or none is switched on.
    isError: results.every((r) => !r.isPending) && !answers.some((a) => a.status === "ok"),
  };
}

function SearchPage() {
  const airportsStatus = useAirports();
  const { money, displayCurrency } = useCurrency();
  const search = Route.useSearch();
  const { origin, destination, date, returnDate, passengers, cabin, currency } = search;
  const airline = search.airline ?? "";
  const navigate = Route.useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedFare, setSelectedFare] = useState<PkfareNormalisedFare | null>(null);
  const closeSelected = useCallback(() => setSelectedFare(null), []);
  const [sort, setSort] = useState<SortKey>("cheapest");
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  // Fresh bounds whenever the query changes, so stale slider caps can't hide results.
  useEffect(() => {
    setFilters(emptyFilters);
  }, [origin, destination, date, returnDate, passengers, cabin, airline]);

  // One id per search, so the admin panel can show every API's answer on one row.
  const searchId = useMemo(
    () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [origin, destination, date, returnDate, passengers, cabin, airline, currency],
  );

  // EazAir's shared fare cache first (.claude/rules/shared-fare-cache.md): a
  // route anyone in the group searched in the last 24 h costs no API call.
  // Null or an error means the live search below runs exactly as before.
  // Skipped for airline-filtered searches (the server refuses those too, and
  // parties with children or infants, which this form doesn't send), and once
  // the server said "off".
  const sharedWanted = typeof window !== "undefined" && sharedCacheMaybeOn() && !airline;
  const sharedQuery = useQuery({
    queryKey: [
      "flight-search",
      "shared",
      origin,
      destination,
      date,
      returnDate,
      passengers,
      cabin,
      currency,
    ],
    enabled: sharedWanted,
    retry: false,
    staleTime: SEARCH_FRESH_MS,
    refetchOnReconnect: false,
    queryFn: () =>
      readSharedFares({
        origin,
        destination,
        departDate: date,
        ...(returnDate ? { returnDate } : {}),
        adults: passengers,
        cabinClass: cabin,
        currency: currency || "USD",
      }),
  });
  const sharedResult = sharedWanted && sharedQuery.data?.fares.length ? sharedQuery.data : null;
  const runLive = !sharedWanted || (sharedQuery.isFetched && !sharedResult);

  const live = useQueries({
    queries: PROVIDER_KEYS.map((provider) => ({
      enabled: runLive,
      queryKey: [
        "flight-search",
        provider,
        origin,
        destination,
        date,
        returnDate,
        passengers,
        cabin,
        airline,
        currency,
      ],
      retry: false,
      // Every search spends paid API lookups, so returning to the tab mustn't repeat one
      // until the fares are worth refreshing.
      staleTime: SEARCH_FRESH_MS,
      refetchOnReconnect: false,
      queryFn: () =>
        searchFlights(
          provider,
          {
            origin,
            destination,
            departDate: date,
            ...(returnDate ? { returnDate } : {}),
            adults: passengers,
            cabinClass: cabin,
            currency: currency || "USD",
            ...(airline ? { airline } : {}),
          },
          searchId,
        ),
    })),
    combine: combineSearches,
  });
  const allFlights = useMemo(
    () => (sharedResult ? mergeFares(sharedResult.fares).fares : live.allFlights),
    [sharedResult, live.allFlights],
  );
  const stillSearching = sharedResult ? false : live.stillSearching;
  const isError = sharedResult ? false : live.isError;
  /** Set when the fares came from EazAir's shared cache: when they were really checked. */
  const sharedCheckedAt = sharedResult?.checkedAt;

  const airlineName = airline ? (AIRLINE_NAMES[airline] ?? airline) : "";
  // One journey step per search, then one when every API has answered.
  const journeyRoute = `${origin}-${destination}`;
  useEffect(() => {
    recordVisitorEvent("search_run", {
      route: journeyRoute,
      detail: {
        date,
        cabin,
        travellers: passengers,
        ...(returnDate ? { return: returnDate } : {}),
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchId]);
  const faresFound = allFlights.length;
  useEffect(() => {
    if (!stillSearching) {
      recordVisitorEvent("search_result", { route: journeyRoute, detail: { fares: faresFound } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stillSearching, searchId]);

  const carrierFlights = useMemo(
    () =>
      airline
        ? allFlights.filter(
            (f) =>
              carrierOf(f) === airline.slice(0, 2) ||
              f.flightNo.toUpperCase().startsWith(airline) ||
              f.airline.toLowerCase().includes(airlineName.toLowerCase()),
          )
        : allFlights,
    [allFlights, airline, airlineName],
  );

  const bounds = useMemo(
    () =>
      computeBounds(carrierFlights, (code) => {
        const city = cityOf(code);
        return city === code ? code : `${city} (${code})`;
      }),
    // The status is here so layover names update once the full airport list arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [carrierFlights, airportsStatus],
  );

  // Remember this search (and its cheapest per-person fare) for the homepage "Recent Searches".
  const lowestPrice = carrierFlights.length ? bounds.minPrice : 0;
  const fareCurrency = carrierFlights[0]?.currency ?? currency ?? "USD";
  const shownCurrency = displayCurrency(fareCurrency);

  useEffect(() => {
    saveRecentSearch({
      origin,
      destination,
      date,
      passengers,
      cabin,
      currency: fareCurrency,
      ...(lowestPrice > 0 ? { price: lowestPrice } : {}),
    });
  }, [origin, destination, date, passengers, cabin, fareCurrency, lowestPrice]);

  const flights = useMemo(
    () => sortFares(applyFilters(carrierFlights, filters), sort, bounds),
    [carrierFlights, filters, sort, bounds],
  );

  const isLoading = stillSearching && carrierFlights.length === 0;
  const showEmpty = !isLoading && (isError || carrierFlights.length === 0);
  const filteredOut = !isLoading && !showEmpty && flights.length === 0;
  const fmt = (n: number) => money(n, fareCurrency);

  const cheapest = flights.length ? sortFares(flights, "cheapest", bounds)[0] : undefined;
  const fastest = flights.length ? sortFares(flights, "fastest", bounds)[0] : undefined;

  const fromCity = cityOf(origin);
  const toCity = cityOf(destination);

  // Checkout charges `price` as the booking total, so send per-person amounts × travellers.
  const fareDetailsSearch = (f: PkfareNormalisedFare) => ({
    // A fare from the shared cache is re-checked live when checkout opens.
    ...(sharedCheckedAt && f.id.startsWith("shared-")
      ? sharedFareParams(f, sharedCheckedAt, cabin)
      : {}),
    origin: f.origin,
    destination: f.destination,
    departDate: f.departDate,
    ...(f.inbound ? { returnDate: f.inbound.departDate } : {}),
    airline: f.airline,
    flightNo: f.flightNo,
    cabin: f.cabin,
    currency: f.currency,
    price: String(f.price * passengers),
    ...(f.provider ? { provider: f.provider } : {}),
    ...(f.baseFare !== undefined && f.taxes !== undefined
      ? { baseFare: String(f.baseFare * passengers), taxes: String(f.taxes * passengers) }
      : {}),
    adults: passengers,
  });

  // Select opens the flight details window; its Continue goes on to the next step.
  const selectButton = (f: PkfareNormalisedFare) => (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        setSelectedFare(f);
        recordVisitorEvent("fare_selected", {
          route: journeyRoute,
          detail: {
            airline: airlineNameOf(f),
            price: f.price,
            ...(f.provider ? { api: f.provider } : {}),
          },
        });
      }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-navy-foreground transition hover:brightness-110"
    >
      Select
    </button>
  );

  const filterPanel = (
    <FareFilters
      bounds={bounds}
      filters={filters}
      setFilters={setFilters}
      money={fmt}
      fromCity={fromCity}
      toCity={toCity}
    />
  );

  const best = flights.length ? sortFares(flights, "best", bounds)[0] : undefined;
  const sortTabs: { key: SortKey; label: string; fare: PkfareNormalisedFare | undefined }[] = [
    { key: "best", label: "Best", fare: best },
    { key: "cheapest", label: "Cheapest", fare: cheapest },
    { key: "fastest", label: "Fastest", fare: fastest },
  ];

  return (
    <div className="min-h-[100dvh] bg-secondary/40 pb-20">
      {/* Search bar: pinned under the site header while the results scroll (like Thomas Cook) */}
      <section className="sticky top-16 z-30 bg-linear-to-r from-primary to-sky-500 py-3 shadow-[0_6px_16px_rgb(15_23_42/0.12)]">
        <div className="page-container">
          <ResultsSearchBar
            key={`${origin}-${destination}-${date}-${returnDate ?? ""}-${passengers}-${cabin}`}
            query={{ origin, destination, date, returnDate, passengers, cabin }}
          />
        </div>
      </section>

      <section className="border-b border-border bg-card py-2.5">
        <div className="page-container">
          <DateStrip
            key={date}
            date={date}
            price={!isLoading && bounds.minPrice > 0 ? fmt(bounds.minPrice) : undefined}
            onPick={(d) =>
              navigate({
                search: (prev: SearchParams) => ({
                  ...prev,
                  date: d,
                  ...(prev.returnDate && prev.returnDate < d ? { returnDate: d } : {}),
                }),
              })
            }
          />
        </div>
      </section>

      <div className="page-container py-4">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link to="/" className="text-navy hover:underline">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span>Flights</span>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">
            {fromCity} to {toCity} flights
          </span>
        </nav>

        <div className="grid gap-5 lg:grid-cols-[15.625rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            {/* Pinned below the header (4rem) and the blue search panel (~7.75rem) */}
            <div className="sticky top-[12.75rem] space-y-3">
              <div className="max-h-[calc(100dvh-17rem)] overflow-y-auto rounded-lg [scrollbar-width:thin]">
                {filterPanel}
              </div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-sky-500 bg-card py-2 text-sm font-medium uppercase tracking-wide text-sky-700 transition hover:bg-sky-50"
              >
                Scroll to top <ArrowUp className="size-4" />
              </button>
            </div>
          </aside>

          <section aria-label="Flight results" className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h1 className="font-display text-base font-semibold text-foreground sm:text-lg">
                {fromCity} ({origin}) to {toCity} ({destination}) flights
                {returnDate ? (
                  <span className="font-normal text-muted-foreground"> · Round trip</span>
                ) : null}
              </h1>
              <div className="flex items-center gap-3">
                {!isLoading && !showEmpty ? (
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{flights.length}</span> Flights
                    Available
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-navy lg:hidden"
                >
                  <SlidersHorizontal className="size-4" /> Filter
                </button>
              </div>
            </div>

            {airline ? (
              <Link
                from={Route.fullPath}
                to="."
                search={(prev: SearchParams) => ({ ...prev, airline: "" })}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy/30 bg-card px-3 py-1 text-xs font-semibold text-navy hover:border-navy"
              >
                {airlineName} only <X className="size-3" />
              </Link>
            ) : null}

            {!isLoading && !showEmpty ? (
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {sortTabs.map((t) => {
                  const active = sort === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSort(t.key)}
                      className={`flex min-w-0 items-center gap-3 rounded-xl border px-3 py-2 text-left transition sm:px-4 sm:py-2.5 ${
                        active
                          ? "border-navy bg-sky-50 text-navy"
                          : "border-border bg-card text-foreground hover:border-navy/40"
                      }`}
                    >
                      <span className="hidden shrink-0 sm:block" aria-hidden="true">
                        {t.key === "best" ? (
                          <ThumbsUp className="size-6" strokeWidth={1.6} />
                        ) : t.key === "cheapest" ? (
                          <span className="block w-6 text-center text-2xl leading-none">
                            {(currencyByCode(shownCurrency)?.symbol ?? shownCurrency).trim()}
                          </span>
                        ) : (
                          <History className="size-6" strokeWidth={1.6} />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wide sm:text-sm">
                          {t.label}
                        </span>
                        {t.fare ? (
                          <span className="block text-[11px] text-muted-foreground sm:text-xs">
                            {money(t.fare.price, t.fare.currency)}
                            <span className="hidden sm:inline"> | </span>
                            <span className="block sm:inline">
                              {clockDuration(tripMinutes(t.fare))}
                              {t.fare.inbound ? " total" : ""}
                            </span>
                          </span>
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {isLoading ? (
              <div className="space-y-4">
                <p className="flex items-center gap-2 text-sm font-medium text-navy">
                  <Loader2 className="size-4 animate-spin text-gold" />
                  Searching live fares…
                </p>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-40 animate-pulse rounded-xl border border-border bg-card"
                  />
                ))}
              </div>
            ) : null}

            {showEmpty ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
                <p className="font-display text-lg font-semibold text-navy">
                  {isError
                    ? "We are currently checking live rates with our airline desk."
                    : "No flights found for this route on this date."}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isError
                    ? "Please refresh or call our 24/7 concierge for instant options."
                    : "Please try another date or nearby airport."}
                </p>
              </div>
            ) : null}

            {filteredOut ? (
              <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
                <p className="font-display text-base font-semibold text-navy">
                  No flights match your filters.
                </p>
                <button
                  type="button"
                  onClick={() => setFilters(emptyFilters)}
                  className="mt-2 text-sm font-semibold text-gold underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : null}

            {flights.length > 0 && shownCurrency !== fareCurrency ? (
              <p className="rounded-xl border border-primary/15 bg-sky-50 px-4 py-2.5 text-sm text-navy">
                Prices are estimates in {shownCurrency}. You pay in {fareCurrency} at checkout.
              </p>
            ) : null}

            {sharedCheckedAt && flights.length > 0 ? (
              <p className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground">
                Prices checked {checkedAgo(sharedCheckedAt)}. We check the live price again before
                you pay.
              </p>
            ) : null}

            {stillSearching && flights.length > 0 ? (
              <p className="flex items-center gap-2 text-sm font-medium text-navy">
                <Loader2 className="size-4 animate-spin text-gold" />
                Checking more airlines…
              </p>
            ) : null}

            {flights.map((f) => (
              <FareCard
                key={f.id}
                fare={f}
                airline={airlineNameOf(f)}
                price={money(f.price, f.currency)}
                action={selectButton(f)}
              />
            ))}
          </section>
        </div>
      </div>

      {selectedFare ? (
        <FlightSelectModal
          fare={selectedFare}
          airline={airlineNameOf(selectedFare)}
          travellers={passengers}
          continueTo={(className) => (
            <Link
              to="/flight/fare-details"
              search={fareDetailsSearch(selectedFare)}
              onClick={() =>
                saveSelectedFare({ fare: selectedFare, airline: airlineNameOf(selectedFare) })
              }
              className={className}
            >
              Continue
            </Link>
          )}
          onClose={closeSelected}
        />
      ) : null}

      {filtersOpen ? (
        <div className="fixed inset-0 z-50 flex items-end bg-navy/60 backdrop-blur-sm lg:hidden">
          <div className="flex max-h-[85dvh] w-full flex-col rounded-t-2xl bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <h2 className="font-display text-lg font-semibold text-navy">Filter</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-2 hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-4">{filterPanel}</div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="w-full rounded-full bg-navy px-4 py-3 text-sm font-semibold text-navy-foreground"
              >
                Show {flights.length} flights
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
