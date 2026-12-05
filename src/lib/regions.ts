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
  slug: "europe" | "americas";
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
