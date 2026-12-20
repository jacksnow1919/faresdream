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
 * Route page: Los Angeles (LAX) → Honolulu (HNL)
 * Fare data: KAYAK (checked 2026-12-20). Round-trip economy, 12-month medians.
 */

const PATH = "/flights/lax-to-honolulu";
const CHECKED = "2026-12-20";

const fare = {
  low: 353,
  high: 550,
  avg: 452,
  direct: { airlines: "Alaska Airlines, Delta and others", duration: "6h 06m" },
};

const quickFacts = [
  { icon: Plane, label: "Nonstop flights", value: "Alaska, Delta, United, Hawaiian, Southwest" },
  { icon: Clock, label: "Flight time", value: "About 5.5–6 hours nonstop" },
  { icon: Wallet, label: "Typical round trip", value: `$${fare.low}–$${fare.high}` },
  { icon: TrendingDown, label: "Average fare", value: `$${fare.avg}` },
  { icon: MapPin, label: "Distance", value: "2,556 miles" },
  { icon: CalendarDays, label: "Time difference", value: "-2 to -3 hours vs LA" },
];

const faqs = [
  {
    q: "How much does a flight from Los Angeles to Honolulu cost?",
    a: `Round-trip flights from LAX to Honolulu typically cost $${fare.low}–$${fare.high}, with an average around $${fare.avg} (economy class, based on 12-month fare data). Prices vary by season and how far ahead you book.`,
  },
  {
    q: "Is there a direct flight from Los Angeles to Honolulu?",
    a: "Yes, multiple airlines offer nonstop flights from LAX to HNL, including Alaska Airlines, Delta, United, Hawaiian Airlines, and Southwest. Flight time is about 5.5–6 hours.",
  },
  {
    q: "When is the cheapest time to fly from LA to Hawaii?",
    a: "Generally, January (after New Year's), September, and October offer lower fares. Avoid December holidays, spring break, and June–August when prices peak.",
  },
  {
    q: "What is the best airline to fly from LAX to Honolulu?",
    a: "Hawaiian Airlines is known for the most authentic Hawaii experience with complimentary meals. Alaska Airlines often has competitive prices. Southwest offers no change fees. Compare all options for the best deal.",
  },
  {
    q: "Do I need a passport to fly from LA to Hawaii?",
    a: "No, Hawaii is a US state, so US citizens only need a valid government-issued ID (like a driver's license or Real ID). No passport required for domestic travel.",
  },
  {
    q: "Can I book Los Angeles to Honolulu flights by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24/7, for help with multi-island itineraries, honeymoon packages, or family trips to Hawaii.`,
  },
];

export const Route = createFileRoute("/flights/lax-to-honolulu")({
  head: () => {
    const title = "Los Angeles to Honolulu Flights (LAX–HNL) from $353 | FaresDream";
    const description = `Cheap flights from Los Angeles to Honolulu from $${fare.low}. Multiple daily nonstops in ~6 hours. Compare fares, book online or call 24/7.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: "https://images.unsplash.com/photo-1524565308556-b777381b2f73?auto=format&fit=crop&w=1200&h=630&q=80" },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "Los Angeles to Honolulu", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: LaxToHonoluluPage,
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

function LaxToHonoluluPage() {
  return (
    <PageShell
      eyebrow="LAX → HNL"
      title="Cheap Flights from Los Angeles to Honolulu"
      crumb="Los Angeles to Honolulu"
      photo="https://images.unsplash.com/photo-1524565308556-b777381b2f73?auto=format&fit=crop&w=1600&h=640&q=80"
      parents={[{ label: "Flights", href: "/flights" }]}
      search={<FlightSearchBar defaults={{ from: "LAX", to: "HNL" }} />}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-4" aria-hidden="true" /> Round trips from ${fare.low}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Plane className="size-4" aria-hidden="true" /> 6h nonstop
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
            <p className="font-display text-3xl font-bold text-navy">LAX</p>
            <p className="text-sm font-semibold text-foreground">Los Angeles</p>
            <p className="text-xs text-muted-foreground">Los Angeles International</p>
          </div>
          <div className="flex flex-col items-center text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">~6h nonstop</span>
            <span className="relative my-1 flex w-28 items-center sm:w-40">
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
              <Plane className="mx-1 size-5 text-gold" aria-hidden="true" />
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
            </span>
            <span className="text-[11px]">2,556 miles</span>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-navy">HNL</p>
            <p className="text-sm font-semibold text-foreground">Honolulu</p>
            <p className="text-xs text-muted-foreground">Daniel K. Inouye International</p>
          </div>
          <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-5">
            <a
              href="/?from=LAX&to=HNL"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition hover:brightness-110"
            >
              <Search className="size-4" aria-hidden="true" /> Search LAX–HNL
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
              A round trip from Los Angeles (LAX) to Honolulu (HNL) typically costs ${fare.low}–${fare.high}, about ${fare.avg} on average.
              Multiple airlines fly nonstop daily in about 5.5–6 hours. The cheapest fares are usually in January (post-holidays),
              September, and October. No passport needed—Hawaii is a US state!
            </p>
          </section>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <StatTile icon={TrendingDown} tone="green" label="From" value={`$${fare.low}`} />
            <StatTile icon={Wallet} label="Average" value={`$${fare.avg}`} />
            <StatTile icon={Plane} tone="navy" label="Nonstop" value="~6 hours" />
          </div>

          {/* Why fly LAX–HNL */}
          <Card>
            <SectionTitle>Why Fly Los Angeles to Honolulu?</SectionTitle>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Honolulu is the gateway to Oahu and Hawaii's most visited destination. From LA, you have more flight options to Hawaii
                than almost any other US city, with competitive prices from multiple airlines.
              </p>
              <p>
                <strong className="text-foreground">Popular reasons to fly:</strong> Waikiki Beach, Pearl Harbor, Diamond Head hike,
                North Shore surfing, Hawaiian cuisine, honeymoons, and family vacations.
              </p>
              <p>
                <strong className="text-foreground">Save money:</strong> Be flexible with dates—prices can vary $200+ between days.
                Consider flying midweek (Tuesday–Thursday) for better deals. Southwest and Hawaiian often run sales.
              </p>
              <p>
                <strong className="text-foreground">Note:</strong> Hawaii does not observe daylight saving time, so LA is 2 hours ahead
                in summer but 3 hours ahead in winter.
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
              Our travel experts are available 24/7 for multi-island trips, honeymoon packages, or family bookings to Hawaii.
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
                <a href="/flights/sfo-to-honolulu" className="text-primary hover:underline">
                  San Francisco to Honolulu
                </a>
              </li>
              <li>
                <a href="/guides/cheapest-time-to-fly-to-hawaii" className="text-primary hover:underline">
                  Cheapest time to fly to Hawaii
                </a>
              </li>
              <li>
                <a href="/destinations/honolulu" className="text-primary hover:underline">
                  Honolulu destination guide
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>

      <BottomSearchCta
        title="Ready to book Los Angeles to Honolulu?"
        text="Compare prices and book online, or call our 24/7 travel experts."
        from="LAX" to="HNL"
      />
    </PageShell>
  );
}
