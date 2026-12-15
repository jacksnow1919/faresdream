/**
 * Extra, data-backed sections for the region hubs. Every number is computed from
 * destination-fares.ts (the same data the city pages use), so hubs and city pages always agree.
 */
import type { Destination } from "@/lib/destinations";
import { destinationFares } from "@/lib/destination-fares";
import type { RegionRow } from "@/lib/regions";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2]! : Math.round((s[n / 2 - 1]! + s[n / 2]!) / 2);
};

/** Short US origin label so routes from the same city line up ("Dallas (DFW)" = "Dallas–Fort Worth (DFW)"). */
const ORIGINS = [
  "New York", "Boston", "Philadelphia", "Washington", "Atlanta", "Miami", "Fort Lauderdale", "Orlando",
  "Chicago", "Houston", "Dallas", "Denver", "Los Angeles", "San Francisco", "Seattle",
];
export function originKey(from: string): string {
  return ORIGINS.find((o) => from.includes(o)) ?? from.split(" (")[0]!;
}

const hasNonstop = (n: string | null) => !!n && !/^(no|none|null)\b/i.test(n.trim());

export type Cell = { v: number; m: string; nonstop: boolean };
export type RegionInsights = {
  grid: { d: Destination; months: number[] }[];
  premium: { d: Destination; cheapM: string; cheap: number; peakM: string; peak: number; pct: number }[];
  origins: string[];
  matrix: Record<string, Record<string, Cell>>;
  bestFor: { origin: string; d: Destination; v: number; m: string }[];
  airlines: { name: string; n: number }[];
  days: { day: string; n: number }[];
  routes: number;
  nonstopRoutes: number;
};

export function regionInsights(rows: RegionRow[]): RegionInsights {
  const grid: RegionInsights["grid"] = [];
  const premium: RegionInsights["premium"] = [];
  const matrix: RegionInsights["matrix"] = {};
  const airlineC = new Map<string, number>();
  const dayC = new Map<string, number>();
  let routes = 0;
  let nonstopRoutes = 0;
  for (const { d } of rows) {
    const f = destinationFares[d.slug]!.rows.filter((r) => r.monthly.length === 12);
    const months = MONTHS.map((_, i) => median(f.map((r) => r.monthly[i]!)));
    grid.push({ d, months });
    const lo = Math.min(...months);
    const hi = Math.max(...months);
    premium.push({
      d, cheapM: MONTHS[months.indexOf(lo)]!, cheap: lo, peakM: MONTHS[months.indexOf(hi)]!, peak: hi,
      pct: Math.round((hi / lo - 1) * 100),
    });
    for (const r of f) {
      routes++;
      const ns = hasNonstop(r.nonstop);
      if (ns) nonstopRoutes++;
      const v = Math.min(...r.monthly);
      const k = originKey(r.from);
      (matrix[k] ??= {})[d.slug] = { v, m: MONTHS[r.monthly.indexOf(v)]!, nonstop: ns };
      r.cheapestAirlines.forEach((a) => {
        const n = a.replace(/AIR PORTUGAL/i, "Air Portugal");
        airlineC.set(n, (airlineC.get(n) ?? 0) + 1);
      });
      if (r.cheapestDay) dayC.set(r.cheapestDay, (dayC.get(r.cheapestDay) ?? 0) + 1);
    }
  }
  const need = Math.min(3, rows.length);
  const origins = Object.keys(matrix)
    .filter((o) => Object.keys(matrix[o]!).length >= need)
    .sort((a, b) => Object.keys(matrix[b]!).length - Object.keys(matrix[a]!).length || ORIGINS.indexOf(a) - ORIGINS.indexOf(b));
  const bestFor = origins.map((o) => {
    const [slug, c] = Object.entries(matrix[o]!).sort((a, b) => a[1].v - b[1].v)[0]!;
    return { origin: o, d: rows.find((r) => r.d.slug === slug)!.d, v: c.v, m: c.m };
  });
  return {
    grid,
    premium: premium.sort((a, b) => a.pct - b.pct),
    origins,
    matrix,
    bestFor,
    airlines: [...airlineC.entries()].map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n).slice(0, 6),
    days: [...dayC.entries()].map(([day, n]) => ({ day, n })).sort((a, b) => b.n - a.n),
    routes,
    nonstopRoutes,
  };
}
