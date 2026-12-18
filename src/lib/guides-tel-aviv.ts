/**
 * /guides/cheapest-time-to-fly-to-tel-aviv-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares["tel-aviv"], the same rows that
 * power /destinations/tel-aviv. Every fare figure on this page is a median.
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const data = destinationFares["tel-aviv"]!;
const checked = data.checked; // 2026-11-28

const rows: GuideRouteRow[] = data.rows.map((r) => {
  const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
  const lo = Math.min(...r.monthly);
  return {
    route: `${r.from} – Tel Aviv (TLV)`,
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

export const telAvivGuide: Guide = {
  slug: "cheapest-time-to-fly-to-tel-aviv-from-usa",
  searchTo: "TLV",
  region: "International",
  photo: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=1600&h=640&q=65",
  photoAlt: "Tel Aviv skyline and beach at sunset, Israel",
  title: "Cheapest Time to Fly to Tel Aviv from the USA",
  metaTitle: "Cheapest Time to Fly to Tel Aviv from the USA (2027) | FaresDream",
  description:
    "January and February are usually the cheapest months to fly from the US to Tel Aviv. Seasonal swings are smaller than on most routes. Month-by-month median fares from 8 US cities.",
  published: "2026-12-18",
  updated: "2026-12-18",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Tel Aviv page. We update the guide when the data is refreshed.",
  answer:
    "January or February is usually the cheapest time to fly from the USA to Tel Aviv. On 6 of the 8 US routes we track, the cheapest month fell in that window. Seasonal swings are smaller than on most routes: the priciest month was 33–70% above the cheapest. Dallas in January had the lowest median: $877 round trip.",
  keyFacts: [
    "Cheapest months: January–February on 6 of 8 routes.",
    "Priciest month: June on 4 of 8 routes; December was priciest from Chicago and Washington.",
    "Lowest monthly median: $877, Dallas in January.",
    "Miami had the lowest 12-month average ($1,229); Atlanta the highest ($1,565).",
    "Nonstop (late 2026): Delta from JFK, United from Newark, El Al from several cities.",
    "Fares are higher than many destinations due to reduced capacity in 2025–2026.",
  ],
  table: {
    caption: "US–Tel Aviv round-trip economy fares: 8 US cities to Tel Aviv",
    typicalLabel: "Typical fare range",
    rows,
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months, checked ${checkedLong}. "Typical fare range" is the usual spread of round-trip fares on that route. We have not measured how far ahead to book on these routes yet. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to Tel Aviv, month by month?",
      paragraphs: [
        "US–Tel Aviv fares have smaller seasonal swings than most long-haul routes. The priciest month was only 33–70% above the cheapest, compared to 100%+ swings on routes to Europe. This may be because demand is more spread across the year.",
      ],
      bullets: [
        "January–February: the cheapest window on 6 of 8 routes. Dallas hit $877 in January—the lowest monthly median in our data.",
        "March–April: Passover and Easter drive some demand, but prices stay moderate.",
        "May: summer pricing starts. Fares rise 10–20%.",
        "June–August: peak summer season. June was priciest from 4 cities (Los Angeles, Miami, Boston, Dallas).",
        "September: Jewish High Holidays (Rosh Hashanah, Yom Kippur) keep prices elevated.",
        "October–November: a good shoulder season. November was cheapest from Washington ($1,085).",
        "December: expensive from Chicago ($1,439) and Washington ($1,576) due to holiday travel.",
      ],
    },
    {
      id: "why-expensive",
      heading: "Why are flights to Tel Aviv expensive right now?",
      paragraphs: [
        "US airlines suspended and restored service several times in 2025–2026, which reduced available seats. Even the cheapest month cost $877–$1,359 round trip in our data, depending on the US city.",
        "El Al continued flying throughout, but with higher fares. As more carriers resume service, prices should gradually drop.",
      ],
    },
    {
      id: "nonstops",
      heading: "Nonstop flights to Tel Aviv",
      paragraphs: [
        "In late 2026: Delta flies from New York JFK, United from Newark, and El Al from New York (JFK and Newark), Miami, Los Angeles, Boston and San Francisco. American's flights are suspended—check before booking, as schedules change often.",
        "Flight times: about 10h 50m from Washington, 11h 30m from Atlanta, 11h 40m from Miami.",
      ],
    },
    {
      id: "cheapest-city",
      heading: "Which US city has the cheapest flights to Tel Aviv?",
      paragraphs: [
        "Miami had the lowest 12-month average median fare ($1,229), followed by Boston ($1,215) and Chicago ($1,228). Atlanta was the most expensive ($1,565).",
        "Dallas had the single lowest monthly median ($877 in January), but its annual average was higher due to volatility.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Tips for booking cheap flights to Tel Aviv",
      paragraphs: [
        "Book in January or February for the cheapest fares from most cities.",
        "Consider connecting through European hubs (Istanbul, Rome, Frankfurt) for lower fares.",
        "Check El Al, as they have the most consistent schedule to Israel.",
        "Book early—reduced capacity means fewer seats, and they sell out faster.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why are flights to Tel Aviv expensive right now?",
      a: "US airlines suspended and restored service several times in 2025–2026, which reduced seats. In our data even the cheapest month cost $877–$1,359 round trip, depending on the US city (12-month fare data medians).",
    },
    {
      q: "Which airlines fly nonstop from the US to Tel Aviv?",
      a: "In late 2026: Delta from New York JFK, United from Newark, and El Al from New York, Newark, Miami, Los Angeles, Boston and San Francisco. American's flights are suspended. Check before booking, as schedules change often.",
    },
    {
      q: "Do I need a visa to visit Israel?",
      a: "US citizens do not need a visa for tourist visits up to 90 days. You'll receive an entry card at the airport instead of a passport stamp (optional).",
    },
    {
      q: "Which US city has the cheapest flights to Tel Aviv?",
      a: "Miami had the lowest 12-month average median fare ($1,229), followed by Boston ($1,215). Atlanta was the most expensive ($1,565).",
    },
  ],
  sources: [
    { label: "FaresDream fare data", url: "https://www.faresdream.com/destinations/tel-aviv", checked: checked },
  ],
  related: [
    { label: "Cheapest time to fly to Dubai", href: "/guides/cheapest-time-to-fly-to-dubai-from-usa" },
    { label: "Cheapest time to fly to Istanbul", href: "/guides/cheapest-time-to-fly-to-istanbul-from-usa" },
    { label: "Tel Aviv destination page", href: "/destinations/tel-aviv" },
    { label: "All travel guides", href: "/guides" },
  ],
};
