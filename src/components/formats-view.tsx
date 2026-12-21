"use client";

import { useBrand } from "@/components/use-brand";
import { PeekyFormats } from "@/screens/formats";
import { AD_FORMATS, FORMAT_FUNNELS, FORMAT_PLATFORMS, FORMAT_TIERS, type FormatStatus, type FormatTier } from "@/lib/ad-format-catalog";
import { conceptsOf } from "@/lib/concepts";
import { assetCut } from "@/lib/format-assets";
import { rateFormat, ratingFacts, ratingNote, seenMedia } from "@/lib/format-rating";
import { formatSummary } from "@/lib/format-summaries";

const STATUS: Record<FormatTier, FormatStatus> = { S: "winner", A: "in_test", B: "candidate", C: "candidate", D: "killed" };
const tierOrder = (tier: FormatTier) => FORMAT_TIERS.findIndex((item) => item.id === tier);

export function FormatsView() {
  const brand = useBrand();
  if (!brand) return null;
  const { fixture, domain } = brand;
  const seen = seenMedia(fixture);
  const facts = ratingFacts(fixture);
  const concepts = conceptsOf(brand);
  const formats = AD_FORMATS.map((format) => {
    const tier = rateFormat(format, seen);
    return {
      id: format.id,
      name: format.name,
      href: `/formats/${format.id}`,
      image: format.image,
      imageCut: assetCut(format.image),
      tier,
      status: STATUS[tier],
      summary: formatSummary(format.id),
      note: ratingNote(format, seen, facts),
      concepts: concepts.filter((concept) => concept.formatId === format.id).length,
      platforms: format.platforms,
      funnels: format.funnels,
    };
  }).sort((one, other) => tierOrder(one.tier) - tierOrder(other.tier));
  return (
    <PeekyFormats
      model={{
        brandName: fixture.name,
        icon: { domain, src: fixture.productIcon },
        formats,
        tiers: FORMAT_TIERS,
        platforms: FORMAT_PLATFORMS,
        funnels: FORMAT_FUNNELS,
      }}
    />
  );
}
