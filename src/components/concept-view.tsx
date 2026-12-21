"use client";

import { NotHere } from "@/components/not-here";
import { useBrand } from "@/components/use-brand";
import { useBrandConcepts, useNewConcept } from "@/components/use-brand-concepts";
import { PeekyConceptDetail } from "@/screens/concept-answer";
import type { ConceptDetailModel } from "@/models/concept-detail";
import { adFormatById } from "@/lib/ad-format-catalog";
import type { Brand } from "@/lib/brands";
import { conceptPart } from "@/lib/concept-edits";
import { effortLabel, type Concept } from "@/lib/concepts";
import { rivalHref } from "@/lib/rival-href";
import { libraryLink } from "@/lib/rivals";

/** /concepts/<id>: one idea for an ad in one format, with its full script, every part editable. */
export function ConceptView({ id }: { id: string }) {
  const brand = useBrand();
  return brand ? <ConceptOf brand={brand} id={id} /> : null;
}

const split = (text: string) =>
  text
    .split(/\s*·\s*|,\s*/)
    .map((part) => part.trim())
    .filter(Boolean);

/** The rival whose ad the concept starts from. */
function sourceOf({ fixture }: Brand, concept: Concept): ConceptDetailModel["source"] {
  const rival = fixture.competitors.find((item) => item.name === concept.libraryName);
  return rival ? { name: rival.name, icon: { domain: rival.domain, src: rival.icon }, href: rivalHref(rival.name), library: libraryLink(rival.name) } : null;
}

function ConceptOf({ brand, id }: { brand: Brand; id: string }) {
  const { concepts, isEdited, save, reset } = useBrandConcepts(brand);
  const another = useNewConcept();
  const concept = concepts.find((item) => item.id === id);
  if (!concept) return <NotHere what="This concept is not in the demo." back={{ href: "/concepts", label: "All concepts" }} />;
  const format = adFormatById(concept.formatId);
  const image = format?.image ?? null;
  const source = sourceOf(brand, concept);
  return (
    <PeekyConceptDetail
      model={{
        id: concept.id,
        hrefs: { list: "/concepts", format: `/formats/${concept.formatId}` },
        brand: { name: brand.fixture.name, icon: { domain: brand.domain, src: brand.fixture.productIcon } },
        title: concept.title,
        format: { id: concept.formatId, name: format?.name ?? concept.formatId, href: `/formats/${concept.formatId}`, image },
        image,
        idea: concept.idea,
        hook: concept.hook,
        source,
        startsFrom: concept.startsFrom,
        effort: effortLabel(concept.effort),
        platforms: split(concept.platforms),
        funnel: split(concept.funnel),
        production: concept.production,
        dos: concept.dos,
        donts: concept.donts,
        scenes: concept.scenes,
        copy: concept.copy,
        siblings: concepts.filter((other) => other.formatId === concept.formatId && other.id !== concept.id).map((other) => ({ id: other.id, title: other.title, href: `/concepts/${other.id}` })),
        another,
        edit: {
          text: (path) => conceptPart(concept, path),
          isEdited: (path) => isEdited(concept.id, path),
          save: (path, value) => save(concept.id, path, value),
          reset: (path) => reset(concept.id, path),
        },
        examples: source && concept.startsFrom ? [{ name: source.name, icon: source.icon, text: concept.startsFrom, image, href: source.library, linkLabel: "Open in the US Ad Library" }] : [],
      }}
    />
  );
}
