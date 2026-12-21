/**
 * The size of each catalog format's example picture, so a page can show it at its own ratio. The pictures in
 * public/format-ads are neutral stand-ins at the sizes of the real examples.
 */

export type AssetCut = {
  /** The picture's size, in pixels. */
  width: number;
  height: number;
  /** Shares (0–100) of the picture to cut from each side, so only the ad is left. */
  top: number;
  right: number;
  bottom: number;
  left: number;
};

const BASE = "/format-ads/";

/* [width, height] of each picture, keyed by format id. */
const SIZES: Record<string, [number, number]> = {
  "partnership-ads": [480, 600],
  "personal-history-yappers": [506, 900],
  "founders-content": [506, 900],
  "authority-angle": [506, 900],
  "educational-breakdowns": [506, 900],
  "green-screen-commentary": [506, 900],
  "amateur-investigation": [506, 900],
  "love-letter": [506, 900],
  "tt-reels-format": [506, 900],
  "static-callout-ads": [480, 600],
  "lofi-creator-statics": [720, 900],
  "comment-reply-ads": [506, 900],
  "transformations-comparison": [335, 600],
  "before-after": [338, 600],
  "progression": [600, 600],
  "challenging-beliefs": [600, 600],
  "objection-handling": [460, 600],
  "easy-3-step": [900, 900],
  "five-questions-listicle": [338, 600],
  "chapter-you-never-met": [338, 600],
  "soft-regret": [480, 600],
  "gift-living-timeline": [334, 600],
  "david-goliath": [474, 600],
  "conversation-ads": [338, 600],
  "us-vs-them": [483, 600],
  "reddit-x-posts": [600, 600],
  "headline-ads": [338, 600],
  "founders-letter-static": [480, 600],
  "educational-infographic": [600, 600],
  "mood-board": [480, 600],
  "callout-iterations": [335, 600],
  "hot-girl-ig-stories": [338, 600],
  "tiktok-love-letter-variants": [600, 600],
  "reel-short-ads": [500, 889],
  "egc": [600, 600],
  "catalog-dpa": [600, 600],
  "statistics": [600, 600],
  "grid-statics": [338, 600],
  "duet-stitch": [506, 900],
  "vsl-lite": [900, 900],
  "ai-animation": [506, 900],
  "ai-avatar": [506, 900],
  "celebrity": [338, 600],
  "warehouse-bts": [506, 900],
  "street-interviews": [506, 900],
  "asmr": [506, 900],
  "regular-ugc": [900, 900],
  "carousel": [848, 600],
  "text-only-dying": [480, 600],
  "skip-pile": [338, 600],
};

/** The size of a catalog picture (with nothing cut), or null for a picture that is not in the table. */
export function assetCut(imageUrl: string | null | undefined): AssetCut | null {
  if (!imageUrl?.startsWith(BASE) || !imageUrl.endsWith(".jpg")) return null;
  const row = SIZES[imageUrl.slice(BASE.length, -".jpg".length)];
  if (!row) return null;
  const [width, height] = row;
  return { width, height, top: 0, right: 0, bottom: 0, left: 0 };
}

/** The ad's own width over its height, once cut. */
export function assetRatio(cut: AssetCut): number {
  return (cut.width * (100 - cut.left - cut.right)) / (cut.height * (100 - cut.top - cut.bottom));
}
