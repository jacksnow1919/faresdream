/**
 * /guides/cheapest-time-to-fly-to-ethiopia-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["addis-ababa"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["addis-ababa"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Addis Ababa (ADD)`,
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

export const ethiopiaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-ethiopia-from-usa",
  searchTo: "ADD",
  region: "International",
  photo: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Rock-hewn churches of Lalibela, Ethiopia, carved from red volcanic rock",
  title: "Cheapest Time to Fly to Ethiopia from the USA",
  metaTitle: "Cheapest Time to Fly to Ethiopia (Lalibela, Addis Ababa) | FaresDream",
  description:
    "March–May and September–November are often the cheapest months to fly from the US to Ethiopia. Ethiopian Airlines has nonstops from multiple US cities. Fares from 6 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "March through May and September through November are often the cheapest months to fly from the USA to Ethiopia. Ethiopian Airlines has nonstops from Washington, Chicago, Los Angeles, and New York. December and Ethiopian holidays (especially Timkat in January) tend to be most expensive.",
  keyFacts: [
    "Cheapest months: March–May and September–November (shoulder seasons).",
    "Most expensive: December (US holidays) and January (Timkat festival).",
    "Ethiopian Airlines has nonstops from Washington (IAD), Chicago (ORD), Los Angeles (LAX), New York (JFK and EWR).",
    "Flight time: About 13–14 hours nonstop from the East Coast, 16–17 hours from the West Coast.",
    "E-visa required for US citizens; apply online at evisa.gov.et before travel.",
  ],
  table: {
    caption: "US–Ethiopia round-trip economy fares: 6 US cities to Addis Ababa",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Ethiopia, month by month?",
      paragraphs: [
        "Ethiopia has a main rainy season (June–September), a dry season (October–May), and a short rainy period (March–April in some regions). The cheapest flights often come during shoulder seasons.",
      ],
      bullets: [
        "March–May: Spring shoulder season. Good weather in most regions; lower fares than peak months.",
        "June–August: Main rainy season. Fares can be lower, but travel to some regions is difficult. The Omo Valley and Danakil are still accessible.",
        "September: Rains end, Meskel festival. A good time to visit with moderate fares.",
        "October–November: Dry season begins, excellent weather. Fares are moderate before the holiday rush.",
        "December–January: Peak season. US holidays and Timkat (Ethiopian Epiphany, usually Jan 19) drive up fares. Book early.",
        "February: Post-holiday dip. Good weather, slightly lower fares than December.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Ethiopia?",
      paragraphs: [
        "Washington, DC (Dulles) tends to have the best fares—it's Ethiopian Airlines' main US hub with daily nonstops. Chicago and New York also have nonstops and competitive pricing.",
        "Los Angeles has nonstops but fares are typically higher. If you live in the South or Midwest, connecting through Washington or Chicago often saves money.",
      ],
    },
    {
      id: "destinations",
      heading: "Where should I go in Ethiopia?",
      paragraphs: [
        "The Historic Route (Addis Ababa → Bahir Dar → Gondar → Lalibela → Axum) covers UNESCO sites and ancient churches. Lalibela's rock-hewn churches are the main draw. The Danakil Depression has otherworldly landscapes but requires a guided tour. The Omo Valley has diverse tribes but is remote.",
        "Ethiopian Airlines has domestic flights connecting these regions. Book the Historic Route as a circuit.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Ethiopia",
      paragraphs: [],
      bullets: [
        "Fly March–May or September–November for the best fares and weather.",
        "Avoid December–January unless attending Timkat; fares spike.",
        "Ethiopian Airlines from Washington (IAD) often has the lowest fares.",
        "Apply for your e-visa at evisa.gov.et at least 72 hours before travel.",
        "Consider a stopover in Addis if continuing to other African destinations—Ethiopian connects to 60+ African cities.",
        "Yellow fever vaccination may be required if arriving from certain countries.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Addis Ababa from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Ethiopia from the USA?",
      a: "March–May and September–November are typically cheapest. These shoulder seasons have good weather and lower fares than the December–January peak.",
    },
    {
      q: "When is the best time to visit Ethiopia?",
      a: "October–February has the best weather—dry and mild. January has Timkat (Epiphany) celebrations but also higher prices. The rainy season (June–September) makes some roads impassable.",
    },
    {
      q: "Do Americans need a visa for Ethiopia?",
      a: "Yes. Apply for an e-visa at evisa.gov.et before travel. Tourist visas cost $82 for 30 days or $102 for 90 days. Processing takes about 3 days.",
    },
    {
      q: "Are there nonstop flights from the US to Ethiopia?",
      a: "Yes. Ethiopian Airlines has nonstops from Washington (IAD), Chicago (ORD), Los Angeles (LAX), and New York (JFK and EWR).",
    },
    {
      q: "How long is the flight to Ethiopia?",
      a: "About 13–14 hours nonstop from Washington or New York, 16–17 hours from Los Angeles. One-stop flights add 4–8 hours depending on the connection.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Addis Ababa",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Kenya", href: "/guides/cheapest-time-to-fly-to-kenya-from-usa" },
    { label: "Cheapest time to fly to Cairo", href: "/guides/cheapest-time-to-fly-to-cairo-from-usa" },
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
  ],
};
