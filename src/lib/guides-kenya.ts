/**
 * /guides/cheapest-time-to-fly-to-kenya-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["nairobi"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["nairobi"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Nairobi (NBO)`,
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

export const kenyaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-kenya-from-usa",
  searchTo: "NBO",
  region: "International",
  photo: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Elephants walking across the savanna in Kenya with Mount Kilimanjaro in the background",
  title: "Cheapest Time to Fly to Kenya from the USA",
  metaTitle: "Cheapest Time to Fly to Kenya from the USA (Safari Season) | FaresDream",
  description:
    "May and November are often the cheapest months to fly from the US to Kenya. Avoid July–August (Great Migration peak). Median fares from 6 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "May and November are often the cheapest months to fly from the USA to Kenya. These shoulder seasons fall in Kenya's \"green seasons\" when tourist numbers drop. July and August—Great Migration peak—are the most expensive, along with December holidays.",
  keyFacts: [
    "Cheapest months: May and November (green seasons, fewer tourists).",
    "Most expensive: July–August (Great Migration peak) and December (holidays).",
    "Kenya Airways has the only US nonstop: New York JFK to Nairobi, about 14.5 hours.",
    "One-stop options through Amsterdam (KLM), Dubai (Emirates), Doha (Qatar), and Addis Ababa (Ethiopian).",
    "US citizens need a visa; eTA (electronic travel authorization) available online.",
  ],
  table: {
    caption: "US–Kenya round-trip economy fares: 6 US cities to Nairobi",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Kenya, month by month?",
      paragraphs: [
        "Kenya has two \"green seasons\" (long rains March–May, short rains November) and two dry seasons (June–October, December–February). Safari demand drives airfare patterns.",
      ],
      bullets: [
        "March–May: Long rains. Lodges and flights are cheapest, but some camps close and roads can be muddy. Late May is a good sweet spot.",
        "June–August: Peak safari season and Great Migration in the Masai Mara. Fares are highest, especially July–August.",
        "September–October: Still dry season, slightly lower fares than July–August. October is good value with excellent wildlife viewing.",
        "November: Short rains begin. Fares drop significantly. The rains are usually brief afternoon showers.",
        "December–February: Dry season plus US holidays. December is expensive; January–February are more moderate.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Kenya?",
      paragraphs: [
        "New York has the only nonstop (Kenya Airways to Nairobi), and often has competitive fares. Washington, DC is also well-priced due to Ethiopian Airlines through Addis Ababa.",
        "West Coast cities like Los Angeles and San Francisco typically pay more, though connections through Dubai or Doha can be good value.",
      ],
    },
    {
      id: "safari-timing",
      heading: "When is the best time for a Kenya safari?",
      paragraphs: [
        "It depends what you want to see. The Great Migration is in the Masai Mara from July to October, peaking in August–September. This is the most popular time, with the highest prices.",
        "The dry seasons (June–October, January–February) offer the best wildlife viewing overall—animals gather around water sources. The green season (April–May, November) has lush scenery, baby animals, and far fewer tourists.",
      ],
    },
    {
      id: "visa",
      heading: "Do Americans need a visa for Kenya?",
      paragraphs: [
        "Yes. US citizens need an eTA (electronic travel authorization), which replaced the traditional visa in 2024. Apply online at etakenya.go.ke at least 72 hours before travel. The fee is about $30.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Kenya",
      paragraphs: [],
      bullets: [
        "Fly in May or November for the lowest fares; expect some rain but fewer crowds.",
        "Avoid July–August unless seeing the Migration is your priority.",
        "Kenya Airways' JFK nonstop is convenient; Ethiopian through Addis is often cheapest.",
        "Book 3–6 months ahead for peak season; shoulder season fares are more stable.",
        "Apply for your eTA at least a week before travel.",
        "Consider combining Kenya with Tanzania (Kilimanjaro, Serengeti) on the same trip.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Nairobi from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Kenya from the USA?",
      a: "May and November are often cheapest. These are Kenya's green seasons with fewer tourists. Fares can be 30–50% lower than July–August peak.",
    },
    {
      q: "When is the Great Migration in Kenya?",
      a: "The wildebeest are typically in the Masai Mara from July to October, with the most dramatic river crossings in August–September. This is peak season with the highest prices.",
    },
    {
      q: "Is there a nonstop flight from the US to Kenya?",
      a: "Yes. Kenya Airways flies New York JFK to Nairobi nonstop, about 14.5 hours. It's the only US–Kenya nonstop.",
    },
    {
      q: "Do Americans need a visa for Kenya?",
      a: "Yes. Apply for an eTA at etakenya.go.ke at least 72 hours before travel. The fee is about $30.",
    },
    {
      q: "How long is the flight to Kenya?",
      a: "About 14.5 hours nonstop from New York. One-stop flights typically take 17–22 hours depending on the connection city.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Nairobi",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to Cairo", href: "/guides/cheapest-time-to-fly-to-cairo-from-usa" },
    { label: "Cheapest time to fly to Istanbul", href: "/guides/cheapest-time-to-fly-to-istanbul-from-usa" },
  ],
};
