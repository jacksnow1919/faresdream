/**
 * /guides/cheapest-time-to-fly-to-lisbon-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["lisbon"], the same rows that
 * power /destinations/lisbon. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["lisbon"]!;
const checked = data.checked; // 2026-11-28

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Lisbon (LIS)`,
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

export const lisbonGuide: Guide = {
  slug: "cheapest-time-to-fly-to-lisbon-from-usa",
  searchTo: "LIS",
  region: "International",
  photo: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Traditional yellow tram on a narrow street in Lisbon, Portugal",
  title: "Cheapest Time to Fly to Lisbon from the USA",
  metaTitle: "Cheapest Time to Fly to Lisbon from the USA (2027) | FaresDream",
  description:
    "January and February are the cheapest months to fly from the US to Lisbon. June is the most expensive on all 8 routes, costing 57–119% more. Month-by-month median fares from 8 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Lisbon page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Lisbon. On all 8 US routes we track, the cheapest month fell in that window. June was the most expensive month on every route, costing 57–119% more than the cheapest month. New York in January had the lowest median: $543 round trip.",
  keyFacts: [
    "Cheapest months: January–February on all 8 routes.",
    "Most expensive: June on all 8 routes, 57–119% above the cheapest month.",
    "Lowest monthly median: $543, New York in January.",
    "New York had the lowest 12-month average ($792); Washington the highest ($1,035).",
    "Nonstop: TAP Portugal from 9 US cities, plus United, Delta and American.",
    "June from Miami cost $1,296—119% more than the January low of $591.",
  ],
  table: {
    caption: "US–Lisbon round-trip economy fares: 8 US cities to Lisbon",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Lisbon, month by month?",
      paragraphs: [
        "US–Lisbon fares follow a classic seasonal pattern: winter is cheap, summer is expensive. June was the most expensive month on every route, costing 57–119% more than the January/February lows.",
      ],
      bullets: [
        "January–February: the cheapest window on all 8 routes. New York hit $543 in January—the lowest monthly median in our data.",
        "March–April: fares start rising. Easter drives some demand, but prices are still 20–30% below summer.",
        "May: the transition month. Prices jump as summer travel kicks in.",
        "June: the most expensive month on all 8 routes. Washington hit $1,418, Miami $1,296.",
        "July–August: still expensive, but slightly below the June peak.",
        "September–October: shoulder season. Great weather, lower prices than summer.",
        "November: fares drop to near-winter levels.",
        "December: a small holiday bump, but still much cheaper than summer.",
      ],
    },
    {
      id: "summer-premium",
      heading: "How much more do summer flights to Lisbon cost?",
      paragraphs: [
        "June was the most expensive month on all 8 routes, 57–119% above the cheapest month. The biggest jump was Miami: $1,296 in June vs $591 in January (a 119% increase).",
        "If your dates are flexible, flying in January or February instead of June could save you $400–$700 per person.",
      ],
    },
    {
      id: "nonstops",
      heading: "Nonstop flights to Lisbon",
      paragraphs: [
        "TAP Portugal has the most extensive US–Lisbon nonstop network, serving 9 US cities: Newark, New York JFK, Boston, Washington, Miami, Chicago, Los Angeles, San Francisco and Houston. United, Delta and American also operate seasonal nonstops from their hubs.",
        "Flight times: about 7h 03m from Washington, 8h 10m from Miami, up to 11 hours from the West Coast.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Lisbon?",
      paragraphs: [
        "New York had the lowest 12-month average median fare ($792), followed by Miami ($852) and Chicago ($858). Washington was the most expensive ($1,035).",
        "New York's advantage comes from competition: multiple airlines operate nonstops, keeping prices in check.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Lisbon",
      paragraphs: [
        "Book in January or February for the cheapest fares—this is true from every US city.",
        "Consider September–October for good weather AND lower prices than summer.",
        "TAP Portugal often has competitive fares, especially if you're flexible on dates.",
        "If flying from the West Coast, compare one-stop options through Iceland (Icelandair) or Dublin (Aer Lingus).",
      ],
    },
  ],
  faqs: [
    {
      q: "How much more do summer flights to Lisbon cost?",
      a: "June was the most expensive month on all 8 routes, 57–119% above the cheapest month: for example $1,296 vs $591 from Miami (12-month fare data, 12-month fare data analysis).",
    },
    {
      q: "Which US city has the cheapest flights to Lisbon?",
      a: "New York had the lowest 12-month average median fare ($792), followed by Miami ($852) and Chicago ($858). Washington was the most expensive ($1,035).",
    },
    {
      q: "Do I need a visa to visit Portugal?",
      a: "US citizens do not need a visa for tourist visits up to 90 days within a 180-day period (Schengen Area rules). Starting in 2025, you may need ETIAS authorization—check before booking.",
    },
    {
      q: "What airlines fly nonstop to Lisbon from the US?",
      a: "TAP Portugal serves 9 US cities year-round. United, Delta, American and JetBlue operate seasonal nonstops from some hubs. Icelandair connects through Reykjavik with competitive fares.",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/lisbon", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Paris", href: "/guides/cheapest-time-to-fly-to-paris-from-usa" },
    { label: "Cheapest time to fly to London", href: "/guides/cheapest-time-to-fly-to-london-from-usa" },
    { label: "Lisbon destination page", href: "/destinations/lisbon" },
    { label: "All travel guides", href: "/guides" },
  ],
};
