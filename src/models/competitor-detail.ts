import type { IconRef, Insight } from "./overview";

/**
 * One competitor's page: the header and what was read for this rival. Anything that was not read is
 * null or an empty list, and the page says so plainly instead of guessing.
 */

/** A share of this rival's ads: "Video", 11 of 16. `share` is 0..1 of `of`. */
export type CompetitorShare = { label: string; count: number | null; of: number | null; share: number | null; detail: string | null };

export type CompetitorStoredAd = {
  id: string;
  text: string;
  /** "Video", "Carousel", "Image" or the profile's own format name. */
  format: string;
  cta: string | null;
  link: string | null;
  imageUrl: string | null;
  started: string | null;
  libraryUrl: string | null;
};

export type CompetitorDetailModel = {
  name: string;
  icon: IconRef;
  /** One line on what they sell. */
  description: string;
  backHref: string;
  libraryUrl: string;
  site: { href: string; label: string } | null;

  /** Live US Meta ads. Null when not counted. */
  liveAds: number | null;
  approximate: boolean;
  /** Live ads across every rival in this scan, and this rival's place by live ads (1 is the most). */
  totalAds: number;
  rank: number | null;
  rivals: number;
  /** The review score out of 5, and how many reviews it is from. */
  score: number | null;
  reviewCount: number | null;
  reviewSource: string | null;

  /** What the stored ads were read for. `read` is how many ads were read. */
  ads: {
    read: number | null;
    /** Static, video and carousel shares of the ads read. Empty when not read. */
    media: CompetitorShare[];
    /** Lines repeated across the ads read: "Premium is 40% off through Dec 6", 11 of 16. */
    repeats: CompetitorShare[];
    ctas: CompetitorShare[];
    destinations: CompetitorShare[];
    /** Creator or partner pages that run their ads, with a link when one was stored, and their own profile picture when one was found. */
    creators: Array<{ name: string; detail: string | null; href: string | null; imageUrl: string | null }>;
    /** The ads stored for this rival: words, format, and a picture when one was kept. */
    stored: CompetitorStoredAd[];
    /** Why no ad was read, when none was. */
    note: string | null;
  };

  /** Short facts: who they speak to, whose page runs the ads, how it works. Values say "Not read" when so. */
  glance: Array<{ label: string; value: string; read: boolean }>;

  /** Findings from the report that name this rival. */
  findings: { ads: Insight[]; reviews: Insight[]; fails: Insight[] };
  /** The other rivals in the scan, which a finding may name too. */
  peers: Array<{ name: string; icon: IconRef; href: string }>;
  /** The brand the report is for, as its findings call it. */
  ownName: string;

  reviews: {
    /** What buyers like and dislike, one sentence each, from the stored summaries. */
    likes: string[];
    dislikes: string[];
    /** Star split when it was stored: "5 stars", 62%. */
    stars: CompetitorShare[];
    sources: Array<{ label: string; href: string | null }>;
    /** What was found where their reviews should be, when the source was opened and had none. */
    none: string | null;
    /** Who the ads should aim at, from the reviews, when it was stored. */
    aim: string | null;
    note: string | null;
  };
};
