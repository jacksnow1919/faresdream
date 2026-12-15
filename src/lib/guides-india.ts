/**
 * /guides/cheapest-time-to-fly-to-india-from-usa
 *
 * ONE SOURCE OF TRUTH: the fare table is built from destinationFares.delhi + destinationFares.mumbai,
 * the same rows that power /destinations/delhi and /destinations/mumbai, so the guide can never show
 * different numbers from those pages. Every figure in the text below is a median from those rows;
 * tools/check_guides.py fails the build check if a number in the text is not in the data, or if the
 * page mixes "average" and "median".
 */
import type { Guide, GuideRouteRow } from "@/lib/guides";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Booking-window measurements exist only for these routes (read November 17–18, 2026). */
const BOOK_AHEAD: Record<string, string> = {
  "New York (all airports)|DEL": "10 weeks (≈22% saving)",
  "New York (all airports)|BOM": "11 weeks (≈17% saving)",
  "Chicago|DEL": "12 weeks from O'Hare (≈24% saving)",
  "San Francisco (SFO)|DEL": "26 weeks (≈16% saving)",
};

function rows(dest: "delhi" | "mumbai", code: "DEL" | "BOM", city: string): GuideRouteRow[] {
  return destinationFares[dest]!.rows.map((r) => {
    const order = r.monthly.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]);
    const lo = Math.min(...r.monthly);
    return {
      route: `${r.from} – ${city} (${code})`,
      monthly: r.monthly,
      cheapestMonth: `${MONTHS[r.monthly.indexOf(lo)]} · ${usd(lo)}`,
      priciestMonths: order.slice(0, 2).map(([v, i]) => `${MONTHS[i]} ${usd(v)}`).join(" · "),
      typical: r.typical ?? "–",
      bookAhead: BOOK_AHEAD[`${r.from}|${code}`] ?? "Not measured",
      cheapestDay: r.cheapestDay ?? "–",
    };
  });
}

const checked = destinationFares["delhi"]!.checked; // 2026-11-26

export const indiaGuide: Guide = {
  slug: "cheapest-time-to-fly-to-india-from-usa",
  searchTo: "DEL",
  region: "International",
  photo: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "The Taj Mahal in Agra, India",
  title: "Cheapest Time to Fly to India from the USA",
  metaTitle: "Cheapest Time to Fly to India from the USA (2027) | FaresDream",
  description:
    "February to April was the cheapest time on all 14 US–India routes we track (7 US cities to Delhi and Mumbai); December cost the most. Month-by-month fares, best US city and 2027 dates.",
  published: "2026-11-18",
  updated: "2026-12-05",
  author: "FaresDream Travel Desk",
  authorBio:
    "The FaresDream Travel Desk writes our fare guides. Every price on this page is a median from the dated fare data described under \"What the numbers are\", and the same figures appear on our Delhi and Mumbai pages. We update the guide when the data is refreshed.",
  answer:
    "February to April is the cheapest time to fly from the USA to India: on all 14 routes we track (7 US cities to Delhi and Mumbai), the cheapest month fell in that window. December was the most expensive month on 12 of the 14. On New York–Delhi, the median round trip was $816 in February and $1,312 in December.",
  keyFacts: [
    "Cheapest month: April on 6 routes, February on 4, March on 4. Never outside February–April.",
    "Lowest monthly median: $707, Atlanta–Mumbai in April. To Delhi: $777, Atlanta in April.",
    "Most expensive: December on 12 of 14 routes; July from San Francisco and Los Angeles to Delhi.",
    "The priciest month cost 36% (Los Angeles–Delhi) to 95% (Los Angeles–Mumbai) more than the cheapest.",
    "September came within 1% to 20% of each route's cheapest month: the best value outside spring.",
    "2027 dates that push fares up: Holi (March 22), Diwali (October 29), and Christmas–New Year.",
  ],
  table: {
    caption: "US–India round-trip economy fares: 7 US cities to Delhi and Mumbai",
    typicalLabel: "12-month median",
    rows: [...rows("delhi", "DEL", "Delhi"), ...rows("mumbai", "BOM", "Mumbai")],
    note: `Median round-trip economy fare by departure month, from fare searches over the past 12 months; typical round-trip fare, checked ${new Date(checked + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}. Booking-window figures were measured on four routes on November 17–18, 2026. These are past patterns, not live prices or quotes: prices change, and your fare can be higher or lower.`,
  },
  sections: [
    {
      id: "month-by-month",
      heading: "When is it cheapest to fly to India, month by month?",
      paragraphs: [
        "Fares to India follow the Indian-American community's family travel more than tourist seasons. That is why December and June–July, when US schools are out, cost the most, even though June is one of India's hottest months.",
      ],
      bullets: [
        "January: fares fall after the New Year rush, but stay above the spring lows on every route.",
        "February–April: the cheapest window on all 14 routes. April was the single cheapest month on 6 of them. Holi falls on March 22, 2027; book that week early if you want to be there for it.",
        "May: mid-priced, and very hot in North India.",
        "June–August: the summer peak. July was the most expensive month from San Francisco and Los Angeles to Delhi, and June or July the second most expensive on 11 of the other 12 routes.",
        "September: the best value outside spring, within 1% to 20% of each route's cheapest month.",
        "October–December: Diwali (October 29, 2027), the wedding season and Christmas. December was the priciest month on 12 of 14 routes, and from Dallas to Delhi November ($1,292) was second only to December ($1,586).",
      ],
    },
    {
      id: "which-city",
      heading: "Which US city is cheapest for flights to India?",
      paragraphs: [
        "Looking at the 12-month median for each route, the East Coast and Atlanta were cheapest and Dallas and the West Coast cost the most. Washington–Mumbai ($898), Atlanta–Mumbai ($902) and New York–Mumbai ($922) had the lowest typical fares; Dallas–Delhi ($1,142) and San Francisco–Mumbai ($1,116) the highest.",
        "If you live between two airports, compare both: from Dallas, Mumbai ($1,054) was typically cheaper than Delhi ($1,142), while from Los Angeles the two were close ($1,078 and $1,104).",
      ],
    },
    {
      id: "how-far-ahead",
      heading: "How far ahead should I book flights to India?",
      paragraphs: [
        "We measured booking windows on four routes. From New York and Chicago O'Hare, booking 10 to 12 weeks ahead was cheapest, about 17% to 24% below fares booked in the last two weeks. From San Francisco to Delhi it was much earlier: about 26 weeks.",
        "For December, Diwali or a June family trip, start earlier than that. Cheaper fare classes on peak dates are limited, and once they sell out the price only moves up. We have not measured booking windows for Washington, Atlanta, Dallas or Los Angeles yet.",
      ],
    },
    {
      id: "which-day",
      heading: "Which day of the week is cheapest?",
      paragraphs: [
        "Tuesday was the cheapest day to leave on 5 of the 14 routes, Monday on 4 and Sunday on 3. The day matters much less than the month: flexibility of a week, or a move from December to February, saves far more.",
      ],
    },
    {
      id: "airports-and-stops",
      heading: "Nonstop or one stop?",
      paragraphs: [
        "In the fare data we used, nonstop options appeared only from the New York area (to Delhi on Air India, United and American; Newark–Mumbai on Air India). Airline schedules change, so check the airline's own timetable for your dates.",
        "From every other city, the cheapest itineraries connected through the Gulf, Europe or Africa, on airlines such as Qatar Airways, Emirates, Etihad, Turkish Airlines, Ethiopian and Royal Jordanian.",
        "Compare more than one Indian city too. If your family is in Punjab, Gujarat or the south, flying into Delhi or Mumbai and taking a short domestic flight can cost less than a through ticket.",
      ],
    },
    {
      id: "2027",
      heading: "What this means for 2027",
      paragraphs: [
        "These are patterns from the past 12 months, not a forecast. Fuel prices, new routes and demand change every year, so treat the cheap months as the best bet, not a guarantee. The dates that will push 2027 fares up are fixed: Holi on March 22, Diwali on October 29, and the Christmas–New Year weeks.",
      ],
    },
    {
      id: "tips",
      heading: "How to get the lowest fare to India",
      paragraphs: [],
      bullets: [
        "Fly February to April, or in September before Diwali demand builds.",
        "Book 10–12 weeks ahead from the East Coast or Chicago, and around six months ahead from San Francisco.",
        "Avoid starting a trip in the week before Christmas or the week of Diwali.",
        "Compare Delhi and Mumbai, and one-stop itineraries, not just nonstops from your home airport.",
        "Check the baggage allowance before you compare prices; some low fares include fewer checked bags.",
        "For families, groups or complex trips, call a travel agent: agents can sometimes access fares that are not shown online.",
      ],
    },
    {
      id: "method",
      heading: "What the numbers are",
      paragraphs: [
        "For each of 14 routes (New York, Washington, Atlanta, Chicago, Dallas, San Francisco and Los Angeles to Delhi and to Mumbai) we use the median round-trip economy fare for each departure month, from fare searches over the past 12 months, read on November 26, 2026. A median is the middle price: half the fares were cheaper and half more expensive, so one unusual fare can't skew it. Every fare figure on this page is a median.",
        "The same figures power our Delhi and Mumbai pages, so the numbers match across the site. Not covered yet: Houston, Boston, Seattle and other US cities, and other Indian airports such as Hyderabad, Bengaluru, Chennai and Ahmedabad. We will add them when we have the data. Festival dates come from published 2027 calendars.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the cheapest month to fly to India from the USA?",
      a: "February to April. On all 14 routes we track, the cheapest month fell in that window: April on 6 routes, February on 4 and March on 4. The lowest monthly median was $707 round trip, Atlanta to Mumbai in April.",
    },
    {
      q: "What is the most expensive time to fly to India?",
      a: "December, on 12 of 14 routes: the median was $1,312 from New York to Delhi and $1,586 from Dallas to Delhi. From San Francisco and Los Angeles to Delhi, July was the most expensive month.",
    },
    {
      q: "Which US city has the cheapest flights to India?",
      a: "Washington, Atlanta and New York had the lowest typical fares, led by Washington–Mumbai at a 12-month median of $898. Dallas–Delhi ($1,142) was the highest.",
    },
    {
      q: "How far in advance should I book a flight to India?",
      a: "About 10 to 12 weeks ahead from New York and Chicago O'Hare, which was 17% to 24% cheaper than booking in the last two weeks. From San Francisco, about 26 weeks ahead. Book earlier for December, Diwali or June.",
    },
    {
      q: "When is Diwali in 2027?",
      a: "Diwali (Lakshmi Puja) falls on Friday, October 29, 2027. Holi is on Monday, March 22, 2027. Fares rise around both dates.",
    },
  ],
  sources: [
    {
      label: "12-month median fare data, 7 US cities to Delhi and Mumbai (same data as our Delhi and Mumbai pages)",
      url: "",
      checked,
    },
    {
      label: "Booking-window data, 4 routes",
      url: "",
      checked: "2026-11-18",
    },
    {
      label: "Indian festival dates 2027 (Diwali, Holi)",
      url: "https://www.publicholidaycalendar.com/indian-festival-dates-2027/",
      checked: "2026-11-18",
    },
  ],
  related: [
    { label: "Cheap flights to Delhi", href: "/destinations/delhi" },
    { label: "Cheap flights to Mumbai", href: "/destinations/mumbai" },
    { label: "New York (JFK) to Delhi flights", href: "/flights/jfk-to-del" },
    { label: "Newark to Mumbai flights", href: "/flights/ewr-to-bom" },
    { label: "All destinations", href: "/destinations" },
  ],
};
