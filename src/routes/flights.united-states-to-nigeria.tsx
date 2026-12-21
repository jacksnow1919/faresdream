import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock,
  FileText,
  Lightbulb,
  MapPin,
  Phone,
  Plane,
  PlaneLanding,
  ShieldAlert,
  Sparkles,
  Sun,
} from "lucide-react";
import { PageShell, Card, SectionTitle } from "@/components/site/ui";
import { FlightSearchBar } from "@/components/site/FlightSearchBar";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { BottomSearchCta } from "@/components/site/BottomSearchCta";
import { GuideStatTiles, MonthlyFareChart } from "@/components/site/GuideVisuals";
import type { GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";
import { destinationPhotoUrl } from "@/lib/destinations";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { breadcrumbLd, faqLd, jsonLdScript } from "@/lib/structured-data";

/**
 * Country route page: United States -> Nigeria (test page for the country template).
 * Fare numbers: KAYAK 12-month median round-trip economy fares already stored in
 * destination-fares.ts (Lagos checked 2026-11-26, Abuja 2026-11-28). Patterns only, no "current price".
 * Non-fare facts: official sources (Nigeria Immigration Service, US State Dept), checked 2026-11-29.
 */

const PATH = "/flights/united-states-to-nigeria";
const lagos = destinationFares["lagos"]!;
const abuja = destinationFares["abuja"]!;

const toGuideRows = (city: string, rows: typeof lagos.rows): GuideRouteRow[] =>
  rows.map((r) => ({
    route: `${r.from} – ${city}`,
    monthly: r.monthly,
    cheapestMonth: r.cheapestMonth,
    priciestMonths: r.priciestMonth,
    typical: r.typical ?? "",
    bookAhead: "",
    cheapestDay: r.cheapestDay ?? "",
  }));

const lagosRows = toGuideRows("Lagos", lagos.rows);
const abujaRows = toGuideRows("Abuja", abuja.rows);
const allRows = [...lagosRows, ...abujaRows];

const quickAnswer =
  "January to April is usually the cheapest time to fly from the US to Nigeria (the cheapest month fell in that window on 12 of the 15 US routes to Lagos and Abuja in recent fare data). December is the most expensive: it was the priciest month on 14 of the 15 routes, at 43–119% above each route's cheapest month. Lagos has the only nonstop flights from the US (Delta from New York and Atlanta, United from Washington); Abuja always needs a connection.";

const quickFacts = [
  { icon: Plane, label: "Nonstop routes", value: "New York (JFK), Atlanta and Washington (Dulles) to Lagos" },
  { icon: Clock, label: "Nonstop flight time", value: "About 10 hours (New York to Lagos)" },
  { icon: PlaneLanding, label: "Main arrival airports", value: "Lagos (LOS) and Abuja (ABV)" },
  { icon: CalendarDays, label: "Priciest month", value: "December, on 14 of 15 routes" },
  { icon: FileText, label: "Visa", value: "E-visa needed for US passports (no visa on arrival)" },
  { icon: Sun, label: "Time zone", value: "West Africa Time, UTC+1, no daylight saving" },
];

const cities = [
  {
    name: "Lagos",
    code: "LOS",
    href: "/destinations/lagos",
    photo: "pexels:37505507",
    alt: "Lagos skyline across the water",
    text: "Nigeria's largest city and main international gateway, arriving at Murtala Muhammed International (LOS). It's the only Nigerian city with nonstop flights from the US.",
    fact: `Lowest monthly median in our data: $1,031 from Chicago in April`,
  },
  {
    name: "Abuja",
    code: "ABV",
    href: "/destinations/abuja",
    photo: "pexels:34282546",
    alt: "Abuja National Mosque",
    text: "The capital, served by Nnamdi Azikiwe International (ABV), about 20 km from the city. No nonstop flights from the US; most trips connect in Addis Ababa, Istanbul, Doha, London or Casablanca.",
    fact: `Lowest monthly median in our data: $969 from Los Angeles in January`,
  },
  {
    name: "Port Harcourt",
    code: "PHC",
    href: null,
    photo: null,
    alt: "",
    text: "The oil-industry hub of the Niger Delta, served by Port Harcourt International (PHC). Fly via Lagos or Abuja on a domestic flight, or connect through an African or European hub.",
    fact: "We don't have fare data for Port Harcourt yet. Call us for a quote.",
  },
];

const faqs = [
  {
    q: "When is the cheapest time to fly from the US to Nigeria?",
    a: "January to April. February was the cheapest month on 5 of 8 US routes to Lagos, and January to March on 6 of 7 routes to Abuja (12-month median round-trip fares). The lowest monthly medians in our data were $969 (Los Angeles to Abuja, January) and $1,031 (Chicago to Lagos, April).",
  },
  {
    q: "How much more does it cost to fly to Nigeria at Christmas?",
    a: "December was the most expensive month on 14 of 15 major US routes. For example, Houston to Lagos was $2,665 in December vs $1,218 in February, and Dallas to Abuja $2,077 vs $1,064 in March (12-month fare data median round-trip fares, 12-month fare data analysis).",
  },
  {
    q: "Are there direct flights from the US to Nigeria?",
    a: "Yes, to Lagos only. In current schedules, Delta flies nonstop from New York JFK (about 10h 04m) and Atlanta, and United from Washington Dulles (not daily). There are no nonstop flights from the US to Abuja or Port Harcourt.",
  },
  {
    q: "Should I fly into Lagos or Abuja?",
    a: "Fly into the city closest to where you're going. Lagos has nonstop options, but from 6 of the 7 US cities we checked for both, Abuja's cheapest month was cheaper than Lagos's, so compare both if you can travel within Nigeria.",
  },
  {
    q: "Do US citizens need a visa for Nigeria?",
    a: "Yes. Nigeria ended visa on arrival in May 2025, so apply for an e-visa on the Nigeria Immigration Service website (evisa.immigration.gov.ng) before you travel and complete the online landing card. Always check the official site for current rules.",
  },
  {
    q: "Can I book flights to Nigeria by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24 hours a day, 7 days a week, for family, multi-city or group trips to Nigeria.`,
  },
];

export const Route = createFileRoute("/flights/united-states-to-nigeria")({
  head: () => {
    const title = "Cheap Flights from the US to Nigeria: Cheapest Months & Nonstops | FaresDream";
    const description =
      "January–April is usually cheapest to fly from the US to Nigeria; December is priciest on 14 of 15 routes. Fares by month from 8 US cities to Lagos and Abuja, nonstops and visa tips.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: destinationPhotoUrl("pexels:37505507", 1200, 480) },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "United States to Nigeria", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: UsToNigeriaPage,
});

function ArrivalCityChart() {
  const [city, setCity] = useState<"Lagos" | "Abuja">("Lagos");
  const rows = city === "Lagos" ? lagosRows : abujaRows;
  return (
    <div className="space-y-3">
      <div role="tablist" aria-label="Arrival city" className="flex gap-2">
        {(["Lagos", "Abuja"] as const).map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={c === city}
            onClick={() => setCity(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              c === city ? "border-gold bg-gold text-navy" : "border-border bg-card text-navy hover:border-navy/40"
            }`}
          >
            To {c}
          </button>
        ))}
      </div>
      <MonthlyFareChart key={city} rows={rows} title={`Flight prices from the US to ${city} by month`} />
      <p className="text-xs text-muted-foreground">
        12-month median fares, checked {city === "Lagos" ? "Nov 26, 2026" : "Nov 28, 2026"}. These are past medians to show
        seasonal patterns, not live prices. Search or call for today's fares.
      </p>
    </div>
  );
}

function UsToNigeriaPage() {
  return (
    <PageShell
      eyebrow="United States → Nigeria"
      title="Cheap Flights from the US to Nigeria"
      crumb="United States to Nigeria"
      parents={[{ label: "Flights", href: "/flights" }]}
      photo={destinationPhotoUrl("pexels:37505507", 1600, 640)}
      subtitle="When to book, which US cities fly nonstop, and where to land: Lagos, Abuja or Port Harcourt."
      search={<FlightSearchBar defaults={{ to: "LOS" }} />}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 space-y-6">
          <section
            aria-label="Quick answer"
            className="relative overflow-hidden rounded-2xl bg-linear-to-br from-navy to-primary p-5 text-white shadow-card sm:p-7"
          >
            <Lightbulb aria-hidden="true" className="absolute -right-4 -top-4 size-28 text-white/10" />
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="size-3.5" aria-hidden="true" /> Quick answer
            </p>
            <p className="relative mt-3 text-base leading-relaxed sm:text-lg">{quickAnswer}</p>
          </section>

          <GuideStatTiles rows={allRows} />

          <ArrivalCityChart />

          <Card>
            <SectionTitle>Flights from the US to Nigeria: quick facts</SectionTitle>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {quickFacts.map((f) => (
                <li key={f.label} className="flex gap-3 rounded-xl bg-secondary/60 p-3">
                  <f.icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</span>
                    <span className="text-sm font-medium text-navy">{f.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Nonstop routes and flight time from current schedules (Nov 2026). Airline schedules change; your search shows
              what's operating on your dates.
            </p>
          </Card>

          <Card>
            <SectionTitle>Which US city is cheapest for Nigeria?</SectionTitle>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
                    <th scope="col" className="rounded-l-lg px-3 py-2.5 font-semibold">From</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">To Lagos: cheapest month</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">To Abuja: cheapest month</th>
                    <th scope="col" className="rounded-r-lg px-3 py-2.5 font-semibold">Nonstop?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {lagos.rows.map((r) => {
                    const city = r.from.split(" (")[0]!.split("–")[0]!.trim();
                    const ab = abuja.rows.find((a) => a.from.startsWith(city));
                    return (
                      <tr key={r.from}>
                        <th scope="row" className="px-3 py-3 font-semibold text-navy">{r.from}</th>
                        <td className="px-3 py-3">{r.cheapestMonth}</td>
                        <td className="px-3 py-3">{ab ? ab.cheapestMonth : "No data"}</td>
                        <td className="px-3 py-3">{r.nonstop ? "Yes, to Lagos" : "No, 1+ stop"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Median round-trip economy fares over the past 12 months (Nov 2026).</p>
          </Card>

          <section aria-labelledby="where-to-land" className="space-y-3">
            <h2 id="where-to-land" className="font-display text-xl font-semibold text-navy">
              Where to land in Nigeria
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {cities.map((c) => (
                <div key={c.code} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                  {c.photo ? (
                    <img
                      src={destinationPhotoUrl(c.photo, 600, 300)}
                      alt={c.alt}
                      width={600}
                      height={300}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-36 place-items-center bg-secondary">
                      <MapPin className="size-8 text-gold" aria-hidden="true" />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-display text-lg font-bold text-navy">
                      {c.name} <span className="text-sm text-muted-foreground">({c.code})</span>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/80">{c.text}</p>
                    <p className="mt-2 text-xs font-semibold text-navy">{c.fact}</p>
                    {c.href ? (
                      <Link to={c.href} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                        Flights to {c.name} →
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Card>
            <SectionTitle>Before you fly to Nigeria</SectionTitle>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
              <li>
                <strong className="text-navy">Visa:</strong> US passport holders need a visa. Nigeria ended visa on
                arrival in May 2025; apply for an e-visa at evisa.immigration.gov.ng and fill in the online landing card
                before boarding. Former Nigerian citizens can travel with their old Nigerian passport; check the Nigeria
                Immigration Service for the rules.
              </li>
              <li>
                <strong className="text-navy">Safety:</strong> the US State Department rates Nigeria Level 3, "Reconsider
                travel" (updated April 8, 2026). Read the current advisory on travel.state.gov before you book.
              </li>
              <li>
                <strong className="text-navy">Weather:</strong> November to March is the dry season, with Harmattan haze
                from December; the rainy season runs from about April to October.
              </li>
              <li>
                <strong className="text-navy">Time:</strong> Nigeria uses West Africa Time (UTC+1) all year, 6 hours ahead
                of New York in winter and 5 hours ahead in summer.
              </li>
              <li>
                <strong className="text-navy">Bags:</strong> many fares to Nigeria include two checked bags, but not all.
                Check your fare before you pay.
              </li>
            </ul>
          </Card>

          <Card>
            <SectionTitle>Tips for cheaper flights to Nigeria</SectionTitle>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>Avoid December if you can: it was the priciest month on 14 of 15 routes in our data.</li>
              <li>If you must travel at Christmas, book early and compare one-stop routes through Europe, the Gulf and Africa as well as nonstops.</li>
              <li>Check both Lagos and Abuja: if you can take a domestic flight, the other city may be cheaper.</li>
              <li>The nonstop isn't always cheapest: Atlanta had a nonstop but the highest typical fare to Lagos ($1,889) in our data.</li>
            </ul>
          </Card>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-navy">US to Nigeria flights: common questions</h2>
            <FaqAccordion items={faqs} initialCount={faqs.length} />
          </section>
        </article>

        <aside>
          <div className="space-y-4 lg:sticky lg:top-24">
          <Card>
            <p className="font-display text-lg font-bold text-navy">Family or group trip to Nigeria?</p>
            <p className="mt-2 text-sm text-foreground/80">
              Our agents compare connections and fares not shown online, 24/7.
            </p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 font-semibold text-navy"
            >
              <Phone className="size-4" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
          </Card>
          <Card>
            <p className="flex items-center gap-2 font-semibold text-navy">
              <ShieldAlert className="size-4 text-gold" aria-hidden="true" /> Related pages
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/destinations/$slug" params={{ slug: "lagos" }} className="text-primary hover:underline">Cheap flights to Lagos</Link></li>
              <li><Link to="/destinations/$slug" params={{ slug: "abuja" }} className="text-primary hover:underline">Cheap flights to Abuja</Link></li>
              <li><Link to="/destinations/$slug" params={{ slug: "accra" }} className="text-primary hover:underline">Cheap flights to Accra, Ghana</Link></li>
              <li><Link to="/flights" className="text-primary hover:underline">All flight routes</Link></li>
            </ul>
          </Card>
          </div>
        </aside>
      </div>
      <BottomSearchCta title="Find cheap flights to Nigeria" to="LOS" />
    </PageShell>
  );
}
