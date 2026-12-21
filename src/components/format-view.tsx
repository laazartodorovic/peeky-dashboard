"use client";

import { NotHere } from "@/components/not-here";
import { useBrand } from "@/components/use-brand";
import { useBrandConcepts, useNewConcept } from "@/components/use-brand-concepts";
import { PeekyFormatDetail } from "@/screens/format-board";
import { AD_FORMATS, FORMAT_FUNNELS, FORMAT_PLATFORMS, FORMAT_TIERS, adFormatById, type AdFormat } from "@/lib/ad-format-catalog";
import type { Brand } from "@/lib/brands";
import { assetCut } from "@/lib/format-assets";
import { formatCopy, storedFormatExamples } from "@/lib/format-detail";
import { rateFormat, ratingFacts, ratingNote, ratingRank, seenMedia } from "@/lib/format-rating";
import { formatSummary } from "@/lib/format-summaries";
import { rivalHref } from "@/lib/rival-href";

/** /formats/<id>: the format (the ad's shape) rated for this brand, and the brand's concepts in it. */
export function FormatView({ id }: { id: string }) {
  const brand = useBrand();
  const format = adFormatById(id);
  if (!brand) return null;
  if (!format) return <NotHere what="This format is not on the list." back={{ href: "/formats", label: "All formats" }} />;
  return <FormatOf brand={brand} format={format} />;
}

/** A tier's name without its letter: "S · Shoot first" says "Shoot first". */
function tierWords(tier: string): string {
  const words = (FORMAT_TIERS.find((item) => item.id === tier)?.label ?? tier).replace(/^[A-Z/]+\s*[·:-]?\s*/, "");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function FormatOf({ brand, format }: { brand: Brand; format: AdFormat }) {
  const { fixture, domain } = brand;
  const { concepts } = useBrandConcepts(brand);
  const newConcept = useNewConcept();
  const seen = seenMedia(fixture);
  const tier = rateFormat(format, seen);
  const stored = storedFormatExamples(fixture, format);
  return (
    <PeekyFormatDetail
      model={{
        links: { back: "/formats" },
        brandName: fixture.name,
        brandIcon: { domain, src: fixture.productIcon },
        name: format.name,
        summary: formatSummary(format.id),
        image: format.image,
        imageCut: assetCut(format.image),
        tier,
        tierWords: tierWords(tier),
        rank: ratingRank(format, AD_FORMATS, seen),
        total: AD_FORMATS.length,
        why: ratingNote(format, seen, ratingFacts(fixture))
          .replace(/^\s*(?:[SABCD]|D\/F)\s*[.:·-]\s*/, "")
          .trim(),
        platforms: format.platforms.map((id) => FORMAT_PLATFORMS.find((item) => item.id === id)?.label ?? id),
        funnels: format.funnels.map((id) => FORMAT_FUNNELS.find((item) => item.id === id)?.label ?? id),
        ...formatCopy(format),
        examplesNote: stored.note,
        examples: stored.examples.map((example) => {
          const rival = fixture.competitors.find((item) => item.name === example.label);
          return { ...example, icon: rival ? { domain: rival.domain, src: rival.icon } : null, href: rival ? rivalHref(rival.name) : null };
        }),
        concepts: concepts
          .filter((concept) => concept.formatId === format.id)
          .map((concept) => ({ id: concept.id, title: concept.title, idea: concept.idea, href: `/concepts/${concept.id}` })),
        newConcept,
        worksWith: format.worksWith
          .map(adFormatById)
          .filter((item): item is AdFormat => Boolean(item))
          .map((item) => ({ id: item.id, name: item.name, href: `/formats/${item.id}`, image: item.image })),
      }}
    />
  );
}
