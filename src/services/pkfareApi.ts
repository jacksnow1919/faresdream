/**
 * Client-side flight search service.
 * All flight API traffic happens server-side through the `searchOneProvider` server
 * function, so API keys are never exposed to the browser.
 */
import { searchOneProvider } from "@/lib/pkfare.functions";
import { readSharedCache } from "@/lib/shared-fare-cache.functions";
import type { ProviderAnswer, ProviderKey } from "@/lib/flight-providers";
import type { PkfareSearchQuery } from "@/lib/pkfare-types";

export type * from "@/lib/pkfare-types";

/** Asks one flight API through the secure backend. A failed API answers with status "error". */
export async function searchFlights(
  provider: ProviderKey,
  query: PkfareSearchQuery,
  searchId: string,
): Promise<ProviderAnswer> {
  return searchOneProvider({
    data: {
      provider,
      searchId,
      origin: query.origin,
      destination: query.destination,
      departDate: query.departDate,
      ...(query.returnDate ? { returnDate: query.returnDate } : {}),
      adults: query.adults ?? 1,
      children: query.children ?? 0,
      infants: query.infants ?? 0,
      cabinClass: query.cabinClass ?? "Business",
      currency: query.currency ?? "USD",
      solutions: query.solutions ?? 20,
      ...(query.airline ? { airline: query.airline } : {}),
    },
  });
}

const SHARED_OFF_KEY = "faresdream:shared-cache-off";

/**
 * EazAir's shared fare cache for this search (shared-fare-cache.functions.ts),
 * asked first. Null means: run the live search on every API as usual.
 */
export async function readSharedFares(query: PkfareSearchQuery) {
  try {
    const answer = await readSharedCache({
      data: {
        origin: query.origin,
        destination: query.destination,
        departDate: query.departDate,
        ...(query.returnDate ? { returnDate: query.returnDate } : {}),
        adults: query.adults ?? 1,
        children: query.children ?? 0,
        infants: query.infants ?? 0,
        cabinClass: query.cabinClass ?? "Business",
        currency: query.currency ?? "USD",
        ...(query.airline ? { airline: query.airline } : {}),
      },
    });
    if (answer && "off" in answer) {
      // Switched off on the server: don't ask again during this visit.
      try {
        window.sessionStorage.setItem(SHARED_OFF_KEY, "1");
      } catch {
        /* private mode: ask again next time, harmless */
      }
      return null;
    }
    return answer;
  } catch {
    return null;
  }
}

/** False once the server said the shared cache is off, for the rest of the visit. */
export function sharedCacheMaybeOn(): boolean {
  try {
    return window.sessionStorage.getItem(SHARED_OFF_KEY) !== "1";
  } catch {
    return true;
  }
}
