/**
 * Region hub pages (/destinations/europe, /destinations/americas).
 * Every number on a hub is computed from destination-fares.ts at build time, so a hub can never
 * disagree with the city pages it links to. Only the short context text below is hand-written.
 */
import { destinations, type Destination } from "@/lib/destinations";
import { destinationFares } from "@/lib/destination-fares";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export type RegionHub = {
  slug: "europe" | "americas" | "asia" | "middle-east" | "africa";
  region: Destination["region"];
  name: string;
  title: string;
  description: string;
  /** Hand-written context: what the data cannot say on its own. No numbers here. */
  context: string[];
};

export const regionHubs: RegionHub[] = [
  {
    slug: "europe",
    region: "Europe",
    name: "Europe",
    title: "Cheap Flights to Europe from the USA: Cheapest Months by City | FaresDream",
    description:
      "When flights from the US to Europe are cheapest, city by city: London, Paris, Rome, Lisbon, Athens and Istanbul compared by month from 8 US cities.",
    context: [
      "Transatlantic fares follow the European holiday calendar. Late winter is quiet in most of Europe, so airlines cut prices, while June to August brings school holidays on both sides of the Atlantic and the highest fares of the year.",
      "East Coast airports usually have the most nonstop flights to Europe and the lowest fares. From the West Coast, a one-stop itinerary through a hub such as London, Paris, Amsterdam or Istanbul is often the cheaper choice.",
      "If you are visiting more than one city, compare an open-jaw ticket (into one city, home from another) with two round trips. A short flight or train between European cities is often cheap.",
    ],
  },
  {
    slug: "americas",
    region: "Americas",
    name: "Mexico, the Caribbean & Central America",
    title: "Cheap Flights to Mexico, the Caribbean & Central America from the USA | FaresDream",
    description:
      "When flights from the US to Cancún, Punta Cana, Montego Bay, Mexico City, San José (Costa Rica) and Guatemala City are cheapest, compared by month from US cities.",
    context: [
      "Beach destinations such as Cancún, Punta Cana and Montego Bay are priced around US school holidays: the Christmas and New Year weeks, spring break and the summer break cost more, while the weeks just after New Year are usually the best value.",
      "Hurricane season in the Atlantic runs from June to November. Fares can be lower then, but check flexible-change rules and travel insurance before you book.",
      "Miami, Fort Lauderdale, Houston, Dallas and Atlanta are the main US gateways to the region, with many short nonstop flights. Flying from these hubs is often far cheaper than from the West Coast or the Midwest.",
    ],
  },
  {
    slug: "asia",
    region: "Asia",
    name: "Asia",
    title: "Cheap Flights to Asia from the USA: Cheapest Months by City | FaresDream",
    description:
      "When flights from the US to Mumbai, Delhi, Tokyo, Singapore, Manila and Ho Chi Minh City are cheapest, compared month by month from US cities.",
    context: [
      "Fares to South Asia and Southeast Asia rise sharply around the big family travel seasons: the Christmas and New Year weeks, and for India the wedding season and Diwali. Booking those dates early matters more than on most routes.",
      "Most US-Asia trips involve one stop. From the East Coast, Middle East and European hubs are common connections to India; from the West Coast, connections through Tokyo, Seoul, Taipei or Hong Kong are common for East and Southeast Asia.",
      "Check the total travel time as well as the price. A cheaper itinerary with a long layover can add a full day to the trip, and some connections need a transit visa.",
    ],
  },
  {
    slug: "middle-east",
    region: "Middle East",
    name: "the Middle East",
    title: "Cheap Flights to the Middle East from the USA: Cheapest Months | FaresDream",
    description:
      "When flights from the US to Dubai, Doha, Amman and Tel Aviv are cheapest, compared month by month from US cities.",
    context: [
      "Summer in the Gulf is very hot, which is one reason fares to Dubai and Doha follow a different pattern from Europe. Ramadan and the Eid holidays move each year with the lunar calendar and can change demand.",
      "Gulf airlines run large hubs in Dubai and Doha, so many nonstop flights connect them with major US airports.",
      "Check the US State Department travel advisory for your destination before you book, and choose a fare with flexible change rules if the situation in the region is uncertain.",
    ],
  },
  {
    slug: "africa",
    region: "Africa",
    name: "Africa",
    title: "Cheap Flights to Africa from the USA: Cheapest Months by City | FaresDream",
    description:
      "When flights from the US to Lagos, Abuja, Accra, Cairo, Nairobi and Addis Ababa are cheapest, compared month by month from US cities.",
    context: [
      "December is the peak month for flights to West Africa, when many families travel home for Christmas and the festive season in Lagos and Accra. Fares for those weeks are usually lowest when booked months ahead.",
      "Only a few US airports have nonstop flights to Africa. Many trips connect through Addis Ababa, Casablanca, Doha, Dubai, Istanbul or a European hub, so compare one-stop options as well as nonstop ones.",
      "Check entry rules before you fly: several countries in Africa require a visa or e-visa for US citizens, and some require proof of yellow fever vaccination.",
    ],
  },
];

export type RegionRow = {
  d: Destination;
  routes: number;
  cheapestMonth: string;
  cheapestCount: number;
  priciestMonth: string;
  priciestCount: number;
  low: number;
  lowFrom: string;
  lowMonth: string;
  checked: string;
};

function mode(list: number[]): [number, number] {
  const c = new Map<number, number>();
  list.forEach((m) => c.set(m, (c.get(m) ?? 0) + 1));
  return [...c.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]!;
}

export function regionRows(hub: RegionHub): RegionRow[] {
  return destinations
    .filter((d) => d.region === hub.region && destinationFares[d.slug])
    .map((d) => {
      const f = destinationFares[d.slug]!;
      const rows = f.rows.filter((r) => r.monthly.length === 12);
      const mins = rows.map((r) => r.monthly.indexOf(Math.min(...r.monthly)));
      const maxs = rows.map((r) => r.monthly.indexOf(Math.max(...r.monthly)));
      const [cm, cc] = mode(mins);
      const [pm, pc] = mode(maxs);
      let low = Infinity, lowFrom = "", lowMonth = "";
      rows.forEach((r) => r.monthly.forEach((v, i) => {
        if (v < low) { low = v; lowFrom = r.from; lowMonth = MONTHS[i]!; }
      }));
      return {
        d, routes: rows.length,
        cheapestMonth: MONTHS[cm]!, cheapestCount: cc,
        priciestMonth: MONTHS[pm]!, priciestCount: pc,
        low, lowFrom, lowMonth, checked: f.checked,
      };
    })
    .sort((a, b) => a.low - b.low);
}

/** Region-wide answer-first summary, computed from the rows. */
export function regionSummary(hub: RegionHub, rows: RegionRow[]) {
  const all = rows.flatMap((r) => destinationFares[r.d.slug]!.rows.filter((x) => x.monthly.length === 12));
  const [cm, cc] = mode(all.map((r) => r.monthly.indexOf(Math.min(...r.monthly))));
  const [pm, pc] = mode(all.map((r) => r.monthly.indexOf(Math.max(...r.monthly))));
  const best = rows[0]!;
  return {
    routes: all.length,
    cities: rows.length,
    cheapestMonth: MONTHS[cm]!, cheapestCount: cc,
    priciestMonth: MONTHS[pm]!, priciestCount: pc,
    best,
    checked: rows.map((r) => r.checked).sort().at(-1)!,
    text:
      `${MONTHS[cm]} is the cheapest month to fly from the US to ${hub.name} on ${cc} of the ${all.length} routes we compared ` +
      `(${rows.length} cities, median round-trip economy fares by month). ${MONTHS[pm]} is the most expensive on ${pc} of ${all.length}. ` +
      `The lowest monthly median we found was $${best.low.toLocaleString("en-US")} to ${best.d.city} from ${best.lowFrom} in ${best.lowMonth}.`,
  };
}
