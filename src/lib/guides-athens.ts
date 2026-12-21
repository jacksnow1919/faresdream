/**
 * /guides/cheapest-time-to-fly-to-athens-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["athens"], the same rows that
 * power /destinations/athens. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["athens"]!;
const checked = data.checked; // 2026-11-28

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Athens (ATH)`,
    monthly: r.monthly,
    cheapestMonth: `${MONTHS[r.monthly.indexOf(lo)]} · ${usd(lo)}`,
    priciestMonths: order.slice(0, 2).map(([v, i]) => `${MONTHS[i]} ${usd(v)}`).join(" · "),
    typical: r.typical ?? "–",
    bookAhead: "Not measured",
    cheapestDay: r.cheapestDay ?? "–",
  };
});

const checkedLong = new Date(checked + "T12:00:00Z").toLocaleDateString("en-US", {
  month: "long", day: "numeric", year: "numeric",
});

export const athensGuide: Guide = {
  slug: "cheapest-time-to-fly-to-athens-from-usa",
  searchTo: "ATH",
  region: "International",
  photo: "https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "The Parthenon on the Acropolis hill at sunset, Athens, Greece",
  title: "Cheapest Time to Fly to Athens from the USA",
  metaTitle: "Cheapest Time to Fly to Athens from the USA (2027) | FaresDream",
  description:
    "January and February are the cheapest months to fly from the US to Athens. June is the most expensive on all 8 routes, costing 81–163% more. Month-by-month median fares from 8 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Athens page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Athens. On all 8 US routes we track, the cheapest month fell in that window. June was the most expensive month on every route, costing 81–163% more than the cheapest month. Los Angeles in February had the lowest median: $520 round trip.",
  keyFacts: [
    "Cheapest months: January–February on all 8 routes.",
    "Most expensive: June on all 8 routes, 81–163% above the cheapest month.",
    "Lowest monthly median: $520, Los Angeles in February.",
    "New York had the lowest 12-month average ($836); Washington the highest ($1,063).",
    "Year-round nonstop: Emirates from Newark; US airlines fly summer-only.",
    "June from Atlanta cost $1,693—163% more than the January low of $734.",
  ],
  table: {
    caption: "US–Athens round-trip economy fares: 8 US cities to Athens",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Athens, month by month?",
      paragraphs: [
        "US–Athens fares follow one of the clearest seasonal patterns we've seen: winter is cheap, summer is very expensive. June was the most expensive month on every single route, costing 81–163% more than the January/February lows.",
      ],
      bullets: [
        "January–February: the cheapest window on all 8 routes. Los Angeles hit $520 in February—the lowest monthly median in our data.",
        "March–April: fares start rising as Easter and spring break approach. Still 20–40% cheaper than summer.",
        "May: the transition month. Fares jump significantly as summer pricing kicks in.",
        "June: the most expensive month on all 8 routes. Dallas hit $1,631, Chicago $1,478, Atlanta $1,693.",
        "July–August: still expensive, but slightly below the June peak.",
        "September–November: fares drop back toward winter levels. Good shoulder season for travel.",
        "December: a small holiday bump, but still much cheaper than summer.",
      ],
    },
    {
      id: "summer-premium",
      heading: "How much more do summer flights to Athens cost?",
      paragraphs: [
        "June was the most expensive month on all 8 routes, 81–163% above the cheapest month. That's not a typo—June from Atlanta cost $1,693, compared to $734 in January (a 130% increase).",
        "If your dates are flexible, flying in January or February instead of June could save you $500–$1,000 per person.",
      ],
    },
    {
      id: "nonstops",
      heading: "Are there nonstop flights to Athens?",
      paragraphs: [
        "Year-round nonstop service is limited: Emirates flies Newark–Athens daily throughout the year. Delta, United and American operate nonstop flights from their hubs, but only during the summer season (roughly May–October).",
        "In winter, most US–Athens flights connect in a European hub like London, Frankfurt, or Istanbul. The connection adds 2–4 hours but doesn't necessarily cost more—winter connecting flights are often cheaper than summer nonstops.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Athens?",
      paragraphs: [
        "New York had the lowest 12-month average median fare ($836), followed by Los Angeles ($874) and Miami ($918). Washington was the most expensive ($1,063).",
        "New York's advantage comes from competition: Emirates has year-round nonstops, plus Delta and other carriers in summer.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Athens",
      paragraphs: [
        "Book in January or February for the cheapest fares—this is true from every US city.",
        "If you must travel in summer, September is significantly cheaper than June.",
        "Consider flying into Athens and out of another European city to maximize your trip.",
        "Turkish Airlines often has competitive connecting fares through Istanbul.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much more do summer flights to Athens cost?",
      a: "June was the most expensive month on all 8 routes, 81–163% above the cheapest month: for example $1,631 vs $621 from Dallas (12-month fare data, 12-month fare data analysis).",
    },
    {
      q: "Are there nonstop flights to Athens in winter?",
      a: "Yes, one: Emirates flies Newark–Athens year-round. Delta, United and American fly nonstop only in summer, so winter trips from other cities connect in Europe.",
    },
    {
      q: "Which US city has the cheapest flights to Athens?",
      a: "New York had the lowest 12-month average median fare ($836), followed by Los Angeles ($874) and Miami ($918). Washington was the most expensive ($1,063).",
    },
    {
      q: "Do I need a visa to visit Greece?",
      a: "US citizens do not need a visa for tourist visits up to 90 days within a 180-day period (Schengen Area rules). Starting in 2025, you may need ETIAS authorization—check before booking.",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/athens", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Rome", href: "/guides/cheapest-time-to-fly-to-rome-from-usa" },
    { label: "Cheapest time to fly to Istanbul", href: "/guides/cheapest-time-to-fly-to-istanbul-from-usa" },
    { label: "Athens destination page", href: "/destinations/athens" },
    { label: "All travel guides", href: "/guides" },
  ],
};
