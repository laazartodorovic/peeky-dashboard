/**
 * What each screen is given to draw. The views in src/components fill these from the stored brand; the
 * screens in src/screens only decide how it looks. The detail pages' models are in ./models.
 */

import type { ReactNode } from "react";
import type { FormatFunnel, FormatPlatform, FormatStatus, FormatTier } from "@/lib/ad-format-catalog";

/** For <SiteIcon> (components/site-icon): the icon file that was found, and the site's host to fall back on. */
export type IconRef = { domain?: string | null; src?: string | null };

/**
 * Real proof behind a point, when it was stored. All optional.
 * Nothing here is invented: links come from the point's source, the ad copy from the stored ad library read.
 */
export type InsightEvidence = {
  /** Source pages, e.g. "Trustpilot", "US Ad Library". */
  links?: ReadonlyArray<{ href: string; label: string }>;
  /** Names of rivals the point mentions (match them against `competitors` for logos). */
  rivals?: string[];
  /** Verbatim stored ad copy that the point is about, and whose ad it is. */
  adQuote?: { text: string; from: string } | null;
};

export type Insight = { title: string; body: string; source: string; evidence?: InsightEvidence };

export type ShellModel = {
  homeHref: string;
  /** The brand the demo is on, and the others it holds. Null until this browser's storage is read. */
  brand: {
    label: string;
    icon: IconRef;
    detail: string;
    others: Array<{ label: string; icon: IconRef; detail: string; open: () => void }>;
  } | null;
  /** Overview, Brand, Formats, Concepts, in that order. */
  sections: Array<{ id: "overview" | "brand" | "formats" | "concepts"; label: string; href: string; current: boolean }>;
  competitors: Array<{ name: string; href: string; current: boolean; icon: IconRef }>;
  /** Whose demo it is, at the foot of the sidebar. */
  profile: { name: string; avatarUrl: string };
};

export type CompetitorRow = {
  name: string;
  href: string;
  icon: IconRef;
  /** Live US Meta ads. Null when not read. */
  count: number | null;
  approximate: boolean;
  /** Found with no live ads. */
  stopped: boolean;
  /** 0..1 against the biggest advertiser. */
  share: number;
  /** Review score out of 5 when checked, else null. */
  score: number | null;
  /** Opens what buyers said in the detail sheet. Null when no review was read. */
  openReview: (() => void) | null;
  /** Plain sentence for a tooltip. */
  countLine: string;
};

export type OverviewModel = {
  brandName: string;
  host: string | null;
  icon: IconRef;
  lede: string;
  /**
   * The advice in one line for a page heading, when the report wrote one: "{offer:answer 40–50% off}
   * with your Free plan…". {tone:words} marks a highlight (offer, fix or lead). Null otherwise.
   */
  headline?: string | null;
  working: Insight[];
  failing: Insight[];
  /** "Change in your offer" rows. Often empty. */
  offer: Insight[];
  open: (row: Insight) => void;
  openSummary: () => void;
  /** The full summary, to show inline: "What works" and "For <brand>", each a short paragraph. */
  summary: Array<{ heading: string; text: string }>;
  /** Biggest advertiser first. */
  competitors: CompetitorRow[];
  totals: {
    found: number;
    running: number;
    totalAds: number;
    /** e.g. "about 195". Null when nothing was counted. */
    averageLabel: string | null;
    /** Mean of the review scores that were checked. */
    averageScore: number | null;
  };
  /** Up to three concepts to make next, each under its format's example. */
  concepts: Array<{ id: string; href: string; title: string; text: string; formatName: string; imageUrl: string | null }>;
  /** The detail sheet. Render it once anywhere on the page. */
  sheet: ReactNode;
};

export type BrandModel = {
  brandName: string;
  host: string | null;
  icon: IconRef;
  /**
   * The brand in one line, read after "<name> is": "{lead:an AI writing partner} for {who:people
   * and teams}, {offer:free to start}." {tone:words} marks a highlight (lead, who or offer). Null
   * when none was written.
   */
  headline?: string | null;
  /** Eight fields: audience, platform, promise, proof, offer, cta, always, success. */
  fields: Array<{ id: string; label: string; hint: string; value: string }>;
};

export type FormatItem = {
  id: string;
  name: string;
  href: string;
  image: string;
  /** Where the ad itself sits in `image` (a screenshot with the app or player around it); null when not measured. */
  imageCut: import("@/lib/format-assets").AssetCut | null;
  tier: FormatTier;
  status: FormatStatus;
  /** What the format is, in one plain sentence. Null when the catalog has none. */
  summary: string | null;
  /** One line on why it has this tier for this brand. */
  note: string;
  /** How many concepts this brand has in the format. */
  concepts: number;
  platforms: readonly FormatPlatform[];
  funnels: readonly FormatFunnel[];
};

export type FormatsModel = {
  brandName: string;
  /** The brand's favicon, for the heading. */
  icon?: IconRef;
  /** All fifty, best tier first. Filter them in the direction however suits the layout. */
  formats: FormatItem[];
  tiers: ReadonlyArray<{ id: FormatTier; label: string }>;
  platforms: ReadonlyArray<{ id: FormatPlatform; label: string }>;
  funnels: ReadonlyArray<{ id: FormatFunnel; label: string }>;
};

export type ConceptItem = {
  id: string;
  href: string;
  title: string;
  hook: string | null;
  formatId: string;
  formatName: string;
  image: string | null;
  /** 1 easy, 2 medium, 3 heavy. */
  effort: 1 | 2 | 3;
  /** Short text to show as-is, e.g. "Medium effort" or "1 version". */
  effortLabel: string;
  platforms: string | null;
  funnel: string | null;
  /** Where the ad itself sits in `image` (the screenshot around it cut away); null when not measured. */
  imageCut?: import("@/lib/format-assets").AssetCut | null;
};

export type ConceptsModel = {
  brandName: string;
  /** The brand's favicon, for the heading. */
  icon?: IconRef;
  concepts: ConceptItem[];
};

/**
 * A detail sheet's content: a finding, a review, or the full summary. The dialog itself stays shared
 * (it opens, closes on Escape or a click outside); a direction that draws the content gets the
 * dialog with the class "dir-sheet" to place and style.
 */
export type SheetModel = {
  title: string;
  /** What it opens from: a finding that works or fails, a change in the offer, one rival's reviews, or the full summary. */
  kind: "works" | "fails" | "offer" | "review" | "summary";
  /** Sections; most sheets have one without a heading. Each section's text comes split into points, and whole. */
  blocks: Array<{ heading: string | null; points: string[]; text: string }>;
  links: ReadonlyArray<{ href: string; label: string }>;
  /** Where the point comes from when there is no link to it ("Trustpilot"). Null otherwise. */
  note: string | null;
  /** The rivals with their icons, to find them in the text, and what the scan knows of each. */
  rivals: ReadonlyArray<{ name: string; icon: IconRef } & Partial<Pick<CompetitorRow, "href" | "count" | "score" | "openReview">>>;
  /** The brand itself: findings name it beside its rivals. */
  own: { name: string; icon: IconRef } | null;
  /** A stored ad line the finding rests on, word for word, with that ad's own picture when the library still shows it. */
  quote: { text: string; from: string; imageUrl: string | null } | null;
  /** The concept that starts from this finding, or from the ad quoted here. */
  concept: OverviewModel["concepts"][number] | null;
  close: () => void;
};
