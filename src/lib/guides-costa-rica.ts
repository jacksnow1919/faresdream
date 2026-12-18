/**
 * /guides/cheapest-time-to-fly-to-costa-rica-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["san-jose-costa-rica"], the same rows that
 * power /destinations/san-jose-costa-rica.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["san-jose-costa-rica"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – San José (SJO)`,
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

export const costaRicaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-costa-rica-from-usa",
  searchTo: "SJO",
  region: "International",
  photo: "https://images.unsplash.com/photo-1518259102261-b40117eabbc9?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Lush rainforest and volcanic landscape in Costa Rica",
  title: "Cheapest Time to Fly to Costa Rica from the USA",
  metaTitle: "Cheapest Time to Fly to Costa Rica (2027) | FaresDream",
  description:
    "September–October is cheapest for US–Costa Rica flights on most routes. Median fares from 8 US cities, nonstop info, and best days to fly.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data, and the same figures appear on our Costa Rica destination page.",
  answer:
    "September and October are the cheapest months to fly from the USA to Costa Rica on most routes. These fall in Costa Rica's green season (rainy season), when tourist demand is lower. December and the winter holidays are the most expensive time, with fares 40–80% higher than the cheapest months.",
  keyFacts: [
    "Cheapest months: September–October on most routes (green season, fewer tourists).",
    "Most expensive: December and March (dry season, school breaks).",
    "Nonstop flights from at least 12 US cities including Miami, Houston, Atlanta, Dallas, Los Angeles, New York.",
    "Flight time: About 3 hours from Miami, 4–5.5 hours from most other US hubs.",
    "No visa needed for US citizens for stays up to 90 days.",
  ],
  table: {
    caption: "US–Costa Rica round-trip economy fares: 8 US cities to San José",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Costa Rica, month by month?",
      paragraphs: [
        "Costa Rica has two seasons: dry (December–April) and green/rainy (May–November). The cheapest flights tend to be during the green season, especially September and October, when fewer tourists visit.",
      ],
      bullets: [
        "September–October: The cheapest window on most routes. These months see the most rain, but mornings are often clear, and national parks are less crowded.",
        "May–August: Moderate fares. The green season begins, but US summer travel keeps some demand.",
        "November: Transition month. Fares start rising as the dry season approaches.",
        "December–March: Peak season and peak prices. Dry weather, school breaks, and holiday travel push fares up 40–80%.",
        "April: Shoulder season. Still dry but after spring break, so fares drop from March highs.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Costa Rica?",
      paragraphs: [
        "Miami and Houston tend to have the lowest fares due to frequent nonstop service. Dallas and Los Angeles are typically more expensive. If you live on the East Coast, connecting through Miami or Houston can save money.",
      ],
    },
    {
      id: "nonstops",
      heading: "Which US cities have nonstop flights to Costa Rica?",
      paragraphs: [
        "Many US cities have nonstops to San José (SJO) or Liberia (LIR). Miami has the most options (American, United, Spirit). Houston has frequent United flights. Atlanta is served by Delta. Dallas, Los Angeles, New York (JFK and Newark), Fort Lauderdale, and Charlotte also have nonstop service.",
        "Liberia (LIR) in Guanacaste is closer to popular beach areas like Tamarindo and Papagayo; it has nonstops from several US cities too.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Costa Rica",
      paragraphs: [],
      bullets: [
        "Fly September–October for the lowest fares; expect afternoon rain but clear mornings.",
        "Avoid December and March unless you must—fares are highest.",
        "Compare San José (SJO) and Liberia (LIR); Liberia is better for beaches, San José for the Central Valley.",
        "Houston, Miami and Fort Lauderdale often have the best fares; consider a connection there.",
        "Spirit and Frontier fly to Costa Rica—add bag fees before comparing.",
        "Travelling as a group? Call an agent; bulk bookings sometimes get better rates.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to San José from 8 US cities on ${checkedLong} and built this table from the monthly medians. Averages and comparisons are our own arithmetic. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Costa Rica?",
      a: "September and October are cheapest on most US routes. These are in Costa Rica's green season, when tourist demand is lower. Expect afternoon rain but clear mornings.",
    },
    {
      q: "When is Costa Rica's dry season?",
      a: "December through April. This is peak tourist season, with the highest flight and hotel prices. The weather is sunny and warm throughout the country.",
    },
    {
      q: "Which is better: San José or Liberia airport?",
      a: "It depends where you're going. Liberia (LIR) is closer to Guanacaste beaches like Tamarindo and Papagayo. San José (SJO) is better for the Central Valley, Arenal Volcano, and the Caribbean coast.",
    },
    {
      q: "Do Americans need a visa for Costa Rica?",
      a: "No. US citizens can stay up to 90 days with a valid passport. You may need to show proof of onward travel.",
    },
    {
      q: "How long is the flight to Costa Rica?",
      a: "About 3 hours from Miami, 4 hours from Houston or Atlanta, and 5–6 hours from Los Angeles or New York.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to San José, Costa Rica",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Cancun", href: "/guides/cheapest-time-to-fly-to-cancun" },
    { label: "Cheapest time to fly to Mexico City", href: "/guides/cheapest-time-to-fly-to-mexico-city-from-usa" },
    { label: "Cheapest time to fly to Punta Cana", href: "/guides/cheapest-time-to-fly-to-punta-cana-from-usa" },
    { label: "Cheapest time to fly to Guatemala", href: "/guides/cheapest-time-to-fly-to-guatemala-from-usa" },
  ],
};
