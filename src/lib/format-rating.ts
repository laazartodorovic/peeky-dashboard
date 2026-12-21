/**
 * Rate the fixed fifty-format catalog for one product.
 * Video and static are properties of a format. They are not formats.
 * The rating is the only part that changes per product.
 */

import type { AdFormat, FormatTier } from "@/lib/ad-format-catalog";
import type { BrandFixture } from "@/lib/brands";

/** What was read about a brand's market, as far as the ratings need it. */
type Read = Pick<BrandFixture, "formats" | "sentences" | "briefs" | "scripts">;

type SeenMedia = {
  video: boolean;
  static: boolean;
  carousel: boolean;
  comment: boolean;
  ugc: boolean;
  partnership: boolean;
};

const TIER_ORDER: FormatTier[] = ["S", "A", "B", "C", "D"];

export function seenMedia(read: Read): SeenMedia {
  const names = new Set<string>(read.formats.map((format) => format.name));
  const about = read.sentences.join(" ");
  const words = [...read.briefs, ...read.scripts].map((line) => line.text).join(" ");
  return {
    video: names.has("Video") || /\bvideo\b/i.test(about),
    static: names.has("Image") || /\bstatic\b/i.test(about),
    carousel: names.has("Carousel"),
    comment: /\bcomment\b/i.test(words),
    ugc: /\bUGC\b/.test(about),
    partnership: /creator with|with creator|partnership/i.test(`${about} ${words}`),
  };
}

export function isVideoProperty(format: AdFormat): boolean {
  return format.platforms.some((platform) => platform === "video" || platform === "tiktok" || platform === "ig_reels");
}

export function isStaticProperty(format: AdFormat): boolean {
  return format.platforms.includes("static");
}

/**
 * The catalog stays the fifty names. Only the tier changes.
 * S is a format the stored ads already are, or the page's main output that matches a stored property.
 * A is a stored property the homepage also names, without that exact format in the ads.
 * B stays in the catalog when the specific format was not in the ads.
 * C is a carousel format when carousel was not stored.
 */
export function rateFormat(format: AdFormat, seen: SeenMedia): FormatTier {
  const video = isVideoProperty(format);
  const still = isStaticProperty(format);
  const carousel = format.platforms.includes("carousel");

  if (seen.comment && format.id === "comment-reply-ads") return "S";
  if (seen.static && format.id === "static-callout-ads") return "S";
  if (seen.video && (format.id === "tt-reels-format" || format.id === "reel-short-ads")) return "S";
  if (seen.ugc && seen.video && format.id === "regular-ugc") return "A";
  if (!seen.partnership && format.id === "partnership-ads") return "D";
  if (!seen.carousel && carousel) return "C";
  if (seen.static && still && !video) return "A";
  if (seen.video && seen.static && video && still) return "A";
  if (seen.video && video) return "B";
  if (seen.static && still) return "B";
  return "B";
}

/** The stored lines as one text. Notes quote a price or a channel from it and add nothing that is not there. */
export const ratingFacts = (read: Read): string => [...read.sentences, ...read.briefs.map((line) => line.text), ...read.scripts.map((line) => line.text)].join(" ");

/**
 * Why a format has its tier, in one plain sentence a buyer can read: what the ads we read in the
 * market already run, or what they leave out. It starts with the tier letter ("S. …"), which a page
 * may strip when the tier is already shown.
 */
export function ratingNote(format: AdFormat, seen: SeenMedia, facts = ""): string {
  const tier = rateFormat(format, seen);
  /* A real price only: "$12 a month", not "$0" or the comma after it */
  const price = [...facts.matchAll(/\$\d+(?:,\d{3})*(?:\.\d+)?(?:\s*\/\s*month|\s+a\s+month)?/gi)].map((match) => match[0]).find((value) => !/^\$0(?:\.0+)?$/.test(value));
  if (seen.comment && format.id === "comment-reply-ads") {
    return `${tier}. Ads in your market already ask viewers to comment.`;
  }
  if (format.id === "static-callout-ads" && seen.static) {
    if (price) return `${tier}. Pictures like this already run in your market, one of them priced at ${price}.`;
    if (/upgrade/i.test(facts)) return `${tier}. Pictures like this already run in your market, asking people to upgrade.`;
    return `${tier}. Pictures like this already run in your market.`;
  }
  if ((format.id === "tt-reels-format" || format.id === "reel-short-ads") && seen.video) {
    return /TikTok/i.test(facts) ? `${tier}. Short videos already run in your market, TikTok included.` : `${tier}. Short videos already run in your market.`;
  }
  if (format.id === "regular-ugc") {
    if (seen.ugc && seen.video) return `${tier}. Creator videos already run in your market.`;
    return `${tier}. No creator videos turned up in the ads we read.`;
  }
  if (tier === "A" && isStaticProperty(format) && !isVideoProperty(format)) {
    return `${tier}. Pictures already run in your market.`;
  }
  if (tier === "A") {
    return `${tier}. Videos and pictures already run in your market.`;
  }
  if (tier === "C") return `${tier}. No swipe cards turned up in the ads we read, so this can wait.`;
  if (tier === "D" || format.id === "partnership-ads") {
    return `${tier}. No creator partnerships turned up in the ads we read.`;
  }
  return `${tier}. Not in the ads we read. A fresh angle to try after the top ones.`;
}

function ratedOrder<T extends AdFormat>(formats: readonly T[], seen: SeenMedia): T[] {
  return [...formats].sort((left, right) => {
    const tier = TIER_ORDER.indexOf(rateFormat(left, seen)) - TIER_ORDER.indexOf(rateFormat(right, seen));
    return tier;
  });
}

export function ratingRank(format: AdFormat, formats: readonly AdFormat[], seen: SeenMedia): number {
  const index = ratedOrder(formats, seen).findIndex((item) => item.id === format.id);
  return index + 1;
}
