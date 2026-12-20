import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock,
  FileText,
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
 * Route page: New York JFK → New Delhi (DEL)
 * Fare data: KAYAK (checked 2026-12-20). Round-trip economy, 12-month medians.
 * Nonstop: Air India, American Airlines ~14h 50m.
 */

const PATH = "/flights/jfk-to-delhi";
const CHECKED = "2026-12-20";

const fare = {
  low: 789,
  high: 1195,
  avg: 939,
  direct: { airlines: "Air India and American Airlines", duration: "14h 50m" },
};

const quickFacts = [
  { icon: Plane, label: "Nonstop flights", value: "Air India, American Airlines" },
  { icon: Clock, label: "Flight time", value: "About 14–15 hours nonstop" },
  { icon: Wallet, label: "Typical round trip", value: `$${fare.low}–$${fare.high}` },
  { icon: TrendingDown, label: "Average fare", value: `$${fare.avg}` },
  { icon: MapPin, label: "Distance", value: "7,318 miles" },
  { icon: FileText, label: "Visa", value: "E-visa required for US citizens" },
];

const faqs = [
  {
    q: "How much does a flight from New York to Delhi cost?",
    a: `Round-trip flights from JFK to Delhi typically cost $${fare.low}–$${fare.high}, with an average around $${fare.avg} (economy class, based on 12-month fare data). Prices peak during Diwali (October–November) and December holidays.`,
  },
  {
    q: "Is there a direct flight from New York to Delhi?",
    a: "Yes. Air India and American Airlines operate nonstop flights from JFK to Delhi's Indira Gandhi International Airport (DEL). Flight time is about 14 hours 50 minutes eastbound, slightly shorter westbound.",
  },
  {
    q: "When is the cheapest time to fly from New York to Delhi?",
    a: "Generally, January–March (after the holiday season) offers the lowest fares. Avoid Diwali season (Oct–Nov), Christmas/New Year, and summer (May–July) when prices are highest due to wedding season and school breaks.",
  },
  {
    q: "What is the best airline to fly from JFK to Delhi?",
    a: "Air India has the most nonstop frequencies and is often cheapest. American Airlines' nonstop is a good alternative, especially for AAdvantage members. For connections, Emirates (via Dubai) and Qatar Airways (via Doha) offer excellent service.",
  },
  {
    q: "Do I need a visa to visit India from the US?",
    a: "Yes. US citizens can apply for an e-Tourist Visa online through the official Indian government portal (indianvisaonline.gov.in). Apply at least 4 days before travel; visas are valid for 1 year with multiple entries.",
  },
  {
    q: "Can I book New York to Delhi flights by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24/7, for help with multi-city India trips, business class upgrades, family bookings, or last-minute emergency travel.`,
  },
];

export const Route = createFileRoute("/flights/jfk-to-delhi")({
  head: () => {
    const title = "New York to Delhi Flights (JFK–DEL) from $789 | FaresDream";
    const description = `Cheap flights from New York JFK to Delhi from $${fare.low}. Air India & American nonstop in ~15h. Compare fares, book online or call 24/7.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop" },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "New York to Delhi", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: JfkToDelhiPage,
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

function JfkToDelhiPage() {
  return (
    <PageShell
      eyebrow="JFK → DEL"
      title="Cheap Flights from New York to Delhi"
      crumb="New York to Delhi"
      photo="https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop"
      parents={[{ label: "Flights", href: "/flights" }]}
      search={<FlightSearchBar defaults={{ from: "JFK", to: "DEL" }} />}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-4" aria-hidden="true" /> Round trips from ${fare.low}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Plane className="size-4" aria-hidden="true" /> Nonstop ~15h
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
            <p className="font-display text-3xl font-bold text-navy">JFK</p>
            <p className="text-sm font-semibold text-foreground">New York</p>
            <p className="text-xs text-muted-foreground">John F. Kennedy International</p>
          </div>
          <div className="flex flex-col items-center text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">~15h nonstop</span>
            <span className="relative my-1 flex w-28 items-center sm:w-40">
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
              <Plane className="mx-1 size-5 text-gold" aria-hidden="true" />
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
            </span>
            <span className="text-[11px]">7,318 miles</span>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-navy">DEL</p>
            <p className="text-sm font-semibold text-foreground">New Delhi</p>
            <p className="text-xs text-muted-foreground">Indira Gandhi International</p>
          </div>
          <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-5">
            <a
              href="/?from=JFK&to=DEL"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition hover:brightness-110"
            >
              <Search className="size-4" aria-hidden="true" /> Search JFK–DEL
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
              A round trip from New York (JFK) to New Delhi (DEL) typically costs ${fare.low}–${fare.high}, about ${fare.avg} on average.
              Air India and American Airlines fly nonstop in about 15 hours. January–March is usually cheapest; Diwali season
              (October–November) and December holidays are most expensive. US citizens need an e-visa before traveling.
            </p>
          </section>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <StatTile icon={TrendingDown} tone="green" label="From" value={`$${fare.low}`} />
            <StatTile icon={Wallet} label="Average" value={`$${fare.avg}`} />
            <StatTile icon={Plane} tone="navy" label="Nonstop" value="Air India ~15h" />
          </div>

          {/* Why fly JFK–DEL */}
          <Card>
            <SectionTitle>Why Fly New York to Delhi?</SectionTitle>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                New York to Delhi is one of the most popular US–India routes. With a large Indian-American community in the
                NYC metro area and Delhi serving as the gateway to North India, this route has excellent nonstop options.
              </p>
              <p>
                <strong className="text-foreground">Popular reasons to fly:</strong> Visiting family, business travel, tourism (Taj Mahal
                via Agra, Rajasthan palaces, Himalayan foothills), weddings, and religious pilgrimages.
              </p>
              <p>
                <strong className="text-foreground">Save money:</strong> Book 2–3 months ahead for best prices. Consider flying in
                January–March when fares are lowest. If dates are flexible, connecting via the Gulf (Emirates, Qatar) can be cheaper
                than nonstop.
              </p>
              <p>
                <strong className="text-foreground">Visa tip:</strong> Apply for your Indian e-visa at least 4 days before travel.
                The 1-year tourist e-visa allows multiple entries.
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
              Our travel experts are available 24/7 for multi-city India trips, business class upgrades, family bookings, or last-minute emergency travel.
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
                <a href="/flights/ewr-to-delhi" className="text-primary hover:underline">
                  Newark to Delhi
                </a>
              </li>
              <li>
                <a href="/guides/cheapest-time-to-fly-to-india-from-usa" className="text-primary hover:underline">
                  Cheapest time to fly to India
                </a>
              </li>
              <li>
                <a href="/destinations/new-delhi" className="text-primary hover:underline">
                  New Delhi destination guide
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>

      <BottomSearchCta
        title="Ready to book New York to Delhi?"
        text="Compare prices and book online, or call our 24/7 travel experts."
        from="JFK" to="DEL"
      />
    </PageShell>
  );
}
