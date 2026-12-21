/**
 * /guides/cheapest-time-to-fly-to-singapore-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.singapore, the same rows that
 * power /destinations/singapore. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["singapore"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Singapore (SIN)`,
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

export const singaporeGuide: Guide = {
  slug: "cheapest-time-to-fly-to-singapore-from-usa",
  searchTo: "SIN",
  region: "International",
  photo: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Singapore skyline with Marina Bay Sands at dusk",
  title: "Cheapest Time to Fly to Singapore from the USA",
  metaTitle: "Cheapest Time to Fly to Singapore from the USA (2027) | FaresDream",
  description:
    "August–September is the cheapest window on most US–Singapore routes; December is priciest (86–119% above the low). West Coast fares run $841–$923 vs $1,246–$1,364 from the East. Month-by-month medians and nonstop options.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Singapore page. We update the guide when the data is refreshed.",
  answer:
    "August or September is the cheapest time to fly from the USA to Singapore. On most of the US–Singapore routes we track, the cheapest month fell in the late-summer window. December was the most expensive month on most routes, costing 86–119% more than the cheapest month. The West Coast is much cheaper overall: typical fares of $841–$923 from San Francisco, Seattle and Los Angeles vs $1,246–$1,364 from New York, Chicago and Dallas.",
  keyFacts: [
    "Cheapest window: August–September on most routes.",
    "Most expensive: December on most routes (86–119% more than cheapest).",
    "Lowest monthly median: $696, San Francisco in August.",
    "The West Coast is much cheaper: typical medians of $841 (San Francisco), $851 (Seattle) and $923 (Los Angeles) vs $1,246–$1,364 from Chicago, New York and Dallas.",
    "June and July were among the 3 most expensive months on most routes.",
  ],
  table: {
    caption: "US–Singapore round-trip economy fares: 6 US cities to Singapore",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Singapore, month by month?",
      paragraphs: [
        "US–Singapore fares peak in December and again in the US summer. The cheapest window is late summer (August–September), with a secondary dip in late winter (January–February). Singapore's weather is tropical year-round, so the fare swings come from US travel demand, not local seasons.",
      ],
      bullets: [
        "January–February: a good window on some routes.",
        "March–April: fares start climbing toward the summer peak.",
        "May–July: the summer peak. June was among the top 3 priciest months on most routes.",
        "August–September: the main cheap window. August and September were the cheapest months from several cities.",
        "October–November: moderate. October was near the September low on most routes; November started rising toward December.",
        "December: the most expensive month on most routes.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Singapore?",
      paragraphs: [
        "The West Coast. San Francisco was lowest, followed by Seattle and Los Angeles. The gap to the rest is large: Chicago, New York and Dallas all cost $300–$500 more per round trip.",
        "The difference makes sense: the West Coast is roughly 2,500 miles closer to Singapore than the East Coast, so the nonstop flights are shorter and fuel costs lower.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday or Wednesday was the cheapest departure day on most routes. The month matters far more than the day: December cost 86–119% more than the cheapest month on most routes, while day-of-week differences are typically under 10%.",
      ],
    },
    {
      id: "nonstop",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "Singapore Airlines flies nonstop to Singapore from New York (about 19 hours), Los Angeles, San Francisco and Seattle (about 17 hours). United also flies nonstop from San Francisco. Chicago and Dallas have no nonstop service and require a connection in Asia or the Middle East.",
        "The cheapest fares were often one-stop itineraries on airlines such as Korean Air, Cathay Pacific, Philippine Airlines, China Eastern, Emirates and Etihad. Compare the total journey time as well as the price: a one-stop can add 5–10 hours.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat August–September as the best bet, not a guarantee. The dates most likely to push 2027 fares up are the Christmas–New Year weeks and the US summer school holidays (mid-June through mid-August).",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to Singapore",
      paragraphs: [],
      bullets: [
        "Fly in August–September; avoid December and June–July if you can.",
        "If you can choose your departure city, the West Coast was much cheaper in our data—especially San Francisco.",
        "Compare the Singapore Airlines nonstop with one-stop fares via Seoul, Hong Kong, Tokyo or the Gulf.",
        "Check the baggage allowance before comparing prices: it varies between airlines, and Singapore Airlines often includes more than budget options.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `For each of 6 routes (New York, Los Angeles, San Francisco, Seattle, Chicago and Dallas to Singapore) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on ${checkedLong}. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median. The "typical" figure for each city is the middle of its 12 monthly medians (based on 12-month fare data).`,
        "The same figures power our Singapore page, so the numbers match across the site. Not covered yet: Houston, Boston, Washington, Miami and other US cities; business class; and how far ahead to book. We will add them when we have the data.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Singapore from the USA?",
      a: "August or September on most routes. The lowest monthly median was $696 round trip, San Francisco to Singapore in August.",
    },
    {
      q: "What is the most expensive time to fly to Singapore?",
      a: "December from most routes we track. December cost 86–119% more than the cheapest month on those routes.",
    },
    {
      q: "Which US city has the cheapest flights to Singapore?",
      a: "San Francisco, with a typical median of $841, then Seattle ($851) and Los Angeles ($923). The East Coast and Midwest are much pricier.",
    },
    {
      q: "Are there nonstop flights from the US to Singapore?",
      a: "Yes. Singapore Airlines flies nonstop from New York (about 19 hours), Los Angeles, San Francisco and Seattle. United also flies nonstop from San Francisco. Chicago and Dallas have no nonstop option.",
    },
    {
      q: "Why are West Coast flights to Singapore cheaper?",
      a: "Geography. The West Coast is about 2,500 miles closer to Singapore than the East Coast, which means shorter flights and lower fuel costs.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 6 US cities to Singapore (same data as our Singapore page)",
      url: "",
      checked,
    },
  ],
  related: [
    { label: "Cheap flights to Singapore", href: "/destinations/singapore" },
    { label: "Cheapest time to fly to the Philippines from the USA", href: "/guides/cheapest-time-to-fly-to-philippines-from-usa" },
    { label: "Cheapest time to fly to Tokyo from the USA", href: "/guides/cheapest-time-to-fly-to-tokyo-from-usa" },
    { label: "All destinations", href: "/destinations" },
    { label: "All travel guides", href: "/guides" },
  ],
};
