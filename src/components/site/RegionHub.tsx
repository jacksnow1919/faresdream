import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, TrendingDown } from "lucide-react";
import { destinationPhotoUrl } from "@/lib/destinations";
import { PageShell, Card, SectionTitle } from "@/components/site/ui";
import { FlightSearchBar } from "@/components/site/FlightSearchBar";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { breadcrumbLd, jsonLdScript } from "@/lib/structured-data";
import { regionInsights, MONTHS } from "@/lib/region-insights";
import { regionHubs, regionRows, regionSummary, type RegionHub } from "@/lib/regions";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function regionHead(slug: RegionHub["slug"]) {
  const hub = regionHubs.find((h) => h.slug === slug)!;
  const rows = regionRows(hub);
  const photo = rows.find((r) => r.d.photo)?.d.photo;
  const meta: { title?: string; name?: string; property?: string; content?: string }[] = [
    { title: hub.title },
    { name: "description", content: hub.description },
    { property: "og:title", content: hub.title },
    { property: "og:description", content: hub.description },
  ];
  if (photo) meta.push({ property: "og:image", content: destinationPhotoUrl(photo, 1200, 480) });
  return {
    meta,
    scripts: [
      jsonLdScript([
        breadcrumbLd([
          { name: "Destinations", path: "/destinations" },
          { name: hub.name, path: `/destinations/${hub.slug}` },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Flights to ${hub.name}`,
          itemListElement: rows.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `https://www.faresdream.com/destinations/${r.d.slug}`,
            name: `Cheap flights to ${r.d.city}`,
          })),
        },
      ]),
    ],
  };
}

export function RegionHubPage({ slug }: { slug: RegionHub["slug"] }) {
  const hub = regionHubs.find((h) => h.slug === slug)!;
  const rows = regionRows(hub);
  const s = regionSummary(hub, rows);
  const others = regionHubs.filter((h) => h.slug !== slug);
  const ins = regionInsights(rows);
  const cheapCity = [...ins.grid].sort((a, b) => Math.min(...a.months) - Math.min(...b.months))[0]!;
  const topDay = ins.days[0];
  const smallest = ins.premium[0]!;
  const biggest = ins.premium.at(-1)!;
  const faqs = [
    {
      q: `What is the cheapest month to fly to ${hub.name} from the US?`,
      a: `${s.cheapestMonth}. It was the cheapest month on ${s.cheapestCount} of the ${s.routes} US routes we compared, across ${s.cities} cities. ${s.priciestMonth} was the most expensive on ${s.priciestCount} of ${s.routes}.`,
    },
    {
      q: `Which city in ${hub.name} is cheapest to fly to from the US?`,
      a: `${cheapCity.d.city} had the lowest monthly median across its US routes: ${usd(Math.min(...cheapCity.months))} round trip in ${MONTHS[cheapCity.months.indexOf(Math.min(...cheapCity.months))]}. The cheapest single route we found was ${s.best.lowFrom} to ${s.best.d.city} in ${s.best.lowMonth}, at a ${usd(s.best.low)} median.`,
    },
    {
      q: `How much more does it cost to fly to ${hub.name} in peak season?`,
      a: `It depends on the city. The gap between the cheapest and most expensive month ranged from ${smallest.pct}% (${smallest.d.city}) to ${biggest.pct}% (${biggest.d.city}), using monthly median fares.`,
    },
    ...(topDay
      ? [{
          q: `What day of the week is cheapest to fly to ${hub.name}?`,
          a: `${topDay.day} was the cheapest departure day on ${topDay.n} of the ${ins.routes} routes we track. It varies by route, so compare a few dates when you search.`,
        }]
      : []),
  ];

  return (
    <PageShell
      eyebrow="Explore cheap flights by region"
      title={`Cheap Flights to ${hub.name}`}
      crumb={hub.name}
      parents={[{ label: "Destinations", href: "/destinations" }]}
      subtitle={`When to fly from the US to ${hub.name} for less, city by city, from 12 months of fare data.`}
      search={<FlightSearchBar />}
    >
      <div className="space-y-8">
        <Card>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
            <TrendingDown className="size-5 text-gold" aria-hidden /> Quick answer
          </h2>
          <p className="mt-2 text-foreground/90">{s.text}</p>
          <p className="mt-2 text-xs text-muted-foreground">Fares last checked {s.checked}. Prices change daily; search for live fares.</p>
        </Card>

        <section>
          <SectionTitle>Cheapest month by city</SectionTitle>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Cheapest month</th>
                  <th className="px-4 py-3">Most expensive</th>
                  <th className="px-4 py-3">Lowest monthly median</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.d.slug} className="border-t border-border">
                    <td className="px-4 py-3 font-semibold">
                      <Link to="/destinations/$slug" params={{ slug: r.d.slug }} className="text-primary hover:underline">
                        {r.d.city}
                      </Link>
                      <span className="block text-xs font-normal text-muted-foreground">{r.d.country}</span>
                    </td>
                    <td className="px-4 py-3">
                      {r.cheapestMonth}
                      <span className="block text-xs text-muted-foreground">{r.cheapestCount} of {r.routes} US routes</span>
                    </td>
                    <td className="px-4 py-3">
                      {r.priciestMonth}
                      <span className="block text-xs text-muted-foreground">{r.priciestCount} of {r.routes} US routes</span>
                    </td>
                    <td className="px-4 py-3">
                      {usd(r.low)}
                      <span className="block text-xs text-muted-foreground">from {r.lowFrom}, {r.lowMonth}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Median round-trip economy fares per person by month (taxes incl.) from major US cities. "Lowest monthly median" is the cheapest
            single month on any one route, not a price you are guaranteed to find.
          </p>
        </section>

        <section>
          <SectionTitle>Month-by-month fares to {hub.name}</SectionTitle>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[760px] text-right text-xs">
              <thead className="bg-secondary/60 uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-3 py-3 text-left">City</th>
                  {MONTHS.map((m) => <th key={m} className="px-2 py-3">{m.slice(0, 3)}</th>)}
                </tr>
              </thead>
              <tbody>
                {ins.grid.map(({ d, months }) => {
                  const lo = Math.min(...months);
                  const hi = Math.max(...months);
                  return (
                    <tr key={d.slug} className="border-t border-border">
                      <th scope="row" className="px-3 py-2 text-left font-semibold">
                        <Link to="/destinations/$slug" params={{ slug: d.slug }} className="text-primary hover:underline">{d.city}</Link>
                      </th>
                      {months.map((v, i) => (
                        <td
                          key={MONTHS[i]}
                          className={`px-2 py-2 tabular-nums ${v === lo ? "bg-emerald-100 font-bold text-emerald-900" : v === hi ? "bg-rose-100 font-bold text-rose-900" : ""}`}
                        >
                          {usd(v)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Median round-trip economy fare for each month, taken across all the US routes we track to that city. Green is the
            cheapest month, red the most expensive.
          </p>
        </section>

        <section>
          <SectionTitle>Cheapest city in {hub.name} from your US airport</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ins.bestFor.map((b) => (
              <Card key={b.origin}>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">From {b.origin}</p>
                <p className="mt-1 font-display text-lg font-semibold text-navy">
                  <Link to="/destinations/$slug" params={{ slug: b.d.slug }} className="hover:underline">{b.d.city}</Link>
                </p>
                <p className="text-sm text-foreground/80">{usd(b.v)} median round trip in {b.m}</p>
              </Card>
            ))}
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-3 py-3">From</th>
                  {ins.grid.map(({ d }) => <th key={d.slug} className="px-3 py-3">{d.city}</th>)}
                </tr>
              </thead>
              <tbody>
                {ins.origins.map((o) => (
                  <tr key={o} className="border-t border-border">
                    <th scope="row" className="px-3 py-2 font-semibold">{o}</th>
                    {ins.grid.map(({ d }) => {
                      const c = ins.matrix[o]?.[d.slug];
                      return (
                        <td key={d.slug} className="px-3 py-2 tabular-nums">
                          {c ? (
                            <>
                              {usd(c.v)}
                              {c.nonstop && <span className="ml-1 text-xs font-semibold text-emerald-700" title="Nonstop flights on this route">nonstop</span>}
                              <span className="block text-xs text-muted-foreground">{c.m.slice(0, 3)}</span>
                            </>
                          ) : (
                            <span className="text-muted-foreground">–</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Lowest monthly median round-trip fare per person on each route (taxes incl.), and the month it falls in. "nonstop" means nonstop flights
            operate on that route; no label means our fare data did not list one. The cheapest fares are often one-stop. A dash means we don't track that route yet.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="font-display text-lg font-bold text-navy">How much more the peak month costs</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {ins.premium.map((p) => (
                <li key={p.d.slug} className="flex flex-wrap justify-between gap-2 border-b border-border pb-2 last:border-0">
                  <span className="font-semibold">{p.d.city}</span>
                  <span className="text-foreground/80">
                    {p.peakM} {usd(p.peak)} vs {p.cheapM} {usd(p.cheap)}: <strong>+{p.pct}%</strong>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">Monthly medians from the table above.</p>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-bold text-navy">Patterns across {ins.routes} routes</h2>
            <p className="mt-3 text-sm font-semibold">Cheapest day to depart</p>
            <ul className="mt-1 flex flex-wrap gap-2 text-sm">
              {ins.days.map((x) => (
                <li key={x.day} className="rounded-full bg-secondary px-3 py-1">{x.day}: {x.n} of {ins.routes}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold">Airlines most often among the cheapest options</p>
            <ul className="mt-1 flex flex-wrap gap-2 text-sm">
              {ins.airlines.map((a) => (
                <li key={a.name} className="rounded-full bg-secondary px-3 py-1">{a.name}: {a.n} routes</li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              Nonstop flights operate on <strong>{ins.nonstopRoutes} of {ins.routes}</strong> routes we track.
            </p>
          </Card>
        </section>

        <section>
          <SectionTitle>Questions about flights to {hub.name}</SectionTitle>
          <div className="space-y-3">
            {faqs.map((f) => (
              <Card key={f.q}>
                <h3 className="font-display text-base font-bold text-navy">{f.q}</h3>
                <p className="mt-1 text-sm text-foreground/90">{f.a}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>Destination guides</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map(({ d, cheapestMonth }) => (
              <Link
                key={d.slug}
                to="/destinations/$slug"
                params={{ slug: d.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:-translate-y-0.5 hover:shadow-lux"
              >
                <div className="relative aspect-[16/9] bg-linear-to-br from-navy to-navy-soft">
                  {d.photo ? (
                    <img
                      src={destinationPhotoUrl(d.photo, 640, 360)}
                      alt={d.photoAlt ?? `${d.city}, ${d.country}`}
                      loading="lazy"
                      width={640}
                      height={360}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center font-display text-4xl font-bold text-white/90">{d.code}</span>
                  )}
                </div>
                <div className="p-5">
                  <p className="font-display text-xl font-semibold text-navy">Flights to {d.city}</p>
                  <p className="text-xs text-muted-foreground">{d.country} · {d.airports.map((a) => a.code).join(" · ")}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-foreground/80">
                    <CalendarDays className="size-4 text-gold" aria-hidden /> Usually cheapest in {cheapestMonth}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read the guide <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Card>
          <h2 className="font-display text-lg font-bold text-navy">Tips for flying to {hub.name}</h2>
          <div className="mt-2 space-y-3 text-foreground/90">
            {hub.context.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <p className="mt-4 text-sm">
            Need help with a multi-city or group trip? Call{" "}
            <a href={`tel:${PHONE_TEL}`} className="font-semibold text-primary hover:underline">{PHONE_DISPLAY}</a>, 24/7.
          </p>
        </Card>

        <p className="text-sm">
          More regions:{" "}
          {others.map((h) => (
            <Link key={h.slug} to={`/destinations/${h.slug}` as "/destinations/europe"} className="font-semibold text-primary hover:underline">
              {h.name}
            </Link>
          ))}{" "}
          · <Link to="/destinations" className="font-semibold text-primary hover:underline">All destinations</Link>
        </p>
      </div>
    </PageShell>
  );
}
