/** The fifty ad formats from the format catalog. Ranking is not stored here. */

export const FORMAT_TIERS = [
  { id: "S", label: "S · shoot first" },
  { id: "A", label: "A · strong" },
  { id: "B", label: "B · supporting" },
  { id: "C", label: "C · situational" },
  { id: "D", label: "D/F · avoid" },
] as const;

export type FormatTier = (typeof FORMAT_TIERS)[number]["id"];

export const FORMAT_PLATFORMS = [
  { id: "meta", label: "Meta" },
  { id: "tiktok", label: "TikTok" },
  { id: "ig_reels", label: "IG Reels" },
  { id: "spark", label: "Spark" },
  { id: "static", label: "Static" },
  { id: "video", label: "Video" },
  { id: "carousel", label: "Carousel" },
] as const;

export type FormatPlatform = (typeof FORMAT_PLATFORMS)[number]["id"];

export const FORMAT_FUNNELS = [
  { id: "top", label: "Top of funnel" },
  { id: "mid", label: "Mid" },
  { id: "retarget", label: "Retarget" },
  { id: "sales", label: "Sales window" },
] as const;

export type FormatFunnel = (typeof FORMAT_FUNNELS)[number]["id"];

export const FORMAT_STATUSES = [
  { id: "candidate", label: "Candidate" },
  { id: "in_test", label: "In test" },
  { id: "winner", label: "Winner" },
  { id: "killed", label: "Killed" },
] as const;

export type FormatStatus = (typeof FORMAT_STATUSES)[number]["id"];

export type AdFormat = {
  id: string;
  name: string;
  image: string;
  platforms: readonly FormatPlatform[];
  /** Catalog group from the format list. Not a score for a pasted product. */
  group: FormatTier;
  /** Where this format sits in a funnel. Shared catalog structure, not a brand sentence. */
  funnels: readonly FormatFunnel[];
  /** Other catalog format ids that share a job with this one. */
  worksWith: readonly string[];
};

const UNGROUPED = [
  { id: "partnership-ads", name: "Partnership ads (creators with parents)", image: "/format-ads/partnership-ads.jpg", platforms: ["meta", "spark", "video"] },
  { id: "personal-history-yappers", name: "Personal history yappers", image: "/format-ads/personal-history-yappers.jpg", platforms: ["video", "tiktok"] },
  { id: "founders-content", name: "Founders’ content", image: "/format-ads/founders-content.jpg", platforms: ["video"] },
  { id: "authority-angle", name: "Authority angle", image: "/format-ads/authority-angle.jpg", platforms: ["video"] },
  { id: "educational-breakdowns", name: "Educational breakdowns", image: "/format-ads/educational-breakdowns.jpg", platforms: ["video"] },
  { id: "green-screen-commentary", name: "Green screen commentary", image: "/format-ads/green-screen-commentary.jpg", platforms: ["video"] },
  { id: "amateur-investigation", name: "Amateur investigation / investigative", image: "/format-ads/amateur-investigation.jpg", platforms: ["video"] },
  { id: "love-letter", name: "Love letter", image: "/format-ads/love-letter.jpg", platforms: ["video"] },
  { id: "tt-reels-format", name: "TT / Reels format", image: "/format-ads/tt-reels-format.jpg", platforms: ["tiktok", "ig_reels", "video"] },
  { id: "static-callout-ads", name: "Static callout ads", image: "/format-ads/static-callout-ads.jpg", platforms: ["static", "meta"] },
  { id: "lofi-creator-statics", name: "Lo-fi creator statics", image: "/format-ads/lofi-creator-statics.jpg", platforms: ["static", "ig_reels"] },
  { id: "comment-reply-ads", name: "Comment reply ads", image: "/format-ads/comment-reply-ads.jpg", platforms: ["video", "tiktok"] },
  { id: "transformations-comparison", name: "Transformations + comparison", image: "/format-ads/transformations-comparison.jpg", platforms: ["video"] },
  { id: "before-after", name: "Before / After", image: "/format-ads/before-after.jpg", platforms: ["video", "static"] },
  { id: "progression", name: "Progression", image: "/format-ads/progression.jpg", platforms: ["video"] },
  { id: "challenging-beliefs", name: "Challenging beliefs", image: "/format-ads/challenging-beliefs.jpg", platforms: ["video"] },
  { id: "objection-handling", name: "Objection-handling", image: "/format-ads/objection-handling.jpg", platforms: ["video"] },
  { id: "easy-3-step", name: "Easy 3-step / mechanism", image: "/format-ads/easy-3-step.jpg", platforms: ["video"] },
  { id: "five-questions-listicle", name: "Five questions listicle (video)", image: "/format-ads/five-questions-listicle.jpg", platforms: ["video"] },
  { id: "chapter-you-never-met", name: "Chapter you never met", image: "/format-ads/chapter-you-never-met.jpg", platforms: ["video"] },
  { id: "soft-regret", name: "Soft regret / blank journal", image: "/format-ads/soft-regret.jpg", platforms: ["video"] },
  { id: "gift-living-timeline", name: "Gift a living timeline", image: "/format-ads/gift-living-timeline.jpg", platforms: ["static", "video"] },
  { id: "david-goliath", name: "David & Goliath", image: "/format-ads/david-goliath.jpg", platforms: ["video"] },
  { id: "conversation-ads", name: "Conversation ads", image: "/format-ads/conversation-ads.jpg", platforms: ["video"] },
  { id: "us-vs-them", name: "Us vs them", image: "/format-ads/us-vs-them.jpg", platforms: ["video"] },
  { id: "reddit-x-posts", name: "Reddit / X posts & comments", image: "/format-ads/reddit-x-posts.jpg", platforms: ["static"] },
  { id: "headline-ads", name: "Headline ads", image: "/format-ads/headline-ads.jpg", platforms: ["static"] },
  { id: "founders-letter-static", name: "Founder’s letter static", image: "/format-ads/founders-letter-static.jpg", platforms: ["static"] },
  { id: "educational-infographic", name: "Educational infographic", image: "/format-ads/educational-infographic.jpg", platforms: ["static"] },
  { id: "mood-board", name: "Mood board", image: "/format-ads/mood-board.jpg", platforms: ["static"] },
  { id: "callout-iterations", name: "Callout iterations", image: "/format-ads/callout-iterations.jpg", platforms: ["static"] },
  { id: "hot-girl-ig-stories", name: "Hot-girl IG Stories style", image: "/format-ads/hot-girl-ig-stories.jpg", platforms: ["static", "ig_reels"] },
  { id: "tiktok-love-letter-variants", name: "TikTok love-letter variants", image: "/format-ads/tiktok-love-letter-variants.jpg", platforms: ["tiktok", "video"] },
  { id: "reel-short-ads", name: "Reel short ads", image: "/format-ads/reel-short-ads.jpg", platforms: ["ig_reels", "tiktok", "video"] },
  { id: "egc", name: "EGC", image: "/format-ads/egc.jpg", platforms: ["video"] },
  { id: "catalog-dpa", name: "Catalog / DPA-style", image: "/format-ads/catalog-dpa.jpg", platforms: ["static", "carousel"] },
  { id: "statistics", name: "Statistics", image: "/format-ads/statistics.jpg", platforms: ["static"] },
  { id: "grid-statics", name: "Grid statics", image: "/format-ads/grid-statics.jpg", platforms: ["static"] },
  { id: "duet-stitch", name: "Duet / stitch-style", image: "/format-ads/duet-stitch.jpg", platforms: ["tiktok", "video"] },
  { id: "vsl-lite", name: "VSL-lite", image: "/format-ads/vsl-lite.jpg", platforms: ["video"] },
  { id: "ai-animation", name: "AI animation ads", image: "/format-ads/ai-animation.jpg", platforms: ["video"] },
  { id: "ai-avatar", name: "AI avatar ads", image: "/format-ads/ai-avatar.jpg", platforms: ["video"] },
  { id: "celebrity", name: "Celebrity", image: "/format-ads/celebrity.jpg", platforms: ["video"] },
  { id: "warehouse-bts", name: "Warehouse / BTS ops", image: "/format-ads/warehouse-bts.jpg", platforms: ["video"] },
  { id: "street-interviews", name: "Street interviews", image: "/format-ads/street-interviews.jpg", platforms: ["video"] },
  { id: "asmr", name: "ASMR", image: "/format-ads/asmr.jpg", platforms: ["video"] },
  { id: "regular-ugc", name: "Regular problem→solution UGC", image: "/format-ads/regular-ugc.jpg", platforms: ["video"] },
  { id: "carousel", name: "Carousel", image: "/format-ads/carousel.jpg", platforms: ["carousel", "static"] },
  { id: "text-only-dying", name: "Text-only / listicle statics / breaking news / AI billboard", image: "/format-ads/text-only-dying.jpg", platforms: ["static"] },
  { id: "skip-pile", name: "Press · podcast studio · notes/UX · generic testimonial statics · GRWM/DITL · hard death-legacy cold", image: "/format-ads/skip-pile.jpg", platforms: ["video", "static"] },
] as const;

function groupAt(index: number): FormatTier {
  if (index < 8) return "S";
  if (index < 25) return "A";
  if (index < 40) return "B";
  if (index < 48) return "C";
  return "D";
}

const FUNNEL: Record<string, readonly FormatFunnel[]> = {
  "partnership-ads": ["top", "mid"],
  "personal-history-yappers": ["top", "mid"],
  "founders-content": ["top", "mid"],
  "authority-angle": ["top", "mid"],
  "educational-breakdowns": ["top", "mid"],
  "green-screen-commentary": ["top", "mid"],
  "amateur-investigation": ["top", "mid"],
  "love-letter": ["top", "mid", "retarget"],
  "tt-reels-format": ["top"],
  "static-callout-ads": ["top", "mid"],
  "lofi-creator-statics": ["top", "mid"],
  "comment-reply-ads": ["top", "mid"],
  "transformations-comparison": ["top", "mid"],
  "before-after": ["top", "mid"],
  progression: ["mid", "retarget"],
  "challenging-beliefs": ["top", "mid"],
  "objection-handling": ["mid", "retarget", "sales"],
  "easy-3-step": ["top", "mid"],
  "five-questions-listicle": ["top"],
  "chapter-you-never-met": ["top", "mid"],
  "soft-regret": ["top"],
  "gift-living-timeline": ["top", "sales"],
  "david-goliath": ["top", "mid"],
  "conversation-ads": ["top", "mid"],
  "us-vs-them": ["mid"],
  "reddit-x-posts": ["top", "mid"],
  "headline-ads": ["top"],
  "founders-letter-static": ["sales", "retarget"],
  "educational-infographic": ["mid"],
  "mood-board": ["mid"],
  "callout-iterations": ["top", "mid"],
  "hot-girl-ig-stories": ["top"],
  "tiktok-love-letter-variants": ["top", "retarget"],
  "reel-short-ads": ["top"],
  egc: ["top"],
  "catalog-dpa": ["top"],
  statistics: ["mid"],
  "grid-statics": ["mid", "sales"],
  "duet-stitch": ["top"],
  "vsl-lite": ["retarget", "sales"],
  "ai-animation": ["top"],
  "ai-avatar": ["retarget"],
  celebrity: ["top"],
  "warehouse-bts": ["mid"],
  "street-interviews": ["top"],
  asmr: ["top"],
  "regular-ugc": ["top"],
  carousel: ["mid", "sales"],
  "text-only-dying": ["top"],
  "skip-pile": ["retarget"],
};

const WORKS_WITH: Record<string, readonly string[]> = {
  "partnership-ads": ["personal-history-yappers", "lofi-creator-statics", "comment-reply-ads"],
  "personal-history-yappers": ["partnership-ads", "love-letter", "educational-breakdowns"],
  "founders-content": ["founders-letter-static", "educational-breakdowns", "easy-3-step"],
  "authority-angle": ["educational-breakdowns", "challenging-beliefs"],
  "educational-breakdowns": ["green-screen-commentary", "easy-3-step", "static-callout-ads"],
  "green-screen-commentary": ["educational-breakdowns", "static-callout-ads"],
  "amateur-investigation": ["us-vs-them", "david-goliath", "educational-breakdowns"],
  "love-letter": ["soft-regret", "tiktok-love-letter-variants", "personal-history-yappers"],
  "tt-reels-format": ["reel-short-ads", "easy-3-step", "progression"],
  "static-callout-ads": ["callout-iterations", "educational-breakdowns", "green-screen-commentary"],
  "lofi-creator-statics": ["partnership-ads", "hot-girl-ig-stories"],
  "comment-reply-ads": ["objection-handling", "partnership-ads"],
  "transformations-comparison": ["before-after", "soft-regret", "mood-board"],
  "before-after": ["progression", "transformations-comparison"],
  progression: ["before-after", "easy-3-step", "gift-living-timeline"],
  "challenging-beliefs": ["objection-handling", "soft-regret", "educational-breakdowns"],
  "objection-handling": ["challenging-beliefs", "gift-living-timeline", "static-callout-ads"],
  "easy-3-step": ["educational-breakdowns", "tt-reels-format", "progression"],
  "five-questions-listicle": ["chapter-you-never-met", "personal-history-yappers", "soft-regret"],
  "chapter-you-never-met": ["five-questions-listicle", "educational-breakdowns", "progression"],
  "soft-regret": ["love-letter", "challenging-beliefs", "transformations-comparison"],
  "gift-living-timeline": ["objection-handling", "progression", "conversation-ads"],
  "david-goliath": ["amateur-investigation", "us-vs-them"],
  "conversation-ads": ["partnership-ads", "personal-history-yappers", "gift-living-timeline"],
  "us-vs-them": ["david-goliath", "amateur-investigation", "objection-handling"],
  "reddit-x-posts": ["comment-reply-ads", "objection-handling"],
  "headline-ads": ["static-callout-ads", "love-letter"],
  "founders-letter-static": ["founders-content", "vsl-lite"],
  "educational-infographic": ["easy-3-step", "educational-breakdowns"],
  "mood-board": ["transformations-comparison", "gift-living-timeline"],
  "callout-iterations": ["static-callout-ads", "objection-handling"],
  "hot-girl-ig-stories": ["lofi-creator-statics", "partnership-ads"],
  "tiktok-love-letter-variants": ["love-letter", "soft-regret"],
  "reel-short-ads": ["tt-reels-format", "gift-living-timeline"],
  egc: ["founders-content", "personal-history-yappers"],
  "catalog-dpa": ["static-callout-ads", "callout-iterations"],
  statistics: ["educational-infographic", "static-callout-ads"],
  "grid-statics": ["gift-living-timeline", "objection-handling"],
  "duet-stitch": ["personal-history-yappers", "comment-reply-ads"],
  "vsl-lite": ["founders-content", "objection-handling", "educational-breakdowns"],
  "ai-animation": ["ai-avatar", "educational-breakdowns"],
  "ai-avatar": ["ai-animation", "personal-history-yappers"],
  celebrity: ["authority-angle"],
  "warehouse-bts": ["founders-content"],
  "street-interviews": ["amateur-investigation", "conversation-ads"],
  asmr: ["mood-board"],
  "regular-ugc": ["personal-history-yappers"],
  carousel: ["static-callout-ads", "gift-living-timeline"],
  "text-only-dying": ["headline-ads"],
  "skip-pile": ["love-letter", "soft-regret"],
};

export const AD_FORMATS: readonly AdFormat[] = UNGROUPED.map((format, index) => ({
  ...format,
  group: groupAt(index),
  funnels: FUNNEL[format.id] ?? ["top"],
  worksWith: WORKS_WITH[format.id] ?? [],
}));

export function adFormatById(id: string): AdFormat | null {
  return AD_FORMATS.find((format) => format.id === id) ?? null;
}

/** Whether an ad is a still picture, a video, or can be made as either. */
export type FormatKind = "static" | "video" | "both";

/**
 * The kind a list of places names: a static (Static or Carousel), a video (Video, or only TikTok,
 * Reels or Spark, which run video), or both. Null when the list names no kind and no video place.
 * Takes catalog ids ("ig_reels") or the labels shown for them ("IG Reels").
 */
export function kindOfPlatforms(platforms: readonly string[]): FormatKind | null {
  const ids = platforms.map((place) => place.trim().toLowerCase().replace(/\s+/g, "_"));
  const isStatic = ids.includes("static") || ids.includes("carousel");
  const isVideo = ids.includes("video") || (!isStatic && ids.some((place) => place === "tiktok" || place === "ig_reels" || place === "spark"));
  if (!isStatic && !isVideo) return null;
  return isStatic && isVideo ? "both" : isVideo ? "video" : "static";
}

/** A catalog format's kind, by its id or its name; null when the catalog has no such format. */
export function formatKind(idOrName: string): FormatKind | null {
  const key = idOrName.trim().toLowerCase();
  const format = AD_FORMATS.find((item) => item.id === key || item.name.toLowerCase() === key);
  return format ? (kindOfPlatforms(format.platforms) ?? "static") : null;
}

;
