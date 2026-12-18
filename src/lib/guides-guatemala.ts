/**
 * /guides/cheapest-time-to-fly-to-guatemala-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["guatemala-city"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["guatemala-city"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Guatemala City (GUA)`,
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

export const guatemalaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-guatemala-from-usa",
  searchTo: "GUA",
  region: "International",
  photo: "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Colorful colonial buildings in Antigua, Guatemala with Agua Volcano in the background",
  title: "Cheapest Time to Fly to Guatemala from the USA",
  metaTitle: "Cheapest Time to Fly to Guatemala (Antigua, Tikal) from the USA | FaresDream",
  description:
    "September–October is the cheapest time to fly from the US to Guatemala. Visit Antigua, Lake Atitlán, and Tikal. Median fares from 6 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "September and October are the cheapest months to fly from the USA to Guatemala. The rainy season keeps tourist numbers low, but mornings are usually clear. December through April (dry season) is most expensive.",
  keyFacts: [
    "Cheapest months: September–October (late rainy season, fewer tourists).",
    "Most expensive: December–April (dry season and holidays).",
    "Nonstop flights from Miami, Houston, Los Angeles, Dallas, Fort Lauderdale.",
    "Flight time: 2.5 hours from Miami, 3–4 hours from other US hubs.",
    "No visa needed for US citizens for stays up to 90 days.",
  ],
  table: {
    caption: "US–Guatemala round-trip economy fares: 6 US cities to Guatemala City",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Guatemala, month by month?",
      paragraphs: [
        "Guatemala has a dry season (November–April) and a rainy season (May–October). The cheapest flights are in the rainy season, especially September–October, when tourist numbers drop.",
      ],
      bullets: [
        "September–October: Cheapest fares. Rain usually falls in the afternoon, leaving mornings clear for sightseeing. Hurricane season, but Guatemala is rarely affected directly.",
        "May–August: Rainy season, moderate fares. August can spike due to US summer travel.",
        "November: Transition month. Dry season begins, fares start rising.",
        "December–January: Holiday peak. Highest fares, especially Christmas and New Year.",
        "February–April: Dry season continues. Semana Santa (Easter week) is a major local holiday with high demand.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Guatemala?",
      paragraphs: [
        "Miami and Houston have the most nonstop options and often the lowest fares. Fort Lauderdale (Spirit) can also be cheap if you don't need bags.",
        "Los Angeles has nonstops but tends to be more expensive. If you're on the East Coast, connecting through Miami or Houston often saves money.",
      ],
    },
    {
      id: "destinations",
      heading: "Where should I go in Guatemala?",
      paragraphs: [
        "Most visitors fly into Guatemala City (GUA) but head elsewhere. Antigua, the colonial former capital, is 45 minutes from the airport and the most popular base. Lake Atitlán is 2–3 hours west. Tikal, the famous Maya ruins, requires a domestic flight to Flores (FRS) or a long drive.",
        "Consider flying into Flores directly if Tikal is your main destination—some US cities have connections.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Guatemala",
      paragraphs: [],
      bullets: [
        "Fly September–October for the lowest fares; rain is usually brief afternoon showers.",
        "Avoid December–January and Semana Santa (Easter week) unless you must.",
        "Compare Miami, Houston, and Fort Lauderdale departures—often cheapest.",
        "Spirit flies to Guatemala; add bag fees before comparing.",
        "If visiting Tikal, check flights to Flores (FRS) to save driving time.",
        "No visa needed for US citizens; just a valid passport.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Guatemala City from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Guatemala from the USA?",
      a: "September and October are typically cheapest. These are in the rainy season, but rain usually falls in the afternoon, leaving mornings clear.",
    },
    {
      q: "When is the best time to visit Guatemala?",
      a: "November–April (dry season) has the best weather, but also the highest prices. February–April is ideal for weather; September–October is best for budget.",
    },
    {
      q: "Do Americans need a visa for Guatemala?",
      a: "No. US citizens can stay up to 90 days with a valid passport. The 90-day limit is shared with El Salvador, Honduras, and Nicaragua (CA-4 agreement).",
    },
    {
      q: "How long is the flight to Guatemala?",
      a: "About 2.5 hours from Miami, 3 hours from Houston, and 5 hours from Los Angeles.",
    },
    {
      q: "Should I fly into Guatemala City or Flores?",
      a: "Guatemala City (GUA) if visiting Antigua and Lake Atitlán. Flores (FRS) if Tikal is your main destination—it's much closer to the ruins.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Guatemala City",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Costa Rica", href: "/guides/cheapest-time-to-fly-to-costa-rica-from-usa" },
    { label: "Cheapest time to fly to Mexico City", href: "/guides/cheapest-time-to-fly-to-mexico-city-from-usa" },
    { label: "Cheapest time to fly to Cancun", href: "/guides/cheapest-time-to-fly-to-cancun" },
  ],
};
