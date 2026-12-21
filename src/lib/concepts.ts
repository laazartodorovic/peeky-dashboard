/**
 * A brand's concepts. A concept is one idea for an ad in one format (the format is the ad's shape,
 * e.g. a before/after video; a format can have any number of concepts), and it always carries its
 * full script: every scene and the ad's own copy, with how to make it.
 */

import { adFormatById } from "@/lib/ad-format-catalog";
import type { Brand } from "@/lib/brands";
import { catalogPlatforms, funnelLabels } from "@/lib/format-detail";

/** One scene of the ad, in order: what is on screen, what is said ("" when nothing), the words written on it ("" when none). */
export type ConceptScene = { shows: string; says: string; text: string };

/** The ad's own copy around the creative: the primary text (its description), the headline, the button. */
export type ConceptCopy = { primary: string; headline: string; cta: string };

/** A concept as it is written in src/content: everything but the stored ad line it starts from. */
export type ConceptWriting = {
  /** The concept's name, when it should not be the fixture's title (that was the rival's own claim). */
  name?: string;
  idea: string;
  hook: string;
  effort: 1 | 2 | 3;
  production: string;
  dos: string[];
  donts: string[];
  scenes: ConceptScene[];
  copy: ConceptCopy;
};

export type Concept = Omit<ConceptWriting, "name"> & {
  id: string;
  title: string;
  formatId: string;
  /** Where the format runs and its funnel, from the catalog. */
  platforms: string;
  funnel: string;
  /** The stored ad line (or note on rivals' ads) the concept starts from, when there is one. */
  startsFrom: string | null;
  /** The rival whose ad that is. */
  libraryName: string | null;
};

type Row = Brand["fixture"]["concepts"][number];

/** The stored line a concept starts from, found by the words its row names. */
function startOf({ fixture }: Brand, { from, find }: Row): string | null {
  if (from === "brief") return fixture.briefs.find((line) => line.text.includes(find))?.text ?? null;
  if (from === "script") return fixture.scripts.find((line) => line.text.includes(find))?.text ?? null;
  if (from === "sentence") return fixture.sentences.find((line) => line.includes(find)) ?? null;
  const { ads, reviews, fails, offer } = fixture.overview;
  return [...ads, ...reviews, ...fails, ...offer].find((card) => card.body.includes(find))?.body ?? null;
}

/** The brand's concepts. One without its script is not complete, so it is left out. */
export function conceptsOf(brand: Brand): Concept[] {
  return brand.fixture.concepts.flatMap((row) => {
    const writing = brand.scripts[row.id];
    if (!writing) return [];
    const { name, ...script } = writing;
    const format = adFormatById(row.formatId);
    const startsFrom = startOf(brand, row);
    return [
      {
        ...script,
        id: row.id,
        title: name ?? row.title,
        formatId: row.formatId,
        platforms: format ? catalogPlatforms(format) : "",
        funnel: format ? funnelLabels(format) : "",
        startsFrom,
        libraryName: startsFrom ? row.library : null,
      },
    ];
  });
}

const EFFORT_LABEL = {
  1: "Easy to make",
  2: "Takes some production",
  3: "Hardest. You need to hire.",
} as const;

export const effortLabel = (effort: Concept["effort"]): string => EFFORT_LABEL[effort];
