/**
 * /guides/cheapest-time-to-fly-to-qatar-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["doha"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["doha"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Doha (DOH)`,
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

export const qatarGuide: Guide = {
  slug: "cheapest-time-to-fly-to-qatar-from-usa",
  searchTo: "DOH",
  region: "International",
  photo: "https://images.unsplash.com/photo-1559666126-84f389727b9a?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Doha skyline with modern skyscrapers along the waterfront at night",
  title: "Cheapest Time to Fly to Qatar from the USA",
  metaTitle: "Cheapest Time to Fly to Qatar (Doha) from the USA | FaresDream",
  description:
    "May–September is cheapest for US–Qatar flights (but very hot). November–March is peak season. Median fares from 6 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "May through September is the cheapest time to fly from the USA to Qatar—but it's also extremely hot (100–110°F). The comfortable season (November–March) has the highest fares. Qatar Airways has nonstop flights from multiple US cities.",
  keyFacts: [
    "Cheapest months: May–September (summer, very hot but indoor attractions are cooled).",
    "Most expensive: November–March (pleasant weather, peak tourism).",
    "Qatar Airways has nonstops from New York (JFK), Washington (IAD), Chicago, Dallas, Houston, Los Angeles, Miami, and Philadelphia.",
    "Flight time: About 13–14 hours from the East Coast, 16–17 hours from the West Coast.",
    "Visa-free for US citizens for stays up to 30 days (extendable).",
  ],
  table: {
    caption: "US–Qatar round-trip economy fares: 6 US cities to Doha",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Qatar, month by month?",
      paragraphs: [
        "Qatar has two seasons: a mild winter (November–March) and an extremely hot summer (May–September). Fares follow tourist demand, which peaks when the weather is comfortable.",
      ],
      bullets: [
        "May–September: Cheapest fares. Temperatures reach 100–110°F daily. Everything is air-conditioned—malls, museums, hotels—but outdoor activities are limited.",
        "October: Transition month. Heat starts to ease, fares begin rising.",
        "November–March: Peak season. Pleasant weather (60–80°F), highest fares. December is especially expensive.",
        "April: Shoulder season. Warming up but still comfortable; moderate fares.",
        "Ramadan: Dates move each year. Some travelers avoid it; others find it a unique cultural experience. Fares can be lower.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Qatar?",
      paragraphs: [
        "Qatar Airways serves many US cities with nonstops, so fares are fairly competitive. East Coast cities (New York, Washington) tend to be cheapest due to shorter flights.",
        "Houston and Dallas are also well-served. Los Angeles and other West Coast cities are typically $100–$200 more expensive.",
      ],
    },
    {
      id: "what-to-do",
      heading: "What is there to do in Qatar?",
      paragraphs: [
        "Qatar has transformed into a major destination with the World Cup infrastructure. The Museum of Islamic Art is world-class. Souq Waqif is a traditional market with restaurants and shops. The desert has dune bashing and camping experiences.",
        "Qatar is also a popular stopover for flights to Asia, Africa, and beyond. Qatar Airways offers free transit visas and city tours for connecting passengers.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Qatar",
      paragraphs: [],
      bullets: [
        "Fly May–September for the lowest fares; just be prepared for extreme heat.",
        "Avoid December and the winter holiday period.",
        "Check Qatar Airways directly—they often have sales and package deals.",
        "Consider a stopover if continuing to Asia or Africa; Qatar offers free city tours.",
        "Visa-free entry for US citizens; no advance paperwork needed.",
        "Ramadan can be a good time for deals if you're respectful of the fasting hours.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Doha from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Qatar from the USA?",
      a: "May–September is cheapest, but temperatures exceed 100°F daily. For comfortable weather, January–February tends to be cheaper than December.",
    },
    {
      q: "When is the best time to visit Qatar?",
      a: "November–March has pleasant weather (60–80°F) but higher prices. December is peak. If you can handle indoor activities, summer is cheap and everything is air-conditioned.",
    },
    {
      q: "Do Americans need a visa for Qatar?",
      a: "No. US citizens get visa-free entry for up to 30 days, extendable to 90 days. Just bring a valid passport.",
    },
    {
      q: "How long is the flight to Qatar?",
      a: "About 13–14 hours from New York or Washington, 15 hours from Chicago, and 16–17 hours from Los Angeles.",
    },
    {
      q: "Is Qatar a good stopover destination?",
      a: "Yes. Qatar Airways offers free transit visas and city tours for passengers connecting through Doha. It's a popular way to break up long flights to Asia or Africa.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Doha",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to Jordan", href: "/guides/cheapest-time-to-fly-to-jordan-from-usa" },
    { label: "Cheapest time to fly to Cairo", href: "/guides/cheapest-time-to-fly-to-cairo-from-usa" },
  ],
};
