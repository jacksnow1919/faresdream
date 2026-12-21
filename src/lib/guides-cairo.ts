/**
 * /guides/cheapest-time-to-fly-to-cairo-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["cairo"], the same rows that
 * power /destinations/cairo. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["cairo"]!;
const checked = data.checked; // 2026-11-28

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Cairo (CAI)`,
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

export const cairoGuide: Guide = {
  slug: "cheapest-time-to-fly-to-cairo-from-usa",
  searchTo: "CAI",
  region: "International",
  photo: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "The Great Pyramids of Giza with the Sphinx, Cairo, Egypt",
  title: "Cheapest Time to Fly to Cairo from the USA",
  metaTitle: "Cheapest Time to Fly to Cairo from the USA (2027) | FaresDream",
  description:
    "December is the most expensive time to fly from the US to Cairo, 35–92% above the cheapest month. The cheapest months vary: January, February, April or October. Month-by-month median fares from 7 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Cairo page. We update the guide when the data is refreshed.",
  answer:
    "Avoid December when flying from the USA to Cairo—it was the most expensive month on 6 of 7 routes, costing 35–92% more than the cheapest month. The cheapest months vary by city: January (New York, Washington), February (Los Angeles, Atlanta), April (Dallas, Miami), or October (Chicago). Chicago in October had the lowest median: $690 round trip.",
  keyFacts: [
    "Most expensive: December on 6 of 7 routes, 35–92% above the cheapest month.",
    "Cheapest months vary: January, February, April or October depending on the route.",
    "Lowest monthly median: $690, Chicago in October.",
    "Los Angeles had the lowest 12-month average ($832); Dallas the highest ($1,000).",
    "Nonstop: EgyptAir from JFK, Newark, Washington Dulles, Chicago and Los Angeles.",
    "December from Dallas cost $1,489—92% more than the April low of $776.",
  ],
  table: {
    caption: "US–Cairo round-trip economy fares: 7 US cities to Cairo",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Cairo, month by month?",
      paragraphs: [
        "US–Cairo fares peak in December and are cheapest in winter/spring, but the cheapest month varies by city. Unlike most destinations, there's no single \"cheap season\"—you need to check your specific route.",
      ],
      bullets: [
        "January–February: cheapest from New York ($757), Washington ($694), Los Angeles ($734) and Atlanta ($774).",
        "March–April: cheapest from Dallas ($776) and Miami ($706). Spring is a good time to visit Egypt weather-wise.",
        "May–June: summer pricing kicks in. June was 30–50% above the cheapest month on most routes.",
        "July: peak summer. Miami's most expensive month was July ($1,028).",
        "August–September: fares start dropping from the summer peak.",
        "October: cheapest from Chicago ($690). Good weather in Egypt and lower prices.",
        "November: moderate prices before the December spike.",
        "December: the most expensive month on 6 of 7 routes. Christmas travel to Egypt is very popular, driving up prices 35–92%.",
      ],
    },
    {
      id: "december-spike",
      heading: "How much more do Christmas flights to Cairo cost?",
      paragraphs: [
        "December was the most expensive month on 6 of 7 routes, with the biggest spike from Dallas: $1,489 vs $776 in April (a 92% increase). Washington saw $1,219 vs $694 (76% increase).",
        "If you want to visit the pyramids around Christmas, book as early as possible or consider traveling in early January instead.",
      ],
    },
    {
      id: "nonstops",
      heading: "Nonstop flights to Cairo",
      paragraphs: [
        "EgyptAir is the main carrier with nonstops from multiple US cities: New York JFK (about 10h 17m), Newark, Washington Dulles, Chicago (about 11h 10m—new service started June 2026) and Los Angeles.",
        "Connecting options through Istanbul (Turkish Airlines), Doha (Qatar Airways) or European hubs often have competitive fares.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Cairo?",
      paragraphs: [
        "Los Angeles had the lowest 12-month average median fare ($832), followed by Chicago ($867) and Miami ($858). Dallas was the most expensive ($1,000).",
        "Chicago had the single lowest monthly median ($690 in October) and now has nonstop EgyptAir service.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Cairo",
      paragraphs: [
        "Avoid December—prices spike 35–92% across all routes.",
        "Check your specific route: the cheapest month varies (January, February, April or October).",
        "Consider EgyptAir nonstops for convenience, or Turkish Airlines connections for competitive fares.",
        "October–November offers good weather in Egypt and lower prices than summer.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much more do Christmas flights to Cairo cost?",
      a: "December was the priciest month on 6 of 7 major US routes: for example $1,489 vs $776 from Dallas, and $1,219 vs $694 from Washington (12-month fare data, 12-month fare data analysis).",
    },
    {
      q: "Is there a nonstop flight from Chicago to Cairo?",
      a: "Yes. EgyptAir started Chicago–Cairo in June 2026, three times a week, taking about 11h 10m. It also flies from New York JFK, Newark, Washington Dulles and Los Angeles.",
    },
    {
      q: "Do Americans need a visa for Egypt?",
      a: "Yes. US citizens need a tourist visa, which you can buy on arrival at Cairo airport for $25 (single entry) or apply online in advance through Egypt's e-Visa portal.",
    },
    {
      q: "Which US city has the cheapest flights to Cairo?",
      a: "Los Angeles had the lowest 12-month average median fare ($832), followed by Chicago ($867) and Miami ($858). Dallas was the most expensive ($1,000).",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/cairo", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to Istanbul", href: "/guides/cheapest-time-to-fly-to-istanbul-from-usa" },
    { label: "Cairo destination page", href: "/destinations/cairo" },
    { label: "All travel guides", href: "/guides" },
  ],
};
