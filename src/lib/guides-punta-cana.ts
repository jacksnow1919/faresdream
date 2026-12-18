/**
 * /guides/cheapest-time-to-fly-to-punta-cana-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["punta-cana"], the same rows that
 * power /destinations/punta-cana. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["punta-cana"]!;
const checked = data.checked; // 2026-11-27

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Punta Cana (PUJ)`,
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

export const puntaCanaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-punta-cana-from-usa",
  searchTo: "PUJ",
  region: "International",
  photo: "https://images.unsplash.com/photo-1569700169312-16d9c9f3c1ec?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Palm trees and turquoise water on a beach in Punta Cana, Dominican Republic",
  title: "Cheapest Time to Fly to Punta Cana from the USA",
  metaTitle: "Cheapest Time to Fly to Punta Cana from the USA (2027) | FaresDream",
  description:
    "January and February are the cheapest months to fly from the US to Punta Cana. Hurricane season is NOT cheaper for flights. Month-by-month median fares from 8 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Punta Cana page. We update the guide when the data is refreshed.",
  answer:
    "January or February is the cheapest time to fly from the USA to Punta Cana. On 5 of the 8 US routes we track, the cheapest month fell in that window. Hurricane season is NOT cheaper for flights—the most expensive month fell between June and November on 7 of 8 routes. Miami in February had the lowest median: $299 round trip.",
  keyFacts: [
    "Cheapest month: January or February on 5 of 8 routes.",
    "Priciest month: between June and November on 7 of 8 routes (Boston: December).",
    "Lowest monthly median: $299, Miami in February.",
    "Miami had the lowest 12-month average ($373); Charlotte the highest ($786).",
    "Hurricane season is NOT cheaper for flights—most expensive months fell June–November.",
    "Nonstop from all 8 cities we checked (New York about 4h 05m, Charlotte about 3h 31m).",
  ],
  table: {
    caption: "US–Punta Cana round-trip economy fares: 8 US cities to Punta Cana",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Punta Cana, month by month?",
      paragraphs: [
        "US–Punta Cana fares are cheapest in winter (January–February) and most expensive during summer and fall. The common belief that hurricane season means cheap flights is wrong—the most expensive month fell between June and November on 7 of the 8 routes.",
      ],
      bullets: [
        "January–February: the cheapest window on most routes. Miami ($299), New York ($459), Atlanta ($498) and Philadelphia ($490) all hit their lows here.",
        "March–April: fares rise for spring break. April was Charlotte's cheapest month ($734), but it was still expensive compared to other cities.",
        "May: a brief dip before summer; Boston's cheapest month was May ($481).",
        "June–August: summer peak. Fares rose 20–50% above winter lows on most routes.",
        "September–November: hurricane season, but NOT cheaper. Many routes hit their annual high in this period.",
        "December: expensive from Boston ($685), moderate elsewhere.",
      ],
    },
    {
      id: "hurricane-season",
      heading: "Is hurricane season a cheap time to fly to Punta Cana?",
      paragraphs: [
        "No—at least not for airfare. In our data, the most expensive month fell between June and November on 7 of the 8 routes. While resort prices may drop in the low season, flight prices usually don't follow the same pattern.",
        "If you want both cheap flights AND low resort prices, January–February is your best bet—it's the cheapest flight window and still considered high season at the resorts.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Punta Cana?",
      paragraphs: [
        "Miami had the lowest 12-month average median fare ($373), followed by New York ($541) and Chicago ($540). Charlotte was the most expensive ($786) despite having a nonstop flight.",
        "If you live near multiple airports, consider flying out of Miami or New York for the best fares to Punta Cana.",
      ],
    },
    {
      id: "nonstops",
      heading: "Nonstop flights to Punta Cana",
      paragraphs: [
        "All 8 US cities we checked have nonstop flights to Punta Cana. Flight times are short: about 3h 31m from Charlotte, 4h 05m from New York.",
        "JetBlue, American, United, Delta, Frontier and Arajet all serve this route. Frontier and Arajet often have the lowest base fares, but watch for baggage fees.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Punta Cana",
      paragraphs: [
        "Book in January or February for the cheapest fares from most cities.",
        "Skip the \"hurricane season is cheap\" myth—it's not true for flights.",
        "If flying from Charlotte, consider positioning to Miami first—you could save $400+ round trip.",
        "Check Frontier and Arajet for low-cost options, but factor in baggage fees.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is hurricane season a cheap time to fly to Punta Cana?",
      a: "Not for flights. In the data the most expensive month fell between June and November on 7 of the 8 routes we checked, while January–February was cheapest on 5. Resort rates may drop in the low season, but airfares usually don't.",
    },
    {
      q: "What's the cheapest month to fly to Punta Cana from New York?",
      a: "January and May, both $459 median round trip in recent fare data. August was the most expensive at $639.",
    },
    {
      q: "Do I need a visa to fly to Punta Cana?",
      a: "US citizens do not need a visa for tourist visits up to 30 days. A tourist card is included in your airline ticket (since April 2018).",
    },
    {
      q: "Which US city has the cheapest flights to Punta Cana?",
      a: "Miami had the lowest 12-month average median fare ($373), followed by New York ($541) and Chicago ($540). Charlotte was the most expensive ($786).",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/punta-cana", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Cancun", href: "/guides/cheapest-time-to-fly-to-cancun" },
    { label: "Punta Cana destination page", href: "/destinations/punta-cana" },
    { label: "All travel guides", href: "/guides" },
  ],
};
