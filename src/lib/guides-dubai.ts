/**
 * /guides/cheapest-time-to-fly-to-dubai-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.dubai, the same rows that
 * power /destinations/dubai. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["dubai"]!;
const checked = data.checked; // 2026-11-26

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Dubai (DXB)`,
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

export const dubaiGuide: Guide = {
  slug: "cheapest-time-to-fly-to-dubai-from-usa",
  searchTo: "DXB",
  region: "International",
  photo: "https://images.unsplash.com/photo-1635857161777-2383f2e4a82d?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Dubai skyline, United Arab Emirates",
  title: "Cheapest Time to Fly to Dubai from the USA",
  metaTitle: "Cheapest Time to Fly to Dubai from the USA (2027) | FaresDream",
  description:
    "January–February and September–October were the cheapest months on all 7 US–Dubai routes we track; December was priciest from 5 cities. Month-by-month median fares, best US city and nonstops.",
  published: "2026-12-10",
  updated: "2026-12-10",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Dubai page. We update the guide when the data is refreshed.",
  answer:
    "January to February, or September to October, is the cheapest time to fly from the USA to Dubai. On all 7 US–Dubai routes we track, the cheapest month fell in one of those windows. December was the most expensive month from 5 of the 7 cities, and June from San Francisco and Los Angeles. Atlanta in September had the lowest median: $676 round trip.",
  keyFacts: [
    "Cheapest month: January on 3 routes (Chicago, San Francisco, Los Angeles), September on 2 (Washington, Atlanta), October on 1 (New York), February on 1 (Dallas).",
    "Most expensive: December from New York, Washington, Atlanta, Chicago and Dallas ($1,136 to $1,327 median round trip); June from San Francisco ($1,159) and Los Angeles ($1,272).",
    "December cost $406 (Chicago) to $603 (Washington) more than the same route's cheapest month on those 5 routes.",
    "Lowest monthly median: $676, Atlanta in September.",
    "The East Coast is cheapest: typical medians of $814 (Washington), $821 (Atlanta) and $852 (New York) vs about $1,000 from Los Angeles and San Francisco.",
    "June was among the 3 most expensive months on all 7 routes.",
  ],
  table: {
    caption: "US–Dubai round-trip economy fares: 7 US cities to Dubai",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Dubai, month by month?",
      paragraphs: [
        "US–Dubai fares have two cheap windows and two peaks. The peaks are the Christmas–New Year holidays and the US summer, when schools are out. Dubai's own summer is very hot, but in our data that did not make summer flights cheap from the US.",
      ],
      bullets: [
        "January–February: the main cheap window. January was the cheapest month from Chicago, San Francisco and Los Angeles, February from Dallas.",
        "March–April: still good value. March was within 8% of the cheapest month on 6 of the 7 routes, all except Chicago (based on 12-month fare data).",
        "May: fares start to climb.",
        "June–July: the summer peak. June was among the 3 most expensive months on every route, and the most expensive from San Francisco and Los Angeles.",
        "September–October: the second cheap window. September was the cheapest month from Washington and Atlanta, October from New York.",
        "November–December: December was the most expensive month from New York, Washington, Atlanta, Chicago and Dallas.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Dubai?",
      paragraphs: [
        "The East Coast. Taking the middle of each route's 12 monthly medians, Washington was lowest at $814, followed by Atlanta ($821) and New York ($852). Chicago ($876) and Dallas ($905) were in between, and Los Angeles ($1,002) and San Francisco ($1,009) cost the most.",
        "The West Coast routes also varied the least through the year: San Francisco's most expensive month was 31% above its cheapest, against 83% from Washington (based on 12-month fare data).",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday was the cheapest day to leave on 3 of the 7 routes (Chicago, Dallas, Los Angeles). It was Sunday from New York, Wednesday from Washington, Thursday from Atlanta and Saturday from San Francisco. The month matters more than the day: on the 5 routes where December was the peak, it cost $406 to $603 more than the cheapest month.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "In the fare data we used, Emirates flew nonstop to Dubai from New York, Washington (about 12h 45m), Chicago, Dallas (about 14h 45m), San Francisco and Los Angeles. Atlanta had no nonstop. Airline schedules change, so check the airline's own timetable for your dates.",
        "The cheapest fares were often one-stop trips on airlines such as Royal Jordanian, Turkish Airlines, Qatar Airways, Air India, Saudia, Gulf Air, Air France and KLM. Compare the total journey time as well as the price.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat January–February and September–October as the best bet, not a guarantee. The dates most likely to push 2027 fares up are the Christmas–New Year weeks and the US summer school holidays.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Dubai",
      paragraphs: [],
      bullets: [
        "Fly in January–February or September–October; avoid December and June if you can.",
        "If you can choose your departure city, the East Coast was cheapest in our data.",
        "Compare the Emirates nonstop with one-stop fares via Amman, Istanbul, Doha or Europe.",
        "Check the baggage allowance before comparing prices: it varies between airlines.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 7 routes (New York, Washington, Atlanta, Chicago, Dallas, San Francisco and Los Angeles to Dubai) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our Dubai page, so the numbers match across the site. Not covered yet: Houston, Boston, Seattle, Miami and other US cities; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Dubai from the USA?",
      a: "January or September. On the 7 routes we track, the cheapest month was January (Chicago, San Francisco, Los Angeles), September (Washington, Atlanta), October (New York) or February (Dallas). The lowest monthly median was $676 round trip, Atlanta to Dubai in September.",
    },
    {
      q: "What is the most expensive time to fly to Dubai?",
      a: "December from New York, Washington, Atlanta, Chicago and Dallas, with median round trips from $1,136 to $1,327. From San Francisco and Los Angeles, June was the most expensive month.",
    },
    {
      q: "Which US city has the cheapest flights to Dubai?",
      a: "Washington, with a typical median of $814, then Atlanta ($821) and New York ($852). Los Angeles and San Francisco were about $1,000.",
    },
    {
      q: "Are there nonstop flights from the US to Dubai?",
      a: "Yes. In our data, Emirates flew nonstop from New York, Washington, Chicago, Dallas, San Francisco and Los Angeles. Atlanta had no nonstop.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 7 US cities to Dubai (same data as our Dubai page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Dubai", href: "/destinations/dubai" },
    { label: "Cheapest time to fly to India from the USA", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
