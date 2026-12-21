import type { FormatTier } from "@/lib/ad-format-catalog";

type IconRef = { domain?: string | null; src?: string | null };

/**
 * The format page as a direction sees it: one format from the catalog (the ad's shape), rated for
 * this brand, with its concepts. A format can have any number of concepts; New concept writes
 * another, with its full script.
 */
export type FormatDetailModel = {
  links: { back: string };
  brandName: string;
  /** The brand's favicon, for the heading. */
  brandIcon?: { domain?: string | null; src?: string | null } | null;
  name: string;
  /** What the format is, in one plain sentence. Null when the catalog has none. */
  summary?: string | null;
  /** An example of the format from another brand. */
  image: string;
  /** Where the ad itself sits in `image` (a screenshot with the app or player round it); null when not measured. */
  imageCut: import("@/lib/format-assets").AssetCut | null;
  /** The tier, once: its id and its words ("Shoot first"). */
  tier: FormatTier;
  tierWords: string;
  /** Place among all formats for this brand, 1 is best. */
  rank: number;
  total: number;
  /** Why it has this tier, without the tier letter in front. */
  why: string;
  platforms: string[];
  funnels: string[];
  dos: string;
  donts: string;
  /** Stored rival ads whose property matches this format. */
  examplesNote: string;
  examples: Array<{ label: string; text: string | null; imageUrl: string | null; icon: IconRef | null; href: string | null }>;
  /** This brand's concepts in this format. */
  concepts: Array<{ id: string; title: string; idea: string; href: string }>;
  /** A new concept in this format. The demo cannot write one, and `failure` says so. */
  newConcept: { run: () => void; writing: boolean; failure: string | null };
  /** Other catalog formats that share a job with this one. */
  worksWith: Array<{ id: string; name: string; href: string; image: string }>;
};
