/**
 * /guides/cheapest-time-to-fly-to-tokyo-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.tokyo, the same rows that
 * power /destinations/tokyo. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["tokyo"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Tokyo (NRT/HND)`,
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

export const tokyoGuide: Guide = {
  slug: "cheapest-time-to-fly-to-tokyo-from-usa",
  searchTo: "TYO",
  region: "International",
  photo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Tokyo skyline with Tokyo Tower, Japan",
  title: "Cheapest Time to Fly to Tokyo from the USA",
  metaTitle: "Cheapest Time to Fly to Tokyo from the USA (2027) | FaresDream",
  description:
    "January–February is the cheapest time to fly from the USA to Tokyo on 6 of 7 routes; Los Angeles is cheapest in September. December is most expensive from all cities. Month-by-month median fares, best US city and nonstops.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Tokyo page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Tokyo on most routes. On 6 of 7 US–Tokyo routes we track, the cheapest month was January or February; Los Angeles was cheapest in September. December was the most expensive month from all 7 cities. The West Coast is significantly cheaper: typical fares of $951–$1,045 from Los Angeles, Seattle and San Francisco vs $1,343–$1,591 from New York, Chicago, Atlanta and Dallas.",
  keyFacts: [
    "Cheapest month: January on 4 routes (New York, San Francisco, Dallas, Atlanta), February on 2 (Seattle, Chicago), September on 1 (Los Angeles).",
    "Most expensive: December on all 7 routes.",
    "December cost 60–90% more than the same route's cheapest month.",
    "The West Coast is cheapest: typical medians of $951 (Los Angeles), $1,027 (Seattle) and $1,045 (San Francisco) vs $1,343–$1,591 from the East Coast and Texas.",
    "March was 14–44% above the January–February average on every route—cherry-blossom season is expensive.",
  ],
  table: {
    caption: "US–Tokyo round-trip economy fares: 7 US cities to Tokyo",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Tokyo, month by month?",
      paragraphs: [
        "US–Tokyo fares follow a clear seasonal pattern: winter (outside the holidays) is cheap, while spring cherry-blossom season, early summer, and December holidays are expensive. The West Coast has a second cheap window in late summer.",
      ],
      bullets: [
        "January–February: the main cheap window. January was cheapest from New York, San Francisco, Dallas and Atlanta; February from Seattle and Chicago.",
        "March–April: fares rise sharply for cherry-blossom season. March medians were 14–44% above January–February on every route.",
        "May–June: expensive. June was among the top 3 priciest months on most routes.",
        "July–August: still elevated from most cities, but Los Angeles and San Francisco dip—August was nearly as cheap as winter from LA.",
        "September–October: a second cheap window from the West Coast. September was the cheapest month from Los Angeles. From other cities, fares stay above winter levels.",
        "November: moderate prices before the December surge.",
        "December: the most expensive month from every city—holiday travel pushes medians 60–90% above the cheapest month.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Tokyo?",
      paragraphs: [
        "The West Coast. Taking the middle of each route's 12 monthly medians, Los Angeles was lowest, followed by Seattle and San Francisco. The East Coast and Texas cost much more: New York, Chicago, Atlanta and Dallas all had typical fares $300–$640 higher.",
        "If you can position to Los Angeles, Seattle, or San Francisco, you could save significantly compared to flying from New York or Dallas.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday was the cheapest day to depart from Los Angeles, San Francisco and Chicago. It was Monday from New York and Atlanta, Sunday from Seattle, and Wednesday from Dallas. The month matters far more than the day: December cost 60–90% more than the cheapest month on these routes.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "All 7 US cities we track have nonstop flights to Tokyo. Los Angeles has the most options (ANA, United, and others, about 12 hours). San Francisco and New York each have about 7 nonstops a day. Seattle has about 4 a day. Chicago has about 6 a day. Dallas has American Airlines and Japan Airlines. Atlanta has Delta.",
        "Budget carriers like ZIPAIR (from Los Angeles and San Francisco) and AIR PREMIA offer some of the cheapest fares but check baggage and seat fees before comparing. One-stop options via Vancouver, Seoul, or Taipei can sometimes undercut nonstops.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, exchange rates, and new routes change every year, so treat January–February as the best bet for most cities, and September for Los Angeles. The dates most likely to push 2027 fares up are the December–January holidays, cherry-blossom season (late March through early April), and Golden Week in Japan (late April to early May).",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Tokyo",
      paragraphs: [],
      bullets: [
        "Fly in January–February; from Los Angeles or San Francisco, late August–September is also cheap.",
        "Avoid December, March (cherry blossoms), and June if you can.",
        "If you can choose your departure city, the West Coast was $300–$640 cheaper than the East Coast in our data.",
        "Compare budget carriers (ZIPAIR, AIR PREMIA) with legacy airlines—but add up baggage fees first.",
        "Check one-stop fares via Vancouver, Seoul, or Taipei; they sometimes beat nonstops.",
        "For families, groups, or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 7 routes (New York, Los Angeles, San Francisco, Seattle, Chicago, Dallas and Atlanta to Tokyo) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our Tokyo page, so the numbers match across the site. Not covered yet: Houston, Boston, Washington DC, Miami and other US cities; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Tokyo from the USA?",
      a: "January or February on most routes. On the 7 routes we track, the cheapest month was January (New York, San Francisco, Dallas, Atlanta), February (Seattle, Chicago), or September (Los Angeles only).",
    },
    {
      q: "What is the most expensive time to fly to Tokyo?",
      a: "December, on all 7 routes—60–90% above the cheapest month. March (cherry-blossom season) and June are also expensive.",
    },
    {
      q: "Which US city has the cheapest flights to Tokyo?",
      a: "Los Angeles, then Seattle and San Francisco. Flying from New York, Chicago, Atlanta or Dallas typically costs $300–$640 more.",
    },
    {
      q: "Are there nonstop flights from the US to Tokyo?",
      a: "Yes, from all 7 cities we track. Los Angeles has the most options (ANA, United, ZIPAIR and others). New York, San Francisco, Chicago, Seattle, Dallas and Atlanta all have nonstops on US or Japanese carriers.",
    },
    {
      q: "Is cherry-blossom season an expensive time to fly to Tokyo?",
      a: "Yes. March medians were 14–44% above the January–February average on every route we checked. If you want to see the blossoms, book early and expect to pay more.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 7 US cities to Tokyo (same data as our Tokyo page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Tokyo", href: "/destinations/tokyo" },
    { label: "Cheapest time to fly to Dubai from the USA", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to India from the USA", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
