import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Plane,
  Search,
  Sparkles,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { PageShell, Card, SectionTitle } from "@/components/site/ui";
import { FlightSearchBar } from "@/components/site/FlightSearchBar";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { BottomSearchCta } from "@/components/site/BottomSearchCta";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { breadcrumbLd, faqLd, jsonLdScript } from "@/lib/structured-data";

/**
 * Route page: Chicago (ORD) → Las Vegas (LAS)
 * Fare data: KAYAK (checked 2026-12-20). Round-trip economy, 12-month medians.
 */

const PATH = "/flights/chicago-to-las-vegas";
const CHECKED = "2026-12-20";

const fare = {
  low: 255,
  high: 423,
  avg: 337,
  direct: { airlines: "United Airlines, American Airlines and Frontier", duration: "4h 14m" },
};

const quickFacts = [
  { icon: Plane, label: "Nonstop flights", value: "United, American, Frontier, Spirit, Southwest" },
  { icon: Clock, label: "Flight time", value: "About 4–4.5 hours nonstop" },
  { icon: Wallet, label: "Typical round trip", value: `$${fare.low}–$${fare.high}` },
  { icon: TrendingDown, label: "Average fare", value: `$${fare.avg}` },
  { icon: MapPin, label: "Distance", value: "1,515 miles" },
  { icon: CalendarDays, label: "Time difference", value: "-2 hours vs Chicago" },
];

const faqs = [
  {
    q: "How much does a flight from Chicago to Las Vegas cost?",
    a: `Round-trip flights from Chicago to Las Vegas typically cost $${fare.low}–$${fare.high}, with an average around $${fare.avg} (economy class, based on 12-month fare data). Prices spike during major conventions and holiday weekends.`,
  },
  {
    q: "Is there a direct flight from Chicago to Las Vegas?",
    a: "Yes, multiple airlines offer nonstop flights from both Chicago O'Hare (ORD) and Midway (MDW) to Las Vegas. United, American, Frontier, Spirit, and Southwest all serve this route. Flight time is about 4–4.5 hours.",
  },
  {
    q: "When is the cheapest time to fly from Chicago to Las Vegas?",
    a: "Generally, January (after New Year's) and September–October offer lower fares. Avoid major convention dates (CES in January, big trade shows), major holidays, and holiday weekends when prices and hotels spike.",
  },
  {
    q: "Should I fly from O'Hare or Midway?",
    a: "Compare both! O'Hare (ORD) has more flights and carriers, but Midway (MDW) has Southwest, which often has competitive prices and no change fees. Midway is also smaller and easier to navigate.",
  },
  {
    q: "What is the best day to fly to Las Vegas?",
    a: "Tuesday and Wednesday are typically cheapest. Avoid Friday afternoon/evening departures and Sunday returns—the busiest and most expensive times for Vegas travelers.",
  },
  {
    q: "Can I book Chicago to Las Vegas flights by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24/7, for help with group trips, bachelor/bachelorette parties, or last-minute Vegas getaways.`,
  },
];

export const Route = createFileRoute("/flights/chicago-to-las-vegas")({
  head: () => {
    const title = "Chicago to Las Vegas Flights (ORD–LAS) from $255 | FaresDream";
    const description = `Cheap flights from Chicago to Las Vegas from $${fare.low}. Multiple daily nonstops in ~4 hours. Compare fares, book online or call 24/7.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: "https://images.unsplash.com/photo-1634400139456-292e44ca5327?auto=format&fit=crop&w=1200&h=630&q=80" },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "Chicago to Las Vegas", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: ChicagoToLasVegasPage,
});

function StatTile({
  icon: Icon,
  label,
  value,
  tone = "primary",
}: {
  icon: typeof Plane;
  label: string;
  value: string;
  tone?: "primary" | "green" | "gold" | "navy";
}) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    green: "bg-emerald-50 text-emerald-700",
    gold: "bg-gold/15 text-gold",
    navy: "bg-navy/10 text-navy",
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
      <span className={`grid size-10 place-items-center rounded-xl ${tones[tone]}`}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-display text-xl font-bold text-navy">{value}</p>
    </div>
  );
}

function ChicagoToLasVegasPage() {
  return (
    <PageShell
      eyebrow="ORD → LAS"
      title="Cheap Flights from Chicago to Las Vegas"
      crumb="Chicago to Las Vegas"
      photo="https://images.unsplash.com/photo-1634400139456-292e44ca5327?auto=format&fit=crop&w=1600&h=640&q=80"
      parents={[{ label: "Flights", href: "/flights" }]}
      search={<FlightSearchBar defaults={{ from: "ORD", to: "LAS" }} />}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-4" aria-hidden="true" /> Round trips from ${fare.low}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Plane className="size-4" aria-hidden="true" /> ~4h nonstop
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" /> Data checked{" "}
            <time dateTime={CHECKED}>December 20, 2026</time>
          </span>
        </span>
      }
    >
      {/* Boarding-pass route card */}
      <section className="-mt-2 overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border">
        <div className="grid items-center gap-4 p-5 sm:grid-cols-[1fr_auto_1fr_auto] sm:p-6">
          <div>
            <p className="font-display text-3xl font-bold text-navy">ORD</p>
            <p className="text-sm font-semibold text-foreground">Chicago</p>
            <p className="text-xs text-muted-foreground">O'Hare International</p>
          </div>
          <div className="flex flex-col items-center text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">~4h nonstop</span>
            <span className="relative my-1 flex w-28 items-center sm:w-40">
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
              <Plane className="mx-1 size-5 text-gold" aria-hidden="true" />
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
            </span>
            <span className="text-[11px]">1,515 miles</span>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-navy">LAS</p>
            <p className="text-sm font-semibold text-foreground">Las Vegas</p>
            <p className="text-xs text-muted-foreground">Harry Reid International</p>
          </div>
          <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-5">
            <a
              href="/?from=ORD&to=LAS"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition hover:brightness-110"
            >
              <Search className="size-4" aria-hidden="true" /> Search ORD–LAS
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy/5"
            >
              <Phone className="size-4" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 space-y-6">
          {/* Quick answer */}
          <section
            aria-label="Quick answer"
            className="relative overflow-hidden rounded-2xl bg-linear-to-br from-navy to-primary p-5 text-white shadow-card sm:p-7"
          >
            <Sparkles aria-hidden="true" className="absolute -right-4 -top-4 size-28 text-white/10" />
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="size-3.5" aria-hidden="true" /> Quick answer
            </p>
            <p className="relative mt-3 text-base leading-relaxed sm:text-lg">
              A round trip from Chicago to Las Vegas typically costs ${fare.low}–${fare.high}, about ${fare.avg} on average.
              Multiple airlines fly nonstop from both O'Hare and Midway in about 4 hours. January and September–October are
              usually cheapest. Avoid convention dates and major holiday weekends when prices spike.
            </p>
          </section>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <StatTile icon={TrendingDown} tone="green" label="From" value={`$${fare.low}`} />
            <StatTile icon={Wallet} label="Average" value={`$${fare.avg}`} />
            <StatTile icon={Plane} tone="navy" label="Nonstop" value="~4 hours" />
          </div>

          {/* Why fly ORD–LAS */}
          <Card>
            <SectionTitle>Why Fly Chicago to Las Vegas?</SectionTitle>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Chicago to Las Vegas is one of the busiest leisure routes in the US. With multiple daily nonstops from both
                Chicago airports, competition keeps prices reasonable and flight times convenient.
              </p>
              <p>
                <strong className="text-foreground">Popular reasons to fly:</strong> Vegas Strip, casinos and shows, bachelor/bachelorette
                parties, conventions and conferences, Grand Canyon day trips, Hoover Dam, and outdoor recreation (Red Rock Canyon, Lake Mead).
              </p>
              <p>
                <strong className="text-foreground">Save money:</strong> Fly Tuesday or Wednesday for lower fares. Check both ORD and MDW—
                Southwest at Midway often beats O'Hare prices. Book hotels separately from flights to compare deals. Avoid convention weeks.
              </p>
              <p>
                <strong className="text-foreground">Time zone:</strong> Las Vegas is 2 hours behind Chicago. Las Vegas does not observe
                daylight saving time (Nevada does, but Vegas casinos stay on Pacific Time year-round for consistency).
              </p>
            </div>
          </Card>

          {/* FAQs */}
          <Card>
            <SectionTitle>Frequently Asked Questions</SectionTitle>
            <div className="mt-4">
              <FaqAccordion items={faqs} />
            </div>
          </Card>
        </article>

        {/* Sidebar */}
        <aside className="space-y-4">
          <Card className="sticky top-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Phone className="size-4" aria-hidden="true" />
              Need help booking?
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Our travel experts are available 24/7 for group trips, bachelor/bachelorette parties, or last-minute Vegas getaways.
            </p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-navy/90"
            >
              <Phone className="size-4" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">No hold times · Expert agents</p>
          </Card>

          <Card>
            <div className="text-sm font-semibold text-navy">Route details</div>
            <dl className="mt-3 space-y-2 text-sm">
              {quickFacts.map((f) => (
                <div key={f.label} className="flex items-start gap-2">
                  <f.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-foreground">{f.label}</dt>
                    <dd className="text-muted-foreground">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Card>

          <Card>
            <div className="text-sm font-semibold text-navy">Related routes</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/flights/lax-to-las-vegas" className="text-primary hover:underline">
                  Los Angeles to Las Vegas
                </a>
              </li>
              <li>
                <a href="/guides/cheapest-time-to-fly-to-las-vegas" className="text-primary hover:underline">
                  Cheapest time to fly to Las Vegas
                </a>
              </li>
              <li>
                <a href="/destinations/las-vegas" className="text-primary hover:underline">
                  Las Vegas destination guide
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>

      <BottomSearchCta
        title="Ready to book Chicago to Las Vegas?"
        text="Compare prices and book online, or call our 24/7 travel experts."
        from="ORD" to="LAS"
      />
    </PageShell>
  );
}
