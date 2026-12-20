import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Plane,
  Search,
  ShieldCheck,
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
 * Route page: Los Angeles (LAX) → Dubai (DXB)
 * Fare data: KAYAK (checked 2026-12-20). Round-trip economy, 12-month medians.
 * Flight info: Emirates nonstop ~16h, also connections via other Gulf carriers.
 */

const PATH = "/flights/lax-to-dubai";
const CHECKED = "2026-12-20";

const fare = {
  low: 883,
  high: 1234,
  avg: 1013,
  direct: { airlines: "Emirates", duration: "16h" },
};

const quickFacts = [
  { icon: Plane, label: "Nonstop flights", value: "Emirates (daily)" },
  { icon: Clock, label: "Flight time", value: "About 16 hours nonstop" },
  { icon: Wallet, label: "Typical round trip", value: `$${fare.low}–$${fare.high}` },
  { icon: TrendingDown, label: "Average fare", value: `$${fare.avg}` },
  { icon: MapPin, label: "Distance", value: "8,339 miles" },
  { icon: CalendarDays, label: "Time difference", value: "+12 hours vs LA" },
];

const faqs = [
  {
    q: "How much does a flight from Los Angeles to Dubai cost?",
    a: `Round-trip flights from LAX to Dubai typically cost $${fare.low}–$${fare.high}, with an average around $${fare.avg} (economy, based on 12-month fare data). Business and first class fares are significantly higher, especially on Emirates.`,
  },
  {
    q: "Is there a direct flight from Los Angeles to Dubai?",
    a: "Yes. Emirates operates daily nonstop flights from LAX to Dubai International (DXB). The flight takes about 16 hours eastbound. Other options with one stop include Etihad (via Abu Dhabi), Qatar Airways (via Doha), and Turkish Airlines (via Istanbul).",
  },
  {
    q: "When is the cheapest time to fly from LA to Dubai?",
    a: "Generally, January to March and September to early November offer lower fares, avoiding peak holiday and summer travel periods. Prices spike in December and around Eid holidays.",
  },
  {
    q: "What is the best airline to fly from LAX to Dubai?",
    a: "Emirates is the only airline with nonstop service and is known for excellent onboard service. Etihad (connecting in Abu Dhabi) and Qatar Airways (via Doha) are also highly rated. For the cheapest fares, compare all options.",
  },
  {
    q: "Do I need a visa to visit Dubai from the US?",
    a: "US citizens receive a free 30-day visa on arrival in the UAE, so no advance visa application is needed for tourist visits. Your passport must be valid for at least 6 months.",
  },
  {
    q: "Can I book Los Angeles to Dubai flights by phone?",
    a: `Yes. Call ${PHONE_DISPLAY}, 24/7, for personalized help with business class, multi-city itineraries, or group travel to Dubai.`,
  },
];

export const Route = createFileRoute("/flights/lax-to-dubai")({
  head: () => {
    const title = "Los Angeles to Dubai Flights (LAX–DXB) from $883 | FaresDream";
    const description = `Cheap flights from Los Angeles to Dubai from $${fare.low}. Emirates nonstop in 16h, or save with connections. Compare fares, book online or call 24/7.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&h=630&q=80" },
      ],
      scripts: [
        jsonLdScript([
          breadcrumbLd([
            { name: "Flights", path: "/flights" },
            { name: "Los Angeles to Dubai", path: PATH },
          ]),
          faqLd(faqs),
        ]),
      ],
    };
  },
  component: LaxToDubaiPage,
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

function LaxToDubaiPage() {
  return (
    <PageShell
      eyebrow="LAX → DXB"
      title="Cheap Flights from Los Angeles to Dubai"
      crumb="Los Angeles to Dubai"
      photo="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&h=640&q=80"
      parents={[{ label: "Flights", href: "/flights" }]}
      search={<FlightSearchBar defaults={{ from: "LAX", to: "DXB" }} />}
      subtitle={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-4" aria-hidden="true" /> Round trips from ${fare.low}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Plane className="size-4" aria-hidden="true" /> Emirates nonstop 16h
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
            <span className="text-[11px] font-semibold uppercase tracking-wider">16h nonstop</span>
            <span className="relative my-1 flex w-28 items-center sm:w-40">
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
              <Plane className="mx-1 size-5 text-gold" aria-hidden="true" />
              <span className="h-px flex-1 border-t-2 border-dashed border-border" />
            </span>
            <span className="text-[11px]">8,339 miles</span>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-navy">DXB</p>
            <p className="text-sm font-semibold text-foreground">Dubai</p>
            <p className="text-xs text-muted-foreground">Dubai International</p>
          </div>
          <div className="flex flex-col gap-2 sm:border-l sm:border-border sm:pl-5">
            <a
              href="/?from=LAX&to=DXB"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition hover:brightness-110"
            >
              <Search className="size-4" aria-hidden="true" /> Search LAX–DXB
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
              A round trip from Los Angeles (LAX) to Dubai (DXB) typically costs ${fare.low}–${fare.high}, about ${fare.avg} on average.
              Emirates flies nonstop daily in about 16 hours. The cheapest fares are usually in January–March and September–November;
              December and summer are peak season. US citizens get a free 30-day visa on arrival.
            </p>
          </section>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <StatTile icon={TrendingDown} tone="green" label="From" value={`$${fare.low}`} />
            <StatTile icon={Wallet} label="Average" value={`$${fare.avg}`} />
            <StatTile icon={Plane} tone="navy" label="Nonstop" value="Emirates 16h" />
          </div>

          {/* Why fly LAX–DXB */}
          <Card>
            <SectionTitle>Why Fly Los Angeles to Dubai?</SectionTitle>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Dubai is one of the world's top destinations for luxury travel, shopping, and business. From LA, Emirates' daily nonstop
                makes it one of the most convenient long-haul routes from the West Coast to the Middle East.
              </p>
              <p>
                <strong className="text-foreground">Popular reasons to fly:</strong> Burj Khalifa and Dubai Mall, desert safaris, luxury resorts,
                business meetings in the UAE, and connections to destinations across the Middle East, Africa, and South Asia.
              </p>
              <p>
                <strong className="text-foreground">Save money:</strong> Fly in January–March or September–November to avoid peak season pricing.
                Consider connecting flights via Abu Dhabi (Etihad), Doha (Qatar), or Istanbul (Turkish) for lower fares with one stop.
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
              Our travel experts are available 24/7 for business class upgrades, multi-city trips, or group bookings to Dubai.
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
                <a href="/flights/jfk-to-dubai" className="text-primary hover:underline">
                  New York to Dubai
                </a>
              </li>
              <li>
                <a href="/flights/sfo-to-dubai" className="text-primary hover:underline">
                  San Francisco to Dubai
                </a>
              </li>
              <li>
                <a href="/destinations/dubai" className="text-primary hover:underline">
                  Dubai destination guide
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>

      <BottomSearchCta
        title="Ready to book Los Angeles to Dubai?"
        text="Compare prices and book online, or call our 24/7 travel experts."
        from="LAX" to="DXB"
      />
    </PageShell>
  );
}
