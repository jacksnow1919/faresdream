/**
 * /guides/cheapest-time-to-fly-to-rome-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.rome, the same rows that
 * power /destinations/rome. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["rome"]!;
const checked = data.checked; // 2026-11-27

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Rome (FCO)`,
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

export const romeGuide: Guide = {
  slug: "cheapest-time-to-fly-to-rome-from-usa",
  searchTo: "ROM",
  region: "International",
  photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "The Colosseum in Rome, Italy",
  title: "Cheapest Time to Fly to Rome from the USA",
  metaTitle: "Cheapest Time to Fly to Rome from the USA (2027) | FaresDream",
  description:
    "January–February is the cheapest time to fly from the USA to Rome on all 8 routes we track; June was priciest from 6 cities, costing 85–168% more. Month-by-month median fares, best US city and nonstops.",
  published: "2026-12-10",
  updated: "2026-12-10",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Rome page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Rome. On all 8 US–Rome routes we track, the cheapest month was January or February. June was the most expensive month from 6 of the 8 cities (85–168% more than the cheapest month), December from New York, and September from Chicago. New York in February had the lowest median: $539 round trip.",
  keyFacts: [
    "Cheapest month: January on 3 routes (Chicago, Miami, Dallas), February on 5 (New York, Boston, Los Angeles, Atlanta, Philadelphia).",
    "Most expensive: June from Boston, Los Angeles, Miami, Atlanta, Dallas and Philadelphia ($1,130 to $1,813 median round trip); December from New York ($1,007); September from Chicago ($1,021).",
    "June cost 85% (Los Angeles) to 168% (Dallas) more than the same route's cheapest month on those 6 routes.",
    "Lowest monthly median: $539, New York in February.",
    "New York is cheapest: 12-month average of $737, then Boston ($775) and Miami ($825) vs $1,130–$1,160 from Dallas, Atlanta and Philadelphia.",
    "June was among the 3 most expensive months on all 8 routes.",
  ],
  table: {
    caption: "US–Rome round-trip economy fares: 8 US cities to Rome",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Rome, month by month?",
      paragraphs: [
        "US–Rome fares follow a clear seasonal pattern. Winter is cheap, and summer—when Americans vacation and Rome's weather is best—is expensive. The Easter period can also push spring fares up.",
      ],
      bullets: [
        "January–February: the cheapest window. January was the cheapest month from Chicago, Miami and Dallas; February from New York, Boston, Los Angeles, Atlanta and Philadelphia.",
        "March–April: fares start to rise, especially around Easter. March medians ranged from $643 (Boston) to $949 (Atlanta).",
        "May: the climb continues toward the summer peak.",
        "June–July: the summer peak. June was the most expensive month from 6 of the 8 cities, with Dallas hitting $1,813 and Atlanta $1,563.",
        "August: still expensive but starting to drop. August medians ranged from $723 (New York) to $1,052 (Atlanta).",
        "September–October: autumn offers better value. September was actually the priciest from Chicago ($1,021), but most other routes were well below their summer peaks.",
        "November–December: mixed. November is often reasonable, but December is the most expensive month from New York ($1,007) due to holiday travel.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Rome?",
      paragraphs: [
        "New York. With a 12-month average of $737 and a low of $539 in February, New York offers the best value. Boston ($775) and Miami ($825) are close behind. Chicago ($836) and Los Angeles ($841) are mid-range.",
        "The most expensive gateways are Dallas ($1,130), Atlanta ($1,140) and Philadelphia ($1,160). From these cities, you may save by positioning to New York or Boston for your transatlantic flight.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Monday was the cheapest day to leave on 5 of the 8 routes (New York, Boston, Miami, Atlanta, Dallas). It was Sunday from Chicago, Tuesday from Los Angeles and Philadelphia. The month matters far more than the day: Dallas in June cost $1,813, against $676 in January—a $1,137 difference no weekday shift can match.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "In the fare data we used, nonstop flights ran from New York (ITA Airways, Delta and United, about 8h 22m), Boston (ITA Airways and Delta), Chicago (United, plus seasonal flights), Los Angeles (ITA Airways, about 12h), Miami (ITA Airways, about 9h 54m), Atlanta (Delta), Dallas (American) and Philadelphia (American). Airline schedules change, so check the airline's own timetable for your dates.",
        "The cheapest fares were often one-stop trips on airlines such as TAP Air Portugal, Iberia, Icelandair, British Airways, Scandinavian Airlines and Air Canada. Compare the total journey time as well as the price.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat January–February as the best bet, not a guarantee. The dates most likely to push 2027 fares up are June–July (summer holidays), Easter week, and the Christmas–New Year period.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Rome",
      paragraphs: [],
      bullets: [
        "Fly in January or February; avoid June and the Christmas holidays if you can.",
        "If you can choose your departure city, New York and Boston were cheapest in our data.",
        "Compare nonstop fares with one-stop options via Lisbon, Madrid, Reykjavik or London.",
        "Check the baggage allowance before comparing prices: it varies between airlines.",
        "For shoulder season value, consider late October or early November—past the summer crowds but before the December spike.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 8 routes (New York, Boston, Chicago, Los Angeles, Miami, Atlanta, Dallas and Philadelphia to Rome) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median.`,
        "The same figures power our Rome page, so the numbers match across the site. Not covered yet: San Francisco, Seattle, Washington DC and other US cities; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Rome from the USA?",
      a: "January or February. On the 8 routes we track, the cheapest month was January (Chicago, Miami, Dallas) or February (New York, Boston, Los Angeles, Atlanta, Philadelphia). The lowest monthly median was $539 round trip, New York to Rome in February.",
    },
    {
      q: "What is the most expensive time to fly to Rome?",
      a: "June from most cities, with median round trips from $1,130 (Boston) to $1,813 (Dallas). From New York, December was the most expensive month ($1,007), and from Chicago it was September ($1,021).",
    },
    {
      q: "Which US city has the cheapest flights to Rome?",
      a: "New York, with a 12-month average of $737 and a February low of $539. Boston ($775) and Miami ($825) were next. Philadelphia, Atlanta and Dallas were the most expensive gateways at $1,130–$1,160.",
    },
    {
      q: "Are there nonstop flights from the US to Rome?",
      a: "Yes. In our data, ITA Airways, Delta and United flew nonstop from New York (about 8h 22m). ITA Airways also flew nonstop from Miami (about 9h 54m) and Los Angeles (about 12h). Delta, American and United served other routes including Boston, Chicago, Atlanta, Dallas and Philadelphia.",
    },
    {
      q: "How much more does summer cost for flights to Rome?",
      a: "June was 85–168% above the cheapest month on the 6 routes where it was priciest. For example, Dallas went from $676 in January to $1,813 in June—a $1,137 increase.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 8 US cities to Rome (same data as our Rome page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Rome", href: "/destinations/rome" },
    { label: "Cheapest time to fly to Paris from the USA", href: "/guides/cheapest-time-to-fly-to-paris-from-usa" },
    { label: "Cheapest time to fly to Dubai from the USA", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
