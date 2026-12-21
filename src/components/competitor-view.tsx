"use client";

import { NotHere } from "@/components/not-here";
import { useBrand } from "@/components/use-brand";
import { adPictureFor } from "@/content/ad-pictures";
import { PeekyCompetitorPage } from "@/screens/competitor-page";
import type { CompetitorDetailModel, CompetitorShare } from "@/models/competitor-detail";
import type { BrandFixture } from "@/lib/brands";
import { reviewsOfAnother } from "@/lib/finding-points";
import { overviewSourceLinks } from "@/lib/overview-source";
import { rivalHref, rivalSlug } from "@/lib/rival-href";
import { libraryLink, type Finding } from "@/lib/rivals";

/** /competitors/<name>: what was read about one rival. */
export function CompetitorView({ slug }: { slug: string }) {
  const brand = useBrand();
  if (!brand) return null;
  const index = brand.fixture.competitors.findIndex((rival) => rivalSlug(rival.name) === slug);
  if (index < 0) return <NotHere what={`This is not one of ${brand.fixture.name}’s rivals.`} back={{ href: "/overview", label: "All rivals" }} />;
  return <PeekyCompetitorPage model={rivalModel(brand.fixture, index)} />;
}

const NOT_READ = /\b(not read|not stored|was not|were not)\b/i;
const NEGATIVE = /complain|charge|cancel|fight|wrong|mistake|\blose|loses|forget|bug|limit|inconsistent|miss|confusing|slow|hard to|unexpected|expensive|error|locked|flags|too many|without a clear/i;

const sentencesOf = (text: string) =>
  text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "videos" as "Video", "catalog ads" as "Catalog", "catalog carousels" as "Catalog carousel", "dynamic" as "Dynamic". */
const kindLabel = (words: string) => capitalize(words.toLowerCase().replace(/ ads?$/, "").replace(/s$/, ""));

/** Media mix from a scan note: "16 ads were read: 11 videos, 4 carousels, and 1 image." Every kind it counts, so they add up to the ads read. */
function mediaFromNote(note: string): { read: number | null; media: CompetitorShare[] } {
  const read = note.match(/(\d+) ads were read/);
  const total = read ? Number(read[1]) : null;
  // The mix is the sentence that counts the ads read; a later "8 videos say…" is about what they say
  const mix = sentencesOf(note).find((sentence) => /\d+ ads were read/.test(sentence)) ?? note;
  const parts = [...mix.matchAll(/(\d+) (catalog(?: carousels?| ads?)?|dynamic|mixed|videos?|carousels?|images?)\b/gi)].map((match) => ({
    label: kindLabel(match[2]),
    count: Number(match[1]),
  }));
  if (!parts.length && total) {
    const all = note.match(/all (?:dynamic )?(videos|carousels|images)\b/i);
    if (all) parts.push({ label: kindLabel(all[1]), count: total });
  }
  return {
    read: total,
    media: parts.map((part) => ({ label: part.label, count: part.count, of: total, share: total ? part.count / total : null, detail: null })),
  };
}

/** A counted line without the next count joined to it: "offer 10 days free, and 17 are about Japanese" is two facts. */
const onlyFirst = (text: string) => text.replace(/,? and (?:all )?\d+ .*$/i, "");

/** Lines repeated across the ads read: "11 of the 16 say Premium is 40% off through Dec 6." */
function repeatsFromNote(note: string, total: number | null): CompetitorShare[] {
  const rows: CompetitorShare[] = [];
  for (const sentence of sentencesOf(note)) {
    const some = sentence.match(/^(\d+) of the (\d+) (?:ads )?(.+?)\.?$/);
    const all = sentence.match(/^All (\d+) (?:ads )?(.+?)\.?$/);
    const tail = sentence.match(/,\s*all with (.+?)\.?$/);
    if (some) {
      rows.push({ label: capitalize(onlyFirst(some[3]).replace(/^say /i, "")), count: Number(some[1]), of: Number(some[2]), share: Number(some[1]) / Number(some[2]), detail: null });
    } else if (all) {
      rows.push({ label: capitalize(onlyFirst(all[2]).replace(/^say /i, "")), count: Number(all[1]), of: Number(all[1]), share: 1, detail: null });
    } else if (tail && total) {
      rows.push({ label: capitalize(tail[1]), count: total, of: total, share: 1, detail: null });
    }
  }
  return rows;
}

/** Creators named in a scan note: "Ads under creator names, such as Sample creator, also run on ChatGPT's page." */
function creatorsFromNote(note: string): Array<{ name: string; detail: string }> {
  const named = note.match(/creator names?, such as ([^,]+(?:,? and [^,]+)?), also run on ([^.]+)/i);
  if (!named) return [];
  return named[1]
    .split(/,\s*|\s+and\s+/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ name, detail: `Runs ads on ${named[2].trim()}` }));
}

const ASKS: ReadonlyArray<[string, RegExp]> = [
  ["Try it for free", /try (it )?(for )?free/i],
  ["Get a discount", /\d+% off/i],
  ["Comment for a prompt", /comment/i],
  ["Upgrade", /upgrade/i],
  ["Join", /\bjoin\b/i],
  ["See why", /see why/i],
  ["Learn more", /learn more/i],
  ["Shop now", /shop now/i],
];

/** Asks found in the stored ad words, with how many stored ads carry each. */
function asksFrom(ads: ReadonlyArray<{ text: string }>): CompetitorShare[] {
  return ASKS.map(([label, pattern]) => {
    const count = ads.filter((ad) => pattern.test(ad.text)).length;
    return { label, count, of: ads.length, share: count / ads.length, detail: null };
  }).filter((row) => row.count > 0);
}

/** A stored review card, taken apart: the score, how many reviews, and what buyers like and dislike. */
function reviewParts(body: string, name: string) {
  const score = body.match(/at (\d(?:\.\d)?) out of 5(?: from ([\d,]+) reviews)?/);
  const likes: string[] = [];
  const dislikes: string[] = [];
  for (const sentence of sentencesOf(body)) {
    if (/out of 5/.test(sentence) || NOT_READ.test(sentence)) continue;
    const clean = sentence.replace(/^Its summary (says |praises )?/i, (_all, verb) => (verb?.trim() === "praises" ? "Praises " : "")).replace(/^reviewers /i, "Reviewers ");
    (NEGATIVE.test(sentence) ? dislikes : likes).push(capitalize(clean));
  }
  return {
    score: score ? Number(score[1]) : null,
    count: score?.[2] ? Number(score[2].replace(/,/g, "")) : null,
    likes: likes.filter((line) => !line.toLowerCase().startsWith(`trustpilot shows ${name.toLowerCase()}`)),
    dislikes,
  };
}

function rivalModel(fixture: BrandFixture, index: number): CompetitorDetailModel {
  const { competitors, scans, briefs, scripts, overview } = fixture;
  const rival = competitors[index];
  const { name, domain, details } = rival;
  const note = scans.find((scan) => scan.name === name)?.note ?? "";
  const { read, media } = mediaFromNote(note);
  const library = libraryLink(name);
  const ads = [...briefs.map((ad) => ({ ...ad, format: "Image or carousel" })), ...scripts.map((ad) => ({ ...ad, format: "Video" }))].filter((ad) => ad.name === name);

  const about = (findings: readonly Finding[]) => findings.filter((row) => `${row.title} ${row.body} ${row.source}`.includes(name));
  const reviews = about(overview.reviews);
  const reviewCard = reviews.find((row) => /out of 5/.test(row.body) && row.body.includes(name)) ?? null;
  /* "Mango Languages: no reviews yet": what was found where the reviews should be, which is neither praise nor a fault */
  const noReviews = reviewCard ? null : (reviews.find((row) => /\bno reviews\b/i.test(`${row.title} ${row.body}`)) ?? null);
  /* Or reviews of another company on their page, which say nothing about them */
  const misread = reviewCard !== null && reviewsOfAnother(reviewCard.body, name);
  const parts = reviewCard && !misread ? reviewParts(reviewCard.body, name) : { score: null, count: null, likes: [], dislikes: [] };
  /* A finding about two rivals carries both their links: theirs alone is kept when it is there */
  const cited = overviewSourceLinks((reviewCard ?? noReviews)?.source ?? "");
  const theirs = cited.filter((link) => link.href.includes(domain.replace(/^www\./, "")));
  const sources = theirs.length ? theirs : cited;

  const creators = creatorsFromNote(note);
  const glance = (label: string, value: string) => ({ label, value, read: !NOT_READ.test(value) });

  return {
    name,
    icon: { domain, src: rival.icon },
    description: rival.reason,
    backHref: "/overview",
    libraryUrl: library,
    site: { href: `https://${domain}`, label: domain },
    liveAds: rival.adCount,
    approximate: rival.approximate,
    totalAds: competitors.reduce((sum, item) => sum + item.adCount, 0),
    rank: [...competitors].sort((one, other) => other.adCount - one.adCount).indexOf(rival) + 1,
    rivals: competitors.length,
    score: parts.score,
    reviewCount: parts.count,
    reviewSource: sources[0]?.label ?? null,
    ads: {
      read,
      media,
      repeats: repeatsFromNote(note, read),
      ctas: asksFrom(ads),
      destinations: [],
      creators: (creators.length ? creators : details.creators).map((creator) => ({ ...creator, href: null, imageUrl: null })),
      stored: ads.map((ad, at) => {
        const picture = adPictureFor(name, ad.text);
        return {
          id: `${name}-${at}`,
          text: ad.text,
          format: ad.format,
          cta: null,
          link: null,
          imageUrl: picture?.imageUrl ?? null,
          started: null,
          libraryUrl: picture?.id ? `https://www.facebook.com/ads/library/?id=${picture.id}` : library,
        };
      }),
      note: ads.length ? null : `No ad words were stored for ${name}.`,
    },
    glance: [glance("Who they speak to", details.buyer), glance("Whose page", details.page), glance("How it works", details.how), glance("Where they link", details.link)],
    findings: { ads: about(overview.ads), reviews: reviews.filter((row) => row !== reviewCard), fails: about(overview.fails) },
    peers: competitors.filter((item) => item !== rival).map((item) => ({ name: item.name, icon: { domain: item.domain, src: item.icon }, href: rivalHref(item.name) })),
    ownName: fixture.name,
    reviews: {
      likes: parts.likes,
      dislikes: parts.dislikes,
      stars: [],
      sources,
      none: (misread ? reviewCard?.body : noReviews?.body) ?? null,
      aim: null,
      note: reviewCard || noReviews ? null : `Reviews were not read for ${name}.`,
    },
  };
}
