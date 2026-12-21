/**
 * The brands the demo holds: what was read about each one and its rivals (src/content), and the full
 * script of every concept. Nothing is looked up while the demo runs.
 */

import { DUOLINGO_FIXTURE } from "@/content/duolingo-fixture";
import { DUOLINGO_SCRIPTS } from "@/content/duolingo-scripts";
import { GRAMMARLY_FIXTURE } from "@/content/grammarly-fixture";
import { GRAMMARLY_SCRIPTS } from "@/content/grammarly-scripts";
import { HUEL_FIXTURE } from "@/content/huel-fixture";
import { HUEL_SCRIPTS } from "@/content/huel-scripts";
import type { ConceptWriting } from "@/lib/concepts";
import { rivalSlug } from "@/lib/rival-href";

/**
 * The shape every brand's file takes: the one Grammarly's set. A new brand writes
 * `export const X_FIXTURE = { ... } satisfies BrandFixture;`, so it carries every part the pages read.
 */
export type BrandFixture = typeof GRAMMARLY_FIXTURE;

/**
 * What a rival's Details say, written from what was read about them: their ads' words, their notes,
 * their site, and what they sell. `link` is where their ads send people; `creators` are the creator
 * names read on their page, empty when none was named.
 */
export type RivalDetails = {
  buyer: string;
  page: string;
  how: string;
  link: string;
  creators: Array<{ name: string; detail: string }>;
};

export type Brand = {
  /** Its site's host, which also names it in this browser's storage. */
  domain: string;
  fixture: BrandFixture;
  /** The concepts' full scripts, by concept id. */
  scripts: Readonly<Record<string, ConceptWriting>>;
};

/** In the order the brand menu lists them; the demo opens on the first. */
export const BRANDS: readonly Brand[] = [
  { domain: "grammarly.com", fixture: GRAMMARLY_FIXTURE, scripts: GRAMMARLY_SCRIPTS },
  { domain: "duolingo.com", fixture: DUOLINGO_FIXTURE, scripts: DUOLINGO_SCRIPTS },
  { domain: "huel.com", fixture: HUEL_FIXTURE, scripts: HUEL_SCRIPTS },
];

const brandAt = (domain: string | null): Brand => BRANDS.find((brand) => brand.domain === domain) ?? BRANDS[0]!;

const BRAND_KEY = "peeky.brand";

/** Keeps the brand the demo is on. A private window can refuse storage; the demo then stays on the brand it has. */
export function keepBrand(domain: string): void {
  try {
    window.localStorage.setItem(BRAND_KEY, domain);
  } catch {}
}

/** The brand an address belongs to. A rival or a concept is one brand's alone, so a shared link opens on the right one. */
function brandOfPath(path: string): Brand | undefined {
  const [, section, id = ""] = path.split("/");
  if (section === "competitors") return BRANDS.find((brand) => brand.fixture.competitors.some((rival) => rivalSlug(rival.name) === id));
  if (section === "concepts") return BRANDS.find((brand) => Object.hasOwn(brand.scripts, id));
}

/** The brand of the page's address, else the one last opened in this browser, else the first. */
export function readBrand(): Brand {
  let kept: string | null = null;
  try {
    kept = window.localStorage.getItem(BRAND_KEY);
  } catch {}
  const linked = brandOfPath(window.location.pathname);
  if (linked && linked.domain !== kept) keepBrand(linked.domain);
  return linked ?? brandAt(kept);
}

/** Opens a brand on its overview, with a full load so every page starts clean on it. */
export function openBrand(domain: string): void {
  keepBrand(domain);
  window.location.assign(new URL("/overview", window.location.origin));
}
