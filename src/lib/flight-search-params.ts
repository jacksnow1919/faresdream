export type FlightSearch = {
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string;
  airline: string;
  airlineCode?: string;
  flightNo: string;
  cabin: string;
  currency: string;
  price: string;
  baseFare?: string;
  taxes?: string;
  itineraryId?: string;
  /** Which flight API quoted the fare, for the staff who ticket it. */
  provider?: string;
  adults?: number;
  children?: number;
  infants?: number;
  /** True when the fare arrived from a meta-search deep link and must not be edited. */
  locked?: boolean;
  utm_source?: string;
  click_id?: string;
  promo_code?: string;
  discount_val?: string;
  discount_type?: string;
  discount_pct?: string;
  discount_amount?: string;
  original_price?: string;
  final_price?: string;
  /** EazAir saved itinerary id (meta_itineraries.id): checkout loads this trip's price. */
  flight_id?: string;
  /** "shared": the fare came from EazAir's shared cache; checkout re-checks it live. */
  src?: "shared";
  /** The supplier that produced a shared-cache fare. */
  prov?: SharedProvider;
  /** When a shared-cache fare was really checked (ISO). */
  ck?: string;
  /** The price shown before checkout's live check changed it. */
  was?: string;
  /** The cabin searched, for checkout's live check (never the supplier's cabin label). */
  cab?: SearchCabin;
  /** The supplier's net price per adult for a shared-cache fare (picks the fare brand). */
  net?: string;
  /**
   * A shared-cache fare's flights, so checkout's live check can find the same
   * ones again: 2-letter carrier, local clocks and stops on each leg.
   */
  carrier?: string;
  departTime?: string;
  arriveDate?: string;
  arriveTime?: string;
  stops?: string;
  retFlightNo?: string;
  retDepartTime?: string;
  retArriveDate?: string;
  retArriveTime?: string;
  retStops?: string;
};

export type SharedProvider = "pkfare" | "duffel" | "mcontent";
export type SearchCabin = "Economy" | "PremiumEconomy" | "Business" | "First";

/** A saved EazAir itinerary id; anything else in flight_id is dropped. */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
const CLOCK_RE = /^\d{1,2}:\d{2}$/;
const AMOUNT_RE = /^\d+(\.\d+)?$/;

const str = (v: unknown, fallback: string) => {
  if (typeof v === "number") return String(v);
  return typeof v === "string" && v.trim() !== "" ? v : fallback;
};

const num = (v: unknown, fallback: number) => {
  const n = typeof v === "number" ? v : Number(str(v, ""));
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

const CABIN_LABELS: Record<string, string> = {
  economy: "Economy",
  premium_economy: "Premium Economy",
  "premium economy": "Premium Economy",
  business: "Business",
  first: "First",
};

const cabinLabel = (raw: string) => CABIN_LABELS[raw.trim().toLowerCase()] ?? raw;

/** Accepts both the internal params and the meta-search deep-link aliases. */
export const parseFlightSearch = (search: Record<string, unknown>): FlightSearch => {
  const depart = str(search["departDate"], "") || str(search["depart"], "2026-08-19");
  const back = str(search["returnDate"], "") || str(search["return"], "");
  const clickId = str(search["click_id"], "");
  const utm = str(search["utm_source"], "");
  const code = str(search["airline"], "");
  const airlineName = str(search["airline_name"], "") || code || "Emirates";
  const flightNumber = str(search["flight_number"], "") || str(search["flightNo"], "");
  const baseFare = str(search["base_fare"], "");
  const taxes = str(search["taxes"], "");
  const itineraryId = str(search["itinerary_id"], "");
  const provider = str(search["provider"], "");

  return {
    origin: str(search["origin"], "JFK").toUpperCase(),
    destination: str(search["destination"], "MIA").toUpperCase(),
    departDate: depart,
    ...(back ? { returnDate: back } : {}),
    airline: airlineName,
    ...(code ? { airlineCode: code } : {}),
    flightNo: flightNumber || (code ? `${code} —` : "EK 204"),
    cabin: cabinLabel(str(search["cabin"], "Business")),
    currency: str(search["currency"], "USD").toUpperCase(),
    price: str(search["price"], "1289"),
    ...(baseFare ? { baseFare } : {}),
    ...(taxes ? { taxes } : {}),
    ...(itineraryId ? { itineraryId } : {}),
    ...(/^[a-z]{1,20}$/.test(provider) ? { provider } : {}),
    adults: num(search["adults"], 1),
    children: num(search["children"], 0),
    infants: num(search["infants"], 0),

    ...(clickId && utm ? { locked: true } : {}),
    ...(utm ? { utm_source: utm } : {}),
    ...(clickId ? { click_id: clickId } : {}),
    ...(str(search["promo_code"], "") ? { promo_code: str(search["promo_code"], "") } : {}),
    ...(str(search["discount_val"], "") ? { discount_val: str(search["discount_val"], "") } : {}),
    ...(str(search["discount_type"], "")
      ? { discount_type: str(search["discount_type"], "") }
      : {}),
    ...(str(search["discount_pct"], "") ? { discount_pct: str(search["discount_pct"], "") } : {}),
    ...(str(search["discount_amount"], "")
      ? { discount_amount: str(search["discount_amount"], "") }
      : {}),
    ...(str(search["original_price"], "")
      ? { original_price: str(search["original_price"], "") }
      : {}),
    ...(str(search["final_price"], "") ? { final_price: str(search["final_price"], "") } : {}),
    ...(UUID_RE.test(str(search["flight_id"], ""))
      ? { flight_id: str(search["flight_id"], "").toLowerCase() }
      : {}),
    ...sharedFareFields(search),
  };
};

/** Only well-formed values survive; a link someone edited can't smuggle anything else in. */
function sharedFareFields(search: Record<string, unknown>): Partial<FlightSearch> {
  const out: Partial<FlightSearch> = {};
  const keep = (key: keyof FlightSearch, re: RegExp) => {
    const v = str(search[key], "");
    if (re.test(v)) (out as Record<string, string>)[key] = v;
  };
  if (search["src"] === "shared") out.src = "shared";
  const prov = str(search["prov"], "");
  if (prov === "pkfare" || prov === "duffel" || prov === "mcontent") out.prov = prov;
  const cab = str(search["cab"], "");
  if (cab === "Economy" || cab === "PremiumEconomy" || cab === "Business" || cab === "First")
    out.cab = cab;
  keep("ck", /^\d{4}-\d{2}-\d{2}T[\d:.]+Z?$/);
  keep("was", AMOUNT_RE);
  keep("net", AMOUNT_RE);
  keep("carrier", /^[A-Za-z0-9]{2}$/);
  keep("departTime", CLOCK_RE);
  keep("arriveDate", YMD_RE);
  keep("arriveTime", CLOCK_RE);
  keep("stops", /^\d$/);
  keep("retFlightNo", /^[A-Za-z0-9 ]{1,12}$/);
  keep("retDepartTime", CLOCK_RE);
  keep("retArriveDate", YMD_RE);
  keep("retArriveTime", CLOCK_RE);
  keep("retStops", /^\d$/);
  return out;
}

export const currencySymbol = (c: string) =>
  ({ USD: "$", EUR: "€", GBP: "£", INR: "₹", AED: "AED " })[c.toUpperCase()] ?? `${c} `;

/** "2 adults, 1 child" for a booking's travellers. */
export const travellerText = (flight: FlightSearch) => {
  const adults = flight.adults ?? 1;
  const children = flight.children ?? 0;
  const infants = flight.infants ?? 0;
  return [
    `${adults} adult${adults > 1 ? "s" : ""}`,
    children > 0 ? `${children} child${children > 1 ? "ren" : ""}` : "",
    infants > 0 ? `${infants} infant${infants > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(", ");
};
