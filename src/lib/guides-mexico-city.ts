/**
 * /guides/cheapest-time-to-fly-to-mexico-city-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["mexico-city"], the same rows that
 * power /destinations/mexico-city. Every fare figure on this page is a median. "Typical" city figures
 * in the text are the middle of each route's 12 monthly medians, rounded to the dollar.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["mexico-city"]!;
const checked = data.checked; // 2026-11-28

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Mexico City (MEX)`,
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

export const mexicoCityGuide: Guide = {
  slug: "cheapest-time-to-fly-to-mexico-city-from-usa",
  searchTo: "MEX",
  region: "International",
  photo: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Angel of Independence monument on Paseo de la Reforma, Mexico City",
  title: "Cheapest Time to Fly to Mexico City from the USA",
  metaTitle: "Cheapest Time to Fly to Mexico City from the USA (2027) | FaresDream",
  description:
    "January and February are the cheapest months to fly from the US to Mexico City. December is the most expensive on all 7 routes. Month-by-month median fares from 7 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Mexico City page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Mexico City. On 5 of the 7 US routes we track, the cheapest month fell in that window. December was the most expensive month on every route, costing 52–100% more than the cheapest month. Dallas in January had the lowest median: $309 round trip.",
  keyFacts: [
    "Cheapest months: January–February on 5 of 7 routes; September was cheapest from New York ($544).",
    "Most expensive: December on all 7 routes ($579 from Miami to $974 from Atlanta, median round trip).",
    "December cost 52% more than the cheapest month from Miami ($579 vs $360) and 100% more from Chicago ($653 vs $327).",
    "Lowest monthly median: $309, Dallas in January.",
    "Dallas had the lowest 12-month average ($390); Atlanta the highest ($721).",
    "Nonstop flights from most large US cities; Volaris, Viva and Frontier were often cheapest.",
  ],
  table: {
    caption: "US–Mexico City round-trip economy fares: 7 US cities to Mexico City",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Mexico City, month by month?",
      paragraphs: [
        "US–Mexico City fares follow a clear pattern: winter is cheap (except December), and summer and December are expensive. The holiday spike in December is the biggest of the year, with fares 52–100% above the cheapest months.",
      ],
      bullets: [
        "January–February: the cheapest window on most routes. Dallas ($309) and Chicago ($327) had their lowest fares in this period.",
        "March–May: fares rise slightly for spring break and Easter, but still below summer and December peaks.",
        "June–August: summer travel pushes prices up 20–40% above winter lows.",
        "September–October: a brief dip; New York's cheapest month was September ($544).",
        "November: starts rising toward the December peak.",
        "December: the most expensive month on all 7 routes. Christmas and New Year demand drives prices 52–100% above the cheapest month.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Mexico City?",
      paragraphs: [
        "Dallas–Fort Worth had the lowest 12-month average median fare ($390), followed by Chicago ($417) and Los Angeles ($428). Atlanta was the most expensive ($721), likely because there's no low-cost carrier nonstop on that route.",
        "If you're flexible on departure city, consider flying out of Dallas or Chicago for the best fares.",
      ],
    },
    {
      id: "nonstops",
      heading: "Nonstop flights to Mexico City",
      paragraphs: [
        "Mexico City has nonstop service from most major US cities. The flight is short: about 2h 47m from Dallas, 3h 44m from Los Angeles, 3h 47m from Miami, and 5h 44m from New York.",
        "Low-cost carriers like Volaris, Viva and Frontier offer some of the cheapest fares, while Aeromexico and American Airlines have the most frequencies.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Mexico City",
      paragraphs: [
        "Book in January or February for the cheapest fares, unless you're flying from New York (September is cheaper).",
        "Avoid December if you can—fares double on some routes.",
        "Check Volaris, Viva and Frontier for low-cost options, but watch for baggage fees.",
        "If flying from Atlanta, consider positioning to Dallas or Miami first—it may save $200+ round trip.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much more do Christmas flights to Mexico City cost?",
      a: "December was the most expensive month on all 7 major routes, 52–100% above the cheapest month: for example $653 vs $327 from Chicago (12-month fare data, 12-month fare data analysis).",
    },
    {
      q: "Which US city has the cheapest flights to Mexico City?",
      a: "In our data, Dallas–Fort Worth had the lowest 12-month average median fare ($390), followed by Chicago ($417) and Los Angeles ($428). Atlanta was the most expensive ($721).",
    },
    {
      q: "Do I need a visa to fly to Mexico City?",
      a: "US citizens do not need a visa for tourist visits up to 180 days. You'll receive a tourist card (FMM) on arrival or fill it out online before departure.",
    },
    {
      q: "What's the best day of the week to fly to Mexico City?",
      a: "In our data, Monday, Tuesday and Sunday appeared most often as the cheapest day, depending on the route. Mid-week departures tend to be cheaper than Friday or Saturday.",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/mexico-city", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Cancun", href: "/guides/cheapest-time-to-fly-to-cancun" },
    { label: "Mexico City destination page", href: "/destinations/mexico-city" },
    { label: "All travel guides", href: "/guides" },
  ],
};
