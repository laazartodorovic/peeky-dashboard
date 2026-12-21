"use client";

import { useBrand } from "@/components/use-brand";
import { useBrandConcepts } from "@/components/use-brand-concepts";
import { PeekyConcepts } from "@/screens/concepts";
import { adFormatById } from "@/lib/ad-format-catalog";
import type { Brand } from "@/lib/brands";
import { effortLabel } from "@/lib/concepts";
import { assetCut } from "@/lib/format-assets";

export function ConceptsView() {
  const brand = useBrand();
  return brand ? <ConceptList brand={brand} /> : null;
}

function ConceptList({ brand }: { brand: Brand }) {
  const { concepts } = useBrandConcepts(brand);
  return (
    <PeekyConcepts
      model={{
        brandName: brand.fixture.name,
        icon: { domain: brand.domain, src: brand.fixture.productIcon },
        concepts: concepts.map((concept) => {
          const format = adFormatById(concept.formatId);
          return {
            id: concept.id,
            href: `/concepts/${concept.id}`,
            title: concept.title,
            hook: concept.idea || null,
            formatId: concept.formatId,
            formatName: format?.name ?? concept.formatId,
            image: format?.image ?? null,
            effort: concept.effort,
            effortLabel: effortLabel(concept.effort),
            platforms: concept.platforms || null,
            funnel: concept.funnel || null,
            imageCut: assetCut(format?.image ?? null),
          };
        }),
      }}
    />
  );
}
