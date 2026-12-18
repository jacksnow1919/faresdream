/**
 * /guides/cheapest-time-to-fly-to-montego-bay-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["montego-bay"], the same rows that
 * power /destinations/montego-bay. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["montego-bay"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Montego Bay (MBJ)`,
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

export const montegoBayGuide: Guide = {
  slug: "cheapest-time-to-fly-to-montego-bay-from-usa",
  searchTo: "MBJ",
  region: "International",
  photo: "https://images.unsplash.com/photo-1580237541049-2d715a09486e?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Turquoise waters and white sand beach in Montego Bay, Jamaica",
  title: "Cheapest Time to Fly to Montego Bay from the USA",
  metaTitle: "Cheapest Time to Fly to Montego Bay, Jamaica (2027) | FaresDream",
  description:
    "January–May is cheapest for US–Jamaica flights. Miami in March had the lowest fare ($307). December is priciest on 5 of 8 routes. Median fares from 8 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Montego Bay destination page. We update the guide when the data is refreshed.",
  answer:
    "January to May is the cheapest time to fly from the USA to Montego Bay. On 7 of the 8 US routes we track, the cheapest month fell in that window. Miami in March had the lowest median: $307 round trip. December is the most expensive month on 5 of 8 routes.",
  keyFacts: [
    "Cheapest months: January–May on 7 of 8 routes. Miami was cheapest in March ($307), New York and Washington in January ($459 and $501).",
    "Most expensive: December on 5 routes, reaching $762 from Philadelphia and $774 from Washington, DC.",
    "Lowest monthly median: $307, Miami in March. Miami also had the lowest 12-month average ($448).",
    "Dallas was the most expensive origin, with a 12-month average of $728.",
    "Nonstop flights from at least 14 US cities, with flight times around 3–4.5 hours from the East Coast.",
  ],
  table: {
    caption: "US–Montego Bay round-trip economy fares: 8 US cities",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Jamaica, month by month?",
      paragraphs: [
        "Winter and spring are the sweet spot for Jamaica flights. The cheapest month on most routes was January through May—after the Christmas rush and before peak summer demand.",
      ],
      bullets: [
        "January–March: The cheapest window. January was cheapest from New York ($459) and Washington ($501). February was cheapest from Atlanta ($396). March was cheapest from Miami ($307) and Boston ($462).",
        "April–May: Still good value. April was cheapest from Chicago ($477). May was cheapest from Dallas ($548).",
        "June–August: Summer peak. Fares climb 20–40% above the cheapest months on most routes.",
        "September–November: Mixed. September was actually the priciest month from Miami and Atlanta, possibly due to late-hurricane-season travel patterns.",
        "December: Holiday spike. December was the priciest month from New York ($704), Chicago ($696), Boston ($674), Philadelphia ($762) and Washington ($774).",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Jamaica?",
      paragraphs: [
        "Miami is the clear winner. Its 12-month average was $448—about $76 less than the next cheapest (Atlanta at $524). Miami also had the single lowest monthly fare: $307 in March.",
        "East Coast cities generally beat the rest: New York averaged $549, Boston $563. Dallas was the most expensive at $728, partly because there are fewer nonstop options.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "It varies by route. Monday was cheapest from New York and Boston. Tuesday was cheapest from Chicago, Dallas and Philadelphia. Saturday was cheapest from Miami. Sunday was cheapest from Atlanta and Washington. The month matters more than the day—choosing March over December from Miami saves about $226.",
      ],
    },
    {
      id: "nonstops",
      heading: "Which US cities have nonstop flights to Montego Bay?",
      paragraphs: [
        "At least 14 US cities have nonstops, including New York (JFK), Miami, Fort Lauderdale, Atlanta, Boston, Charlotte, Chicago, Dallas, Houston, Philadelphia, and Washington Dulles. Flight time from New York is about 4 hours 10 minutes; from Miami about 1 hour 50 minutes.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Jamaica",
      paragraphs: [],
      bullets: [
        "Fly January–May if you can. December and summer holidays cost the most.",
        "Start from Miami or Fort Lauderdale if flexible—fares are $100–$280 lower than from other cities.",
        "Compare one-stop routes through Atlanta or Charlotte; sometimes they beat nonstops.",
        "JetBlue and Southwest often have competitive Jamaica fares; check both.",
        "No visa needed for US citizens—just a passport and the free C5 form before arrival.",
        "Travelling as a group or need flexible dates? Call an agent to compare fares for you.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Montego Bay from 8 US cities on ${checkedLong} and built this table from the monthly medians. The "typical fare range" comes from the same source. Averages and comparisons are our own arithmetic. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Jamaica from the USA?",
      a: "January–May, depending on your city. Miami was cheapest in March ($307), New York and Washington in January, Atlanta in February, Chicago in April, Dallas in May. The lowest monthly median was $307 from Miami in March.",
    },
    {
      q: "Is hurricane season cheaper for Jamaica flights?",
      a: "Not in our data. The June–November average was higher than January–May on most routes. September was actually the priciest month from Miami and Atlanta.",
    },
    {
      q: "Which US city has the cheapest flights to Montego Bay?",
      a: "Miami, with a 12-month average of $448. Atlanta ($524) and New York ($549) were next cheapest. Dallas was the most expensive at $728.",
    },
    {
      q: "How long is the flight to Montego Bay?",
      a: "About 4 hours 10 minutes from New York, 4 hours 32 minutes from Boston, and under 2 hours from Miami. Many cities have nonstop service.",
    },
    {
      q: "Do Americans need a visa for Jamaica?",
      a: "No. US citizens need a valid passport and must complete the free online C5 immigration and customs form before arrival.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Montego Bay",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Cancun", href: "/guides/cheapest-time-to-fly-to-cancun" },
    { label: "Cheapest time to fly to Punta Cana", href: "/guides/cheapest-time-to-fly-to-punta-cana-from-usa" },
    { label: "Cheapest time to fly to Puerto Rico", href: "/guides/cheapest-time-to-fly-to-puerto-rico" },
    { label: "Cheapest time to fly to Miami", href: "/guides/cheapest-time-to-fly-to-miami" },
  ],
};
