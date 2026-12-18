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
  /** The 2–3 sentence direct answer shown in a box at the top. */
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
];

/** USA guides first: the US is the main market. */
export const guides: Guide[] = [...usaGuides, miamiGuide, puertoRicoGuide, cancunGuide, ...batch4Guides, ...batch5Guides, ...batch6Guides, ...internationalGuides];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
