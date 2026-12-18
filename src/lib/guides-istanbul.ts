/**
 * /guides/cheapest-time-to-fly-to-istanbul-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.istanbul, the same rows that
 * power /destinations/istanbul. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["istanbul"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Istanbul (IST)`,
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

export const istanbulGuide: Guide = {
  slug: "cheapest-time-to-fly-to-istanbul-from-usa",
  searchTo: "IST",
  region: "International",
  photo: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Istanbul skyline with the Blue Mosque at sunset, Turkey",
  title: "Cheapest Time to Fly to Istanbul from the USA",
  metaTitle: "Cheapest Time to Fly to Istanbul from the USA (2027) | FaresDream",
  description:
    "February is the cheapest month on 5 of 6 US–Istanbul routes; June is priciest on all 6 (72–99% above the low). Month-by-month median fares, Turkish Airlines nonstops and the best US departure city.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Istanbul page. We update the guide when the data is refreshed.",
  answer:
    "February is the cheapest time to fly from the USA to Istanbul. On 5 of the 6 US–Istanbul routes we track, February was cheapest, with median round-trip fares from $686 (New York) to $818 (San Francisco); Chicago was cheapest in March. June was the most expensive month on all 6 routes, at 72–99% above the cheapest month.",
  keyFacts: [
    "Cheapest month: February on 5 of 6 routes; March from Chicago.",
    "Most expensive: June on all 6 routes (72–99% above cheapest).",
    "Lowest monthly median: $686, New York in February.",
    "New York had the lowest typical fare; San Francisco the highest.",
    "May–July was consistently expensive: May started the summer surge on every route.",
  ],
  table: {
    caption: "US–Istanbul round-trip economy fares: 6 US cities to Istanbul",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Istanbul, month by month?",
      paragraphs: [
        "US–Istanbul fares have one clear cheap window and one steep peak. The peak is the summer travel season, when both US schools and European tourism are in full swing. Istanbul's shoulder seasons offer both lower fares and more pleasant weather.",
      ],
      bullets: [
        "January–February: the main cheap window. February was the cheapest month from 5 of the 6 routes.",
        "March–April: still good value. March was the cheapest month from Chicago, and April stayed within 15% of the cheapest month on most routes.",
        "May: fares surge. Every route saw fares jump 40–70% from the winter lows.",
        "June–July: the summer peak. June was the most expensive month on all 6 routes.",
        "August: fares start to ease but remain elevated.",
        "September–October: the autumn shoulder season. Fares drop back and Istanbul's weather is excellent.",
        "November–December: prices stay moderate except for the Christmas–New Year weeks.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Istanbul?",
      paragraphs: [
        "New York offers the lowest fares. The East Coast has a geography advantage: Istanbul is about 5,200 miles from New York versus 6,500 miles from Los Angeles. But competition matters too—New York has more carriers and connections, which keeps prices down.",
        "Los Angeles was surprisingly affordable despite the distance, likely because of strong competition from European and Middle Eastern carriers routing through their hubs.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday or Wednesday was the cheapest day to depart on most routes. The day of the week matters less than the month: flying in June instead of February costs $400–$700 more, while the difference between the cheapest and most expensive day is usually under $50 on the same route.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "Turkish Airlines is the dominant carrier for US–Istanbul nonstops, flying from about 14 US cities including New York (JFK), Newark, Boston, Washington Dulles, Chicago, Atlanta, Miami, Houston, Dallas, Denver, Los Angeles, San Francisco, and Seattle. Flight times range from about 10 hours (New York) to 13+ hours (Los Angeles).",
        "The cheapest fares in our data were often one-stop itineraries on European carriers like Lufthansa, British Airways, Air France, and KLM, connecting through Frankfurt, London, Paris, or Amsterdam. Compare total journey time as well as price: a one-stop via Frankfurt adds about 3–5 hours to the trip, but can save $100–$300 on some dates.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes, and demand change every year, so treat February as the best bet, not a guarantee. The dates most likely to push 2027 fares up are the summer peak (mid-May through mid-August, especially June and July), Christmas–New Year weeks, and spring break (late March).",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Istanbul",
      paragraphs: [],
      bullets: [
        "Fly in January–March or September–November; avoid June–July and Christmas week if you can.",
        "If you can choose your departure city, New York had the lowest fares in our data.",
        "Compare Turkish Airlines nonstops with one-stop fares via European hubs—Lufthansa via Frankfurt and British Airways via London often appeared among the cheapest.",
        "Check the baggage allowance before comparing prices: Turkish Airlines includes checked bags, but some European carriers charge extra.",
        "Tuesday and Wednesday departures were cheapest on most routes.",
        "For families, groups, or complex trips, call a travel agent: agents can sometimes access consolidator fares that aren't shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 6 routes (New York, Chicago, Los Angeles, Miami, Washington, and San Francisco to Istanbul) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median.`,
        "The same figures power our Istanbul destination page, so the numbers match across the site. Not covered yet: Atlanta, Denver, Seattle, Houston, and other US cities; business class; and how far ahead to book. We'll add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Istanbul from the USA?",
      a: "February is the cheapest month on 5 of the 6 US–Istanbul routes we track, with median round-trip fares from $686 (New York) to $818 (San Francisco). Chicago was cheapest in March.",
    },
    {
      q: "What is the most expensive time to fly to Istanbul?",
      a: "June is the most expensive month on all 6 routes. That's 72–99% more than the cheapest month on the same routes. July is nearly as expensive.",
    },
    {
      q: "Which US city has the cheapest flights to Istanbul?",
      a: "New York had the lowest typical fares. San Francisco was the most expensive.",
    },
    {
      q: "Are there nonstop flights from the US to Istanbul?",
      a: "Yes. Turkish Airlines flies nonstop to Istanbul from about 14 US airports, including New York JFK, Newark, Washington Dulles, Chicago, Los Angeles, San Francisco, Miami, Atlanta, Houston, Dallas, Denver, Boston, and Seattle. Flight time ranges from about 10 hours (New York) to 13+ hours (Los Angeles).",
    },
    {
      q: "Is autumn a good time to fly to Istanbul?",
      a: "September and October offer a good balance of moderate fares and excellent weather in Istanbul. It's past the summer peak but before the December holiday surge.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 6 US cities to Istanbul (same data as our Istanbul page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Istanbul", href: "/destinations/istanbul" },
    { label: "Cheapest time to fly to India from the USA", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "Cheapest time to fly to Dubai from the USA", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
