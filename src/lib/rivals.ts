import { BRANDS } from "@/lib/brands";
import { overviewSourceLinks, type OverviewLibraryPage } from "@/lib/overview-source";

/** Every brand's rivals' Ad Library pages, matched to findings by name. */
const LIBRARY_PAGES: readonly OverviewLibraryPage[] = BRANDS.flatMap((brand) => brand.fixture.competitors).map((rival) => ({ name: rival.name, url: rival.libraryUrl }));

/** A rival's own page in the US Ad Library. */
export const libraryLink = (name: string): string => LIBRARY_PAGES.find((page) => page.name === name)?.url ?? "https://www.facebook.com/ads/library/";

/** A finding: what works, what fails, what buyers said, or a change in the offer, with where it was read. */
export type Finding = { title: string; body: string; source: string };

export const findingLinks = (finding: Finding) => overviewSourceLinks(finding.source, LIBRARY_PAGES);

/** "4.1 out of 5" in a stored review, as a number. */
export function reviewScore(body: string): number | null {
  const score = body.match(/(\d(?:\.\d+)?) out of 5/)?.[1];
  return score ? Number(score) : null;
}

export function liveAdLabel(count: number, approximate: boolean): string {
  if (approximate) return count === 1 ? "about 1 live ad" : `about ${count} live ads`;
  return count === 1 ? "1 live ad" : `${count} live ads`;
}

