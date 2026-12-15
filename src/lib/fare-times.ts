/**
 * Supplier clocks as airport-local stamps, "YYYY-MM-DDTHH:MM:00", with no
 * zone and no conversion to UTC. Suppliers give each time in the local clock
 * of its own airport, and that's how EazAir compares them too.
 *
 * Ported to Faresdream from Way4Fly / Flyingscanner, 15 Dec 2026.
 */

/** "9:40" or "09:40:00" to "09:40"; "" when there's no clock. */
export function clockOf(time: string | null | undefined): string {
  const m = /^(\d{1,2}):(\d{2})/.exec((time ?? "").trim());
  if (!m) return "";
  return `${(m[1] ?? "").padStart(2, "0")}:${m[2] ?? "00"}`;
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Local departure stamp, or null without a real date. A missing clock reads as 00:00. */
export function departureIso(date: string | null | undefined, time: string | null | undefined) {
  const d = (date ?? "").trim();
  if (!DATE.test(d)) return null;
  return `${d}T${clockOf(time) || "00:00"}:00`;
}

/** Local arrival stamp, or null when the supplier sent no arrival date or clock. Never estimated. */
export function arrivalIso(date: string | null | undefined, time: string | null | undefined) {
  const d = (date ?? "").trim();
  const clock = clockOf(time);
  if (!DATE.test(d) || !clock) return null;
  return `${d}T${clock}:00`;
}
