/**
 * /guides/cheapest-time-to-fly-to-london-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.london, the same rows that
 * power /destinations/london. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["london"]!;
const checked = data.checked; // 2026-11-26

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – London (LHR)`,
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

export const londonGuide: Guide = {
  slug: "cheapest-time-to-fly-to-london-from-usa",
  searchTo: "LON",
  region: "International",
  photo: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "London skyline with Big Ben and the Houses of Parliament, United Kingdom",
  title: "Cheapest Time to Fly to London from the USA",
  metaTitle: "Cheapest Time to Fly to London from the USA (2027) | FaresDream",
  description:
    "January–February was the cheapest month on all 8 US–London routes we track; June was priciest from every city. Month-by-month median fares, best US city and nonstops.",
  published: "2026-12-10",
  updated: "2026-12-10",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our London page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to London. On all 8 US–London routes we track, the cheapest month fell in that window. June was the most expensive month on every route, costing 73–127% more than the cheapest month. New York in February had the lowest median: $524 round trip.",
  keyFacts: [
    "Cheapest month: January on 2 routes (Boston, Chicago), February on 6 routes (New York, Washington, Atlanta, Miami, Dallas, Los Angeles).",
    "Most expensive: June on all 8 routes ($914 from New York to $1,590 from Dallas, median round trip).",
    "June cost 73% more than February from New York ($914 vs $524) and 127% more than January from Chicago ($1,444 vs $636).",
    "Lowest monthly median: $524, New York in February ($527 from Boston in January).",
    "The Northeast is cheapest: typical medians of $747 (New York) and $777 (Boston) vs $1,069–$1,178 from Atlanta and Dallas.",
    "All 8 US cities have nonstop flights to London (New York about 7h 07m, Dallas about 9h 03m).",
  ],
  table: {
    caption: "US–London round-trip economy fares: 8 US cities to London",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to London, month by month?",
      paragraphs: [
        "US–London fares follow a clear pattern: winter is cheap, summer is expensive. The peak runs from late May through August, when American schools are out and UK weather is at its best. Christmas adds a smaller bump in December, but it is still cheaper than the summer peak.",
      ],
      bullets: [
        "January–February: the cheapest window. January was the cheapest month from Boston and Chicago; February from New York, Washington, Atlanta, Miami, Dallas and Los Angeles.",
        "March–April: fares start rising, but still below the summer peak. March was 12–17% above the cheapest month on most routes (based on 12-month fare data).",
        "May: summer pricing begins. Fares were 32–48% above the cheapest month on 7 of the 8 routes.",
        "June–July: the summer peak. June was the most expensive month on every route, 73–127% above the cheapest month.",
        "August–September: fares drop as schools return. September was 25–47% above the cheapest month—better than summer but not a bargain.",
        "October–November: a moderate shoulder season, still 20–45% above winter lows.",
        "December: the Christmas bump. December was 37–85% above the cheapest month but still cheaper than June on every route.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to London?",
      paragraphs: [
        "The Northeast. Taking the middle of each route's 12 monthly medians, New York was lowest at $747, followed by Boston ($777). Washington ($932) and Chicago ($910) were in the middle tier. Los Angeles ($996) and Miami ($1,037) cost more, while Atlanta ($1,069) and Dallas ($1,178) were the most expensive.",
        "New York and Boston also had the lowest single-month medians: $524 (New York in February) and $527 (Boston in January). The heavy competition on Northeast–London routes keeps prices down year-round.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Monday was the cheapest day to leave from New York and Boston. Wednesday was cheapest from Washington, Chicago, Atlanta and Dallas. Tuesday was cheapest from Miami and Los Angeles. The month matters more than the day: June cost $390 (New York) to $808 (Chicago) more than the cheapest month on the same route.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "All 8 US cities in our data have nonstop flights to London. New York has the most options (British Airways, United, American, Virgin Atlantic, Delta and others, about 7h 07m). Boston, Washington, Atlanta, Miami and Los Angeles each have multiple daily nonstops. Chicago and Dallas have nonstops on American Airlines and British Airways (about 8–9 hours).",
        "The cheapest fares were often one-stop trips on airlines such as Icelandair, Scandinavian Airlines, TAP Air Portugal, Iberia and Lufthansa. A layover in Reykjavik, Lisbon or a European hub can save $100–$200 if you have time. Compare the total journey time as well as the price.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat January–February as the best bet, not a guarantee. The dates most likely to push 2027 fares up are the US summer school holidays (mid-June to late August) and the Christmas–New Year weeks.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to London",
      paragraphs: [],
      bullets: [
        "Fly in January or February; avoid June and July if you can.",
        "If you can choose your departure city, New York and Boston were cheapest in our data.",
        "Compare nonstops with one-stop fares via Reykjavik (Icelandair), Lisbon (TAP) or Scandinavian hubs.",
        "Consider all London airports: Heathrow (LHR) has the most flights, but Gatwick (LGW) often has lower fares on budget-friendly carriers.",
        "Check the baggage allowance before comparing prices: basic economy fares may not include a checked bag.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 8 routes (New York, Boston, Washington, Chicago, Atlanta, Miami, Dallas and Los Angeles to London) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our London page, so the numbers match across the site. Not covered yet: Houston, Seattle, San Francisco, Phoenix and other US cities; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to London from the USA?",
      a: "January or February. On all 8 routes we track, the cheapest month was January (Boston, Chicago) or February (New York, Washington, Atlanta, Miami, Dallas, Los Angeles). The lowest monthly median was $524 round trip, New York to London in February.",
    },
    {
      q: "What is the most expensive time to fly to London?",
      a: "June. It was the most expensive month on all 8 routes, with median round trips from $914 (New York) to $1,590 (Dallas). June cost 73–127% more than the cheapest month on the same route.",
    },
    {
      q: "Which US city has the cheapest flights to London?",
      a: "New York, with a typical median of $747, then Boston ($777). The lowest single-month medians were $524 from New York in February and $527 from Boston in January. Dallas ($1,178) and Atlanta ($1,069) were the most expensive.",
    },
    {
      q: "Are there nonstop flights from the US to London?",
      a: "Yes, from all 8 cities in our data. New York has the most options (about 7h 07m flight time), and even Dallas and Atlanta have daily nonstops. British Airways, American Airlines, United, Virgin Atlantic and Delta all fly the route.",
    },
    {
      q: "Is it cheaper to fly to London in winter or summer?",
      a: "Winter, by a wide margin. June–July averaged 65% more than January–February from New York ($873 vs $530) and 94% more from Chicago ($1,289 vs $665). If you can handle London's cooler weather, winter is the clear choice for savings.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 8 US cities to London (same data as our London page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to London", href: "/destinations/london" },
    { label: "Cheapest time to fly to Paris from the USA", href: "/guides/cheapest-time-to-fly-to-paris-from-usa" },
    { label: "Cheapest time to fly to Dubai from the USA", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
