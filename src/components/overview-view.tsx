"use client";

import { useEffect, useRef, useState } from "react";
import { useBrand } from "@/components/use-brand";
import { useBrandConcepts } from "@/components/use-brand-concepts";
import { adPictureFor } from "@/content/ad-pictures";
import type { CompetitorRow, OverviewModel, SheetModel } from "@/models/overview";
import { PeekyOverview } from "@/screens/overview";
import { PeekySheet } from "@/screens/sheet";
import { adFormatById } from "@/lib/ad-format-catalog";
import type { Brand, BrandFixture } from "@/lib/brands";
import type { Concept } from "@/lib/concepts";
import { reviewsOfAnother } from "@/lib/finding-points";
import { rivalHref } from "@/lib/rival-href";
import { findingLinks, liveAdLabel, reviewScore, type Finding } from "@/lib/rivals";

export function OverviewView() {
  const brand = useBrand();
  return brand ? <Overview brand={brand} /> : null;
}

/** What the modal shows: one finding, or the whole summary. */
type Sheet = Pick<SheetModel, "title" | "kind" | "quote" | "concept" | "links" | "note"> & { blocks: Array<{ heading: string | null; text: string }> };

const isNotRead = (row: Finding) => /\bwas not read\.?$/i.test(row.title);

function Overview({ brand }: { brand: Brand }) {
  const { fixture, domain } = brand;
  const { concepts } = useBrandConcepts(brand);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const { ads, reviews, fails, offer, whatWorks, forProduct, headline, lede } = fixture.overview;
  const icon = { src: fixture.productIcon };

  const working = [...ads, ...reviews].filter((row) => !isNotRead(row) && reviewScore(row.body) === null);
  const failing = fails.filter((row) => !isNotRead(row));

  const kindOf = (row: Finding): Sheet["kind"] => {
    const among = (rows: readonly Finding[]) => rows.some((item) => item.title === row.title);
    return among(offer) ? "offer" : among(reviews) ? "review" : among(failing) ? "fails" : "works";
  };
  const openRow = (row: Finding) => {
    const quote = adQuoteFor(row, fixture);
    const answer = concepts.find((concept) => concept.startsFrom !== null && (concept.startsFrom === row.body || concept.startsFrom === quote?.text));
    const links = findingLinks(row);
    setSheet({
      title: row.title,
      kind: kindOf(row),
      quote,
      concept: answer ? conceptCard(answer) : null,
      blocks: [{ heading: null, text: row.body }],
      links,
      note: links.length === 0 ? row.source : null,
    });
  };

  const summary = [
    { heading: "What works", text: whatWorks },
    { heading: `For ${fixture.name}`, text: forProduct },
  ];
  const rows = rivalRows(fixture, [...reviews, ...failing], openRow);
  const counts = fixture.competitors.map((rival) => rival.adCount);
  const totalAds = counts.reduce((sum, count) => sum + count, 0);
  const average = totalAds / counts.length;
  const scores = rows.map((row) => row.score).filter((score): score is number => score !== null);

  const withEvidence = (row: Finding) => {
    const said = `${row.title} ${row.body} ${row.source}`.toLowerCase();
    return {
      ...row,
      evidence: {
        links: findingLinks(row),
        rivals: fixture.competitors.map((rival) => rival.name).filter((name) => said.includes(name.toLowerCase())),
        adQuote: adQuoteFor(row, fixture),
      },
    };
  };

  return (
    <PeekyOverview
      model={{
        brandName: fixture.name,
        host: domain,
        icon,
        lede,
        headline,
        working: working.map(withEvidence),
        failing: failing.map(withEvidence),
        offer: offer.map(withEvidence),
        open: openRow,
        openSummary: () => setSheet({ title: "Full summary", kind: "summary", quote: null, concept: null, blocks: summary, links: [], note: null }),
        summary,
        competitors: rows,
        totals: {
          found: counts.length,
          running: counts.filter((count) => count > 0).length,
          totalAds,
          averageLabel: `about ${Math.round(average)}`,
          averageScore: scores.length > 0 ? Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10 : null,
        },
        concepts: concepts.slice(0, 3).map(conceptCard),
        sheet: sheet ? <DetailSheet key={sheet.title} sheet={sheet} rivals={rows} own={{ name: fixture.name, icon }} onClose={() => setSheet(null)} /> : null,
      }}
    />
  );
}

/** A concept as Make next and the finding modal show it, under its format's example. */
function conceptCard(concept: Concept): OverviewModel["concepts"][number] {
  const format = adFormatById(concept.formatId);
  return {
    id: concept.id,
    href: `/concepts/${concept.id}`,
    title: concept.title,
    text: concept.idea,
    formatName: format?.name ?? concept.formatId,
    imageUrl: format?.image ?? null,
  };
}

/** Words too common to tie a point to a piece of stored ad copy. */
const STOPWORDS = new Set(["that", "this", "with", "from", "they", "them", "their", "stored", "were", "your", "have", "said", "says", "page", "library", "into", "also", "only", "both", "each", "ads.", "ads", "about", "which", "what", "when", "there", "these", "those"]);
const wordsOf = (text: string) => new Set((text.toLowerCase().match(/[a-z0-9$/.]{4,}/g) ?? []).filter((word) => !STOPWORDS.has(word)));

/** For a finding read from the Ad Library: the stored ad line that shares the most words with it (three at least), word for word. */
function adQuoteFor(row: Finding, { briefs, scripts }: BrandFixture): SheetModel["quote"] {
  if (!/ad library/i.test(row.source)) return null;
  const point = wordsOf(`${row.title} ${row.body}`);
  let best = 2;
  let quote: SheetModel["quote"] = null;
  for (const copy of [...briefs, ...scripts]) {
    if (!row.source.toLowerCase().includes(copy.name.toLowerCase())) continue;
    const shared = [...wordsOf(copy.text)].filter((word) => point.has(word)).length;
    if (shared > best) {
      best = shared;
      quote = { text: copy.text, from: copy.name, imageUrl: adPictureFor(copy.name, copy.text)?.imageUrl ?? null };
    }
  }
  return quote;
}

/** The rivals, the biggest advertiser first, each with the review score that was read for it. */
function rivalRows({ competitors }: BrandFixture, reviews: readonly Finding[], open: (row: Finding) => void): CompetitorRow[] {
  const top = Math.max(1, ...competitors.map((rival) => rival.adCount));
  return competitors
    .map((rival) => {
      const { name, adCount, approximate } = rival;
      const named = reviews.filter((row) => `${row.title} ${row.body}`.includes(name));
      const review = named.find((row) => reviewScore(row.body) !== null) ?? named[0] ?? null;
      return {
        name,
        href: rivalHref(name),
        icon: { domain: rival.domain, src: rival.icon },
        count: adCount,
        approximate,
        stopped: adCount === 0,
        share: adCount / top,
        /* A page that turned out to review somebody else (Ensure's holds an insurer's) gives no score */
        score: review && !reviewsOfAnother(review.body, name) ? reviewScore(review.body) : null,
        openReview: review ? () => open(review) : null,
        countLine: liveAdLabel(adCount, approximate),
      };
    })
    .sort((one, other) => other.count - one.count);
}

const sentencesOf = (text: string) => text.split(/(?<=[.!?])\s+/).filter(Boolean);

/** The modal a finding opens in. It closes on Escape, on a click outside it, and from inside. */
function DetailSheet({ sheet, rivals, own, onClose }: { sheet: Sheet; rivals: SheetModel["rivals"]; own: SheetModel["own"]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      data-testid="detail-sheet"
      aria-label={sheet.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      className="dir-sheet"
    >
      <PeekySheet model={{ ...sheet, blocks: sheet.blocks.map((block) => ({ ...block, points: sentencesOf(block.text) })), rivals, own, close }} />
    </dialog>
  );
}
