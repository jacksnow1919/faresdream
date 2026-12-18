/**
 * /guides/cheapest-time-to-fly-to-vietnam-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["ho-chi-minh-city"].
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["ho-chi-minh-city"]!;
const checked = data.checked;

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Ho Chi Minh City (SGN)`,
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

export const vietnamGuide: Guide = {
  slug: "cheapest-time-to-fly-to-vietnam-from-usa",
  searchTo: "SGN",
  region: "International",
  photo: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Traditional Vietnamese boats on the Mekong Delta at sunset",
  title: "Cheapest Time to Fly to Vietnam from the USA",
  metaTitle: "Cheapest Time to Fly to Vietnam from the USA (2027) | FaresDream",
  description:
    "March–May and September–October are the cheapest months to fly from the US to Vietnam. Median fares from 6 US cities, nonstop info, and visa tips.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data.",
  answer:
    "March through May and September through October tend to be the cheapest months to fly from the USA to Vietnam. These shoulder seasons fall between the peak Lunar New Year period and the summer holidays. December is the most expensive month on most routes.",
  keyFacts: [
    "Cheapest months: March–May and September–October (shoulder seasons).",
    "Most expensive: December and Lunar New Year (January–February).",
    "Vietnam Airlines has the only US nonstop: San Francisco to Ho Chi Minh City, about 15 hours.",
    "One-stop flights through Tokyo, Seoul, Taipei or Hong Kong are common from other US cities.",
    "US citizens need a visa; e-visa is available online for stays up to 90 days.",
  ],
  table: {
    caption: "US–Vietnam round-trip economy fares: 6 US cities to Ho Chi Minh City",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. These are past patterns, not live prices: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Vietnam, month by month?",
      paragraphs: [
        "Vietnam's airfare patterns follow two forces: US school schedules and Vietnamese holidays. The cheapest months are the shoulder seasons—after Lunar New Year and before summer, or in fall after schools start.",
      ],
      bullets: [
        "January–February: Lunar New Year (Tet) drives up fares, especially for Vietnamese diaspora travelers returning home. Book early or avoid entirely.",
        "March–May: Post-Tet shoulder season. Fares drop significantly. April and May are often the cheapest months.",
        "June–August: US summer holidays push fares up 20–40%. July is typically the summer peak.",
        "September–October: Second shoulder season. Schools are back, Tet is months away, and fares are low.",
        "November–December: Holiday travel begins. December is the most expensive month on most routes.",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to Vietnam?",
      paragraphs: [
        "The West Coast is cheapest due to shorter distances and more connections. San Francisco and Los Angeles typically have the lowest fares, with the bonus of Vietnam Airlines' only US nonstop from SFO.",
        "East Coast fares are $200–$400 higher. If you live on the East Coast, compare connections through San Francisco, Los Angeles, or Asian hubs like Seoul or Tokyo.",
      ],
    },
    {
      id: "nonstops",
      heading: "Are there nonstop flights from the US to Vietnam?",
      paragraphs: [
        "Yes—Vietnam Airlines flies San Francisco to Ho Chi Minh City nonstop, about 15 hours. This is currently the only US–Vietnam nonstop.",
        "From other cities, one-stop connections are common. Popular routing hubs include Tokyo (ANA, JAL), Seoul (Korean Air, Asiana), Taipei (EVA Air), Hong Kong (Cathay Pacific), and Singapore.",
      ],
    },
    {
      id: "visa",
      heading: "Do Americans need a visa for Vietnam?",
      paragraphs: [
        "Yes. US citizens need a visa to enter Vietnam. The easiest option is the e-visa, available online for stays up to 90 days (single or multiple entry). Apply at least 3 business days before travel; approval is usually faster.",
        "Visa on arrival is also available but requires a pre-approved letter and waiting in line at the airport. The e-visa is simpler.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the cheapest flight to Vietnam",
      paragraphs: [],
      bullets: [
        "Fly March–May or September–October for the best fares.",
        "Avoid December and Lunar New Year (check the date—it moves each year).",
        "Start from the West Coast if possible; San Francisco has the only nonstop.",
        "Korean Air and Asiana through Seoul often have competitive fares; check them.",
        "Apply for your e-visa at least a week before travel.",
        "Consider flying into Hanoi (HAN) instead if visiting the north; fares are similar.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        `We read the published route data for flights to Ho Chi Minh City from 6 US cities on ${checkedLong} and built this table from the monthly medians. These are past medians, not live prices: search for today's fares.`,
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to Vietnam from the USA?",
      a: "March–May and September–October are typically cheapest. These shoulder seasons fall between Lunar New Year and summer holidays. April and October are often the best months.",
    },
    {
      q: "When is Lunar New Year and why does it affect fares?",
      a: "Lunar New Year (Tet) falls in late January or early to mid-February (it moves each year). Many Vietnamese Americans travel home, driving up demand and fares. Book early or avoid this period.",
    },
    {
      q: "Is there a nonstop flight from the US to Vietnam?",
      a: "Yes. Vietnam Airlines flies San Francisco to Ho Chi Minh City nonstop, about 15 hours. It's the only US–Vietnam nonstop.",
    },
    {
      q: "Do Americans need a visa for Vietnam?",
      a: "Yes. Apply for an e-visa online (evisa.xuatnhapcanh.gov.vn) for stays up to 90 days. It's approved in about 3 business days.",
    },
    {
      q: "How long is the flight to Vietnam?",
      a: "About 15 hours nonstop from San Francisco. One-stop flights from other cities typically take 18–24 hours depending on the connection.",
    },
  ],
  sources: [
    {
      label: "12-month fare data: US cities to Ho Chi Minh City",
      url: "",
      checked: checked,
    },
  ],
  related: [
    { label: "Cheapest time to fly to Thailand", href: "/guides/cheapest-time-to-fly-to-thailand-from-usa" },
    { label: "Cheapest time to fly to the Philippines", href: "/guides/cheapest-time-to-fly-to-philippines-from-usa" },
    { label: "Cheapest time to fly to Singapore", href: "/guides/cheapest-time-to-fly-to-singapore-from-usa" },
    { label: "Cheapest time to fly to Tokyo", href: "/guides/cheapest-time-to-fly-to-tokyo-from-usa" },
  ],
};
