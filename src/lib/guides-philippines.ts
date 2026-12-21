/**
 * /guides/cheapest-time-to-fly-to-philippines-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.manila, the same rows that
 * power /destinations/manila, so the guide can never show different numbers from that page.
 * Every fare figure on this page is a median. Typical-route figures in the text are the median of
 * the 12 monthly medians, rounded to the dollar (12-month fare data analysis from the same rows).
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["manila"]!;
const checked = data.checked; // 2026-11-27

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Manila (MNL)`,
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

export const philippinesGuide: Guide = {
  slug: "cheapest-time-to-fly-to-philippines-from-usa",
  searchTo: "MNL",
  region: "International",
  photo: "https://images.pexels.com/photos/36626382/pexels-photo-36626382.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Sunset over Manila Bay, Philippines",
  title: "Cheapest Time to Fly to the Philippines from the USA",
  metaTitle: "Cheapest Time to Fly to the Philippines from the USA (2027) | FaresDream",
  description:
    "September and March–April were the cheapest months on all 7 US–Manila routes we track; December cost 69–86% more. Month-by-month median fares, best US city and nonstops.",
  published: "2026-12-08",
  updated: "2026-12-08",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Manila page. We update the guide when the data is refreshed.",
  answer:
    "September, or March to April, is the cheapest time to fly from the USA to the Philippines. On all 7 US–Manila routes we track, the cheapest month fell in one of those windows. December was the most expensive month on every route, 69% to 86% above its cheapest month, and June was second on every route. Los Angeles in September had the lowest median: $790 round trip.",
  keyFacts: [
    "Cheapest month: September on 3 routes (New York, Los Angeles, Chicago), April on 3 (San Francisco, Seattle, Las Vegas), March on 1 (Dallas).",
    "Most expensive: December on all 7 routes ($1,345 to $1,668 median round trip); June second on all 7.",
    "December cost $548 (Seattle) to $771 (Chicago) more than the same route's cheapest month.",
    "Lowest monthly median: $790, Los Angeles in September.",
    "West Coast is cheapest: typical medians of $844 (Los Angeles), $879 (Seattle) and $880 (San Francisco) vs about $1,020 from New York and Chicago.",
    "Holy Week 2027 runs to Easter Sunday, March 28: book late-March trips early.",
  ],
  table: {
    caption: "US–Philippines round-trip economy fares: 7 US cities to Manila",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to the Philippines, month by month?",
      paragraphs: [
        "US–Philippines fares follow Filipino-American family travel more than tourist seasons. Fares peak at Christmas, when many families go home for the holidays, and again in June–July, when US schools are out.",
      ],
      bullets: [
        "January–February: fares drop after New Year and stay moderate; 6% to 15% above each route's cheapest month in January.",
        "March–April: one of the two cheap windows. April was the cheapest month from San Francisco, Seattle and Las Vegas, March from Dallas. Holy Week (ending Easter Sunday, March 28, 2027) is a busy travel week inside the Philippines.",
        "May: fares start climbing toward summer.",
        "June–July: the summer peak. June was the second most expensive month on all 7 routes.",
        "August–October: the other cheap window. September was the cheapest month from New York, Los Angeles and Chicago, and within 11% of the cheapest month on every route.",
        "November–December: the Christmas peak. December was the most expensive month on all 7 routes, from $1,345 (Seattle) to $1,668 (Chicago).",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to the Philippines?",
      paragraphs: [
        "The West Coast. Taking the middle of each route's 12 monthly medians, Los Angeles was lowest at $844, followed by Seattle ($879) and San Francisco ($880). Dallas ($909) and Las Vegas ($929) were in between, and New York ($1,019) and Chicago ($1,020) cost the most.",
        "From the East Coast or the Midwest, a cheap domestic flight to Los Angeles or San Francisco plus a separate ticket to Manila can sometimes beat a through fare. If you try it, leave a long gap between flights: a missed connection on separate tickets is your risk, not the airline's.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday was the cheapest day to leave on 4 of the 7 routes (New York, Los Angeles, Chicago, Las Vegas). It was Wednesday from San Francisco, Sunday from Seattle and Thursday from Dallas. The month matters far more than the day: moving a trip from December to September saved $548 to $771 on these routes.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "In the fare data we used, Philippine Airlines flew nonstop to Manila from Los Angeles, San Francisco, Seattle (not daily), New York and Chicago, and United from San Francisco. Dallas and Las Vegas had no nonstop. Airline schedules change, so check the airline's own timetable for your dates.",
        "The cheapest fares were often one-stop trips through Asia on airlines such as Korean Air, ANA, Singapore Airlines, Cathay Pacific and Asiana, or Air Canada from Las Vegas. Compare the total journey time as well as the price.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat September and March–April as the best bet, not a guarantee. The dates that will push 2027 fares up are predictable: the Christmas–New Year weeks, US summer school holidays, and Holy Week around Easter (March 28, 2027).",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to the Philippines",
      paragraphs: [],
      bullets: [
        "Fly in September or March–April; avoid December and June if you can.",
        "If you must fly for Christmas, book as early as you can: December fares were the highest of the year on every route.",
        "Start from the West Coast if you can get there cheaply.",
        "Compare nonstops with one-stop fares via Seoul, Tokyo, Taipei, Hong Kong or Singapore.",
        "Check the baggage allowance before comparing prices, especially if you are bringing gifts home.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 7 routes (New York, Los Angeles, San Francisco, Seattle, Chicago, Dallas and Las Vegas to Manila) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our Manila page, so the numbers match across the site. Not covered yet: Honolulu, Houston, Washington, Atlanta and other US cities; other Philippine airports such as Cebu and Clark; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to the Philippines from the USA?",
      a: "September or April. On all 7 routes we track, the cheapest month was September (New York, Los Angeles, Chicago), April (San Francisco, Seattle, Las Vegas) or March (Dallas). The lowest monthly median was $790 round trip, Los Angeles to Manila in September.",
    },
    {
      q: "What is the most expensive time to fly to the Philippines?",
      a: "December, on all 7 routes, with median round trips from $1,345 (Seattle) to $1,668 (Chicago). June was the second most expensive month on every route.",
    },
    {
      q: "Which US city has the cheapest flights to Manila?",
      a: "Los Angeles, with a typical median of $844 and a September median of $790. Seattle ($879) and San Francisco ($880) were close behind; New York and Chicago were about $1,020.",
    },
    {
      q: "How much more do Christmas flights to Manila cost?",
      a: "December's median was 69% to 86% above each route's cheapest month: $1,425 vs $790 from Los Angeles, and $1,668 vs $897 from Chicago.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 7 US cities to Manila (same data as our Manila page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Manila", href: "/destinations/manila" },
    { label: "Cheapest time to fly to India from the USA", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
