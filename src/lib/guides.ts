/**
 * Travel guides for /guides/$slug. Every number here must come from a named, dated source
 * listed in `sources`, and the page shows those sources. Update `updated` when the data changes.
 */

import { usaGuides } from "@/lib/guides-usa";
import { cancunGuide } from "@/lib/guides-cancun";
import { puertoRicoGuide } from "@/lib/guides-puerto-rico";
import { miamiGuide } from "@/lib/guides-miami";
import { batch4Guides } from "@/lib/guides-batch4";
import { batch5Guides } from "@/lib/guides-batch5";
import { batch6Guides } from "@/lib/guides-batch6";
import { indiaGuide } from "@/lib/guides-india";
import { philippinesGuide } from "@/lib/guides-philippines";
import { dubaiGuide } from "@/lib/guides-dubai";
import { parisGuide } from "@/lib/guides-paris";
import { londonGuide } from "@/lib/guides-london";
import { tokyoGuide } from "@/lib/guides-tokyo";
import { singaporeGuide } from "@/lib/guides-singapore";
import { istanbulGuide } from "@/lib/guides-istanbul";
import { romeGuide } from "@/lib/guides-rome";
import { mexicoCityGuide } from "@/lib/guides-mexico-city";
import { puntaCanaGuide } from "@/lib/guides-punta-cana";
import { athensGuide } from "@/lib/guides-athens";
import { lisbonGuide } from "@/lib/guides-lisbon";
import { telAvivGuide } from "@/lib/guides-tel-aviv";
import { cairoGuide } from "@/lib/guides-cairo";
// New guides - December 2026
import { montegoBayGuide } from "@/lib/guides-montego-bay";
import { costaRicaGuide } from "@/lib/guides-costa-rica";
import { vietnamGuide } from "@/lib/guides-vietnam";
import { kenyaGuide } from "@/lib/guides-kenya";
import { jordanGuide } from "@/lib/guides-jordan";
import { guatemalaGuide } from "@/lib/guides-guatemala";
import { qatarGuide } from "@/lib/guides-qatar";
import { ethiopiaGuide } from "@/lib/guides-ethiopia";
import { batch7Guides } from "@/lib/guides-batch7";
import { emergencyIndiaGuide } from "@/lib/guides-emergency-india";
import { bookFlightsByPhoneGuide, areFlightsCheaperByPhoneGuide } from "@/lib/guides-phone-booking";
import { bereavementFlightsGuide } from "@/lib/guides-bereavement";
import { consolidatorFaresGuide } from "@/lib/guides-consolidator";
import { studentGuides } from "@/lib/guides-student";
import { businessClassGuides } from "@/lib/guides-business-class";
import { multiCityGuides } from "@/lib/guides-multi-city";

export type GuideSource = { label: string; url: string; checked: string };
export type GuideRouteRow = {
  route: string;
  /** Median round-trip fare by month, Jan..Dec (same source as the row). Drives the charts. */
  monthly?: number[];
  cheapestMonth: string;
  priciestMonths: string;
  typical: string;
  bookAhead: string;
  cheapestDay: string;
};
export type GuideSection = { id: string; heading: string; paragraphs: string[]; bullets?: string[] };

export type Guide = {
  slug: string;
  /** Hub grouping on /guides. */
  region: "USA" | "International";
  /** Header photo URL (free-licence stock) and its alt text. */
  photo?: string;
  photoAlt?: string;
  /** Destination IATA code: the page's "Search flights" buttons open the search with it filled in. */
  searchTo?: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string; // yyyy-mm-dd
  updated: string; // yyyy-mm-dd
  author: string;
  /** Optional short "About the author" box shown under the guide. */
  authorBio?: string;
  /** The 2-3 sentence direct answer shown in a box at the top. */
  answer: string;
  keyFacts: string[];
  table?: {
    caption: string;
    rows: GuideRouteRow[];
    note: string;
    /** Header for the "typical" column (default "Typical fare"). */
    typicalLabel?: string;
  };
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  sources: GuideSource[];
  related: { label: string; href: string }[];
};

const internationalGuides: Guide[] = [
  indiaGuide,
  philippinesGuide,
  dubaiGuide,
  parisGuide,
  londonGuide,
  tokyoGuide,
  singaporeGuide,
  istanbulGuide,
  romeGuide,
  mexicoCityGuide,
  puntaCanaGuide,
  athensGuide,
  lisbonGuide,
  telAvivGuide,
  cairoGuide,
  // New international guides - December 2026
  montegoBayGuide,
  costaRicaGuide,
  vietnamGuide,
  kenyaGuide,
  jordanGuide,
  guatemalaGuide,
  qatarGuide,
  ethiopiaGuide,
  emergencyIndiaGuide,
  // General guides (not destination-specific)
  bookFlightsByPhoneGuide,
  areFlightsCheaperByPhoneGuide,
  bereavementFlightsGuide,
  consolidatorFaresGuide,
];

/** USA guides first: the US is the main market. */
export const guides: Guide[] = [...usaGuides, miamiGuide, puertoRicoGuide, cancunGuide, ...batch4Guides, ...batch5Guides, ...batch6Guides, ...internationalGuides, ...batch7Guides, ...studentGuides, ...businessClassGuides, ...multiCityGuides];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
