/**
 * /guides/cheapest-time-to-fly-to-jordan-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["amman"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["amman"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Amman (AMM)`,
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

export const jordanGuide: Guide = {
  slug: "cheapest-time-to-fly-to-jordan-from-usa",
  searchTo: "AMM",
  region: "International",
  photo: "https://images.unsplash.com/photo-1579606032821-4e6161c81571?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "The ancient Treasury at Petra, Jordan, carved into rose-red cliffs",
  title: "Cheapest Time to Fly to Jordan from the USA",
  metaTitle: "Cheapest Time to Fly to Jordan (Petra, Dead Sea) from the USA | FaresDream",
  description:
    "January–March and September–November are the cheapest months to fly from the US to Jordan. Visit Petra, the Dead Sea, and Wadi Rum for less. Fares from 6 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "January through March and September through November are the cheapest months to fly from the USA to Jordan. These shoulder seasons have pleasant weather for visiting Petra and Wadi Rum. Summer (June–August) is hottest and cheapest on some routes; December and Easter are priciest.",
  keyFacts: [
    "Cheapest months: January–March and September–November (shoulder seasons).",
    "Most expensive: December (holidays) and spring break period (March–April on some routes).",
    "No nonstop flights from the US; common connections through Doha (Qatar), Dubai (Emirates), Amman (Royal Jordanian via Europe).",
    "Best weather for sightseeing: March–May and September–November (mild temperatures).",
    "US citizens get visa on arrival for free; Jordan Pass includes visa + Petra entry.",
  ],
  table: {
    caption: "US–Jordan round-trip economy fares: 6 US cities to Amman",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Jordan, month by month?",
      paragraphs: [
        "Jordan has mild winters and hot summers. The cheapest flights typically come in the shoulder seasons when weather is ideal for exploring Petra and Wadi Rum.",
      ],
      bullets: [
        "January–February: Post-holiday quiet period. Fares drop from December peaks. Weather is cool (50–60°F) but good for hiking.",
        "March–April: Spring shoulder season. Great weather but Easter can spike fares for a week or two.",
        "May: Warming up. Good balance of weather and prices before summer heat.",
        "June–August: Hottest months (90–100°F). Some routes have cheaper fares due to lower demand, but sightseeing is tough.",
        "September–November: Fall shoulder season. Excellent weather, moderate crowds, and reasonable fares. October is often ideal.",
        "December: Holiday spike. Fares are highest, especially around Christmas and New Year.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Jordan?",
      paragraphs: [
        "East Coast cities (New York, Washington) tend to be cheapest due to shorter connections. Royal Jordanian routes through Europe, and Gulf carriers (Emirates, Qatar) serve most US cities.",
        "Chicago and Los Angeles are typically $100–$200 more expensive. Compare connections through Doha, Dubai, and Istanbul.",
      ],
    },
    {
      id: "jordan-pass",
      heading: "What is the Jordan Pass and should I get it?",
      paragraphs: [
        "The Jordan Pass (jordanpass.jo) bundles your tourist visa, Petra entrance, and 40+ other attractions into one purchase. If you're visiting Petra for even one day, the pass saves money—Petra alone costs about $70/day.",
        "The pass costs $70–$80 depending on how many days at Petra (1, 2, or 3). Buy it online before you travel.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Jordan",
      paragraphs: [],
      bullets: [
        "Fly January–February or September–November for the best fares and weather.",
        "Avoid December and Easter week unless necessary.",
        "Compare connections through Doha (Qatar), Dubai (Emirates), and Istanbul (Turkish).",
        "Buy the Jordan Pass before you go—it covers your visa and saves money on Petra.",
        "Consider flying into Aqaba (AQJ) if visiting Petra and Wadi Rum; it's closer.",
        "Ramadan dates move each year—tourism is slower, and fares may be lower.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Amman from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Jordan from the USA?",
      a: "January–February and September–November are typically cheapest. These shoulder seasons have good weather and lower tourist demand.",
    },
    {
      q: "When is the best time to visit Petra?",
      a: "March–May and September–November. Temperatures are comfortable for walking (60–80°F). Summer is very hot; winter can be chilly but manageable.",
    },
    {
      q: "Do Americans need a visa for Jordan?",
      a: "Yes, but it's free on arrival for US citizens staying 1–30 days. If you buy a Jordan Pass before arrival, it includes the visa.",
    },
    {
      q: "Are there nonstop flights from the US to Jordan?",
      a: "No. Common connections are through Doha (Qatar Airways), Dubai (Emirates), Istanbul (Turkish), and European hubs (Royal Jordanian).",
    },
    {
      q: "How long is the flight to Jordan?",
      a: "About 11–12 hours flying time, plus connections. Total travel time is typically 15–20 hours depending on the layover.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Amman",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to Cairo", href: "/guides/cheapest-time-to-fly-to-cairo-from-usa" },
    { label: "Cheapest time to fly to Israel", href: "/guides/cheapest-time-to-fly-to-tel-aviv-from-usa" },
    { label: "Cheapest time to fly to Istanbul", href: "/guides/cheapest-time-to-fly-to-istanbul-from-usa" },
  ],
};
