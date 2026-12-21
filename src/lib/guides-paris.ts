/**
 * /guides/cheapest-time-to-fly-to-paris-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.paris, the same rows that
 * power /destinations/paris. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["paris"]!;
const checked = data.checked; // 2026-11-26

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Paris (CDG)`,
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

export const parisGuide: Guide = {
  slug: "cheapest-time-to-fly-to-paris-from-usa",
  searchTo: "CDG",
  region: "International",
  photo: "https://images.unsplash.com/photo-1439393161192-32360eb753f1?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Paris, France",
  title: "Cheapest Time to Fly to Paris from the USA",
  metaTitle: "Cheapest Time to Fly to Paris from the USA (2027) | FaresDream",
  description:
    "January–February was the cheapest time on all 8 US–Paris routes we track; June was priciest on 6. Month-by-month median fares, best US city, nonstops and when to go.",
  published: "2026-12-10",
  updated: "2026-12-10",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Paris page. We update the guide when the data is refreshed.",
  answer:
    "January to February is the cheapest time to fly from the USA to Paris. On all 8 US–Paris routes we track, the cheapest month was January or February. June was the most expensive month on 6 routes, and December from Los Angeles and Miami. New York in January had the lowest median: $522 round trip.",
  keyFacts: [
    "Cheapest month: February on 6 routes (Boston, Atlanta, Chicago, Dallas, Los Angeles, Miami), January on 2 (New York, Washington).",
    "Most expensive: June on 6 routes ($902 to $1,466 median round trip); December from Los Angeles ($1,298) and Miami ($1,131).",
    "Each route's most expensive month was 72% to 109% above its cheapest.",
    "Lowest monthly median: $522, New York in January.",
    "New York is cheapest: typical median $748, then Boston ($851) and Miami ($864).",
    "April was only 2% (Los Angeles) to 28% (Boston) above each route's cheapest month: the best value in spring.",
  ],
  table: {
    caption: "US–Paris round-trip economy fares: 8 US cities to Paris",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Paris, month by month?",
      paragraphs: [
        "US–Paris fares follow the tourist season: lowest in winter, highest in early summer, with a smaller peak at Christmas.",
      ],
      bullets: [
        "January–February: the cheapest time on all 8 routes.",
        "March–April: spring value. April was 2% to 28% above each route's cheapest month, so it is a good compromise if you want milder weather.",
        "May–August: the summer peak. June was the most expensive month on 6 of the 8 routes and cost $380 (New York) to $723 (Washington) more than the same route's cheapest month.",
        "September–October: fares ease after summer but stay well above winter levels.",
        "November: on 7 of the 8 routes (all except Los Angeles), November was cheaper than every month from May to October.",
        "December: the Christmas peak, and the most expensive month from Los Angeles and Miami.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Paris?",
      paragraphs: [
        "New York. Taking the middle of each route's 12 monthly medians, New York was lowest at $748, followed by Boston ($851), Miami ($864) and Chicago ($899). Los Angeles ($1,026), Washington ($1,049), Dallas ($1,057) and Atlanta ($1,075) cost the most.",
        "If you live near New York, Boston or Miami, it can pay to start there. If you book a separate flight to reach that city, leave a long gap between flights: a missed connection on separate tickets is your risk, not the airline's.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Sunday was the cheapest day to leave on 3 of the 8 routes (New York, Washington, Dallas), and Tuesday on 2 (Atlanta, Los Angeles). It was Monday from Boston, Wednesday from Chicago and Thursday from Miami. The month matters far more than the day: on the routes where June was the peak, it cost $380 to $723 more than the cheapest month.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "In the fare data we used, all 8 cities had nonstop flights to Paris: Air France, United, Delta, American and JetBlue from New York; Air France, JetBlue and Delta from Boston (about 6h 58m); Air France and United from Washington; Delta and Air France from Atlanta; United, Air France and American from Chicago (about 8h 10m); American and Air France from Dallas; Air France, Air Tahiti Nui and Delta from Los Angeles; and Air France and French Bee from Miami. Airline schedules change, so check the airline's own timetable for your dates.",
        "The cheapest fares were often one-stop trips on airlines such as TAP Air Portugal, Icelandair, Iberia, Scandinavian Airlines, British Airways and Royal Air Maroc, or low-cost nonstops on French Bee. Compare the total journey time and what is included in the fare.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat January–February as the best bet, not a guarantee. The times most likely to push 2027 fares up are early summer and the Christmas–New Year weeks.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Paris",
      paragraphs: [],
      bullets: [
        "Fly in January–February; for better weather, April is the best value.",
        "Avoid June if you can: it was the most expensive month on most routes.",
        "Consider November for an autumn trip.",
        "Start from New York, Boston or Miami if you can get there cheaply.",
        "With low-cost airlines, check what the fare includes (bags, seats, meals) before comparing prices.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 8 routes (New York, Boston, Washington, Atlanta, Chicago, Dallas, Los Angeles and Miami to Paris) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our Paris page, so the numbers match across the site. Not covered yet: San Francisco, Seattle, Houston and other US cities; Paris Orly; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Paris from the USA?",
      a: "February or January. On all 8 routes we track, the cheapest month was February (6 routes) or January (New York and Washington). The lowest monthly median was $522 round trip, New York to Paris in January.",
    },
    {
      q: "What is the most expensive time to fly to Paris?",
      a: "June on 6 of the 8 routes, with median round trips from $902 (New York) to $1,466 (Dallas). From Los Angeles and Miami, December was the most expensive month.",
    },
    {
      q: "Which US city has the cheapest flights to Paris?",
      a: "New York, with a typical median of $748, then Boston ($851) and Miami ($864). Atlanta ($1,075) was the most expensive of the 8 cities.",
    },
    {
      q: "Is spring a good time to fly to Paris?",
      a: "April is good value: it was only 2% to 28% above each route's cheapest month. Fares climbed from May and peaked in June on most routes.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 8 US cities to Paris (same data as our Paris page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Paris", href: "/destinations/paris" },
    { label: "Cheapest time to fly to Dubai from the USA", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
