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
 * Route page: Los Angeles (LAX) → Ho Chi Minh City (SGN)
 * Fare data: KAYAK (checked 2026-12-20). Round-trip economy, 12-month medians.
 * No nonstop flights; connections via Asian hubs.
 */

const PATH = "/flights/lax-to-ho-chi-minh-city";
const CHECKED = "2026-12-20";

const fare = {
  low: 741,
  high: 1074,
  avg: 860,
};

const quickFacts = [
  { icon: Plane, label: "Nonstop flights", value: "No nonstop; 1 stop via Asia" },
  { icon: Clock, label: "Total travel time", value: "About 18–22 hours with connection" },
  { icon: Wallet, label: "Typical round trip", value: `$${fare.low}–$${fare.high}` },
  { icon: TrendingDown, label: "Average fare", value: `$${fare.avg}` },
  { icon: MapPin, label: "Distance", value: "8,163 miles" },
  { icon: FileText, label: "Visa", value: "E-visa required for US citizens" },
];

const faqs = [
  {
    q: "How much does a flight from Los Angeles to Ho Chi Minh City cost?",
    a: `Round-trip flights from LAX to Saigon typically cost $${fare.low}–$${fare.high}, with an average around $${fare.avg} (economy class, based on 12-month fare data). Business class fares are significantly higher.`,
  },
  {
    q: "Is there a direct flight from Los Angeles to Vietnam?",
    a: "Currently there are no nonstop flights from LA to Ho Chi Minh City. The best connections are via Seoul (Korean Air, Asiana), Tokyo (ANA, Japan Airlines), Taipei (EVA Air, China Airlines), or Hong Kong (Cathay Pacific). Total travel time is about 18–22 hours.",
  },
  {
    q: "When is the cheapest time to fly from LA to Ho Chi Minh City?",
    a: "Generally, March–May and September–November offer lower fares, avoiding Tet (Vietnamese New Year, usually late Jan–Feb) and summer peak season. Prices are highest around Tet and December holidays.",
  },
  {
    q: "What is the best airline to fly from LAX to Saigon?",
    a: "Korean Air and EVA Air are popular for good service and convenient connections. Cathay Pacific (via Hong Kong) and Japan Airlines (via Tokyo) are also excellent options. Compare prices—the cheapest option varies by date.",
  },
  {
    q: "Do I need a visa to visit Vietnam from the US?",
    a: "Yes. US citizens can apply for an e-visa online (valid 90 days, single or multiple entry) through the official Vietnam Immigration website. Apply at least a week before travel. Always check current requirements.",
  },
  {
    q: "Can I book Los Angeles to Ho Chi Minh City flights by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24/7, for help with multi-city Vietnam trips, business class upgrades, or family bookings.`,
  },
];

export const Route = createFileRoute("/flights/lax-to-ho-chi-minh-city")({
  head: () => {
    const title = "Los Angeles to Ho Chi Minh City Flights (LAX–SGN) from $741 | FaresDream";
    const description = `Cheap flights from Los Angeles to Ho Chi Minh City (Saigon) from $${fare.low}. Best connections via Seoul, Tokyo, Taipei. Compare fares, book online or call 24/7.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&h=630&q=80" },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "Los Angeles to Ho Chi Minh City", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: LaxToSaigonPage,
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

function LaxToSaigonPage() {
  return (
    <PageShell
      eyebrow="LAX → SGN"
      title="Cheap Flights from Los Angeles to Ho Chi Minh City"
      crumb="Los Angeles to Ho Chi Minh City"
      photo="https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&h=640&q=80"
      parents={[{ label: "Flights", href: "/flights" }]}
      search={<FlightSearchBar defaults={{ from: "LAX", to: "SGN" }} />}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-4" aria-hidden="true" /> Round trips from ${fare.low}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Plane className="size-4" aria-hidden="true" /> 1-stop connections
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
            <span className="text-[11px] font-semibold uppercase tracking-wider">1+ stop</span>
            <span className="relative my-1 flex w-28 items-center sm:w-40">
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
              <Plane className="mx-1 size-5 text-gold" aria-hidden="true" />
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
            </span>
            <span className="text-[11px]">8,163 miles</span>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-navy">SGN</p>
            <p className="text-sm font-semibold text-foreground">Ho Chi Minh City</p>
            <p className="text-xs text-muted-foreground">Tan Son Nhat International</p>
          </div>
          <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-5">
            <a
              href="/?from=LAX&to=SGN"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition hover:brightness-110"
            >
              <Search className="size-4" aria-hidden="true" /> Search LAX–SGN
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
              A round trip from Los Angeles (LAX) to Ho Chi Minh City (SGN) typically costs ${fare.low}–${fare.high}, about ${fare.avg} on average.
              There are no nonstop flights—the best connections are via Seoul, Tokyo, Taipei, or Hong Kong (18–22 hours total).
              March–May and September–November usually have lower fares. US citizens need an e-visa before traveling.
            </p>
          </section>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <StatTile icon={TrendingDown} tone="green" label="From" value={`$${fare.low}`} />
            <StatTile icon={Wallet} label="Average" value={`$${fare.avg}`} />
            <StatTile icon={Clock} tone="navy" label="Travel time" value="18–22h" />
          </div>

          {/* Why fly LAX–SGN */}
          <Card>
            <SectionTitle>Why Fly Los Angeles to Ho Chi Minh City?</SectionTitle>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Ho Chi Minh City (Saigon) is Vietnam's largest city and economic hub. With a large Vietnamese-American community in
                Southern California, LAX–SGN is one of the busiest US–Vietnam routes.
              </p>
              <p>
                <strong className="text-foreground">Popular reasons to fly:</strong> Visiting family, business travel, tourism (War Remnants Museum,
                Cu Chi Tunnels, Mekong Delta), Vietnamese cuisine, and affordable cost of living for longer stays.
              </p>
              <p>
                <strong className="text-foreground">Best connections:</strong> Korean Air via Seoul (ICN) often has the best prices. EVA Air via
                Taipei and Cathay Pacific via Hong Kong offer premium service. Japan Airlines and ANA via Tokyo are also solid options.
              </p>
              <p>
                <strong className="text-foreground">Visa tip:</strong> Apply for your Vietnam e-visa at least 1 week before travel. It's valid for
                90 days and can be single or multiple entry.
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
              Our travel experts are available 24/7 for multi-city Vietnam trips, business class upgrades, or complex itineraries.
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
                <a href="/flights/sfo-to-ho-chi-minh-city" className="text-primary hover:underline">
                  San Francisco to Ho Chi Minh City
                </a>
              </li>
              <li>
                <a href="/destinations/ho-chi-minh-city" className="text-primary hover:underline">
                  Ho Chi Minh City guide
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>

      <BottomSearchCta
        title="Ready to book Los Angeles to Ho Chi Minh City?"
        text="Compare prices and book online, or call our 24/7 travel experts."
        from="LAX" to="SGN"
      />
    </PageShell>
  );
}
