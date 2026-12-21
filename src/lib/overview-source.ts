/**
 * Source lines on overview cards. A button label is the place, not the URL.
 */

type OverviewSourceLink = {
  href: string;
  label: string;
};

export type OverviewLibraryPage = {
  name: string;
  url: string;
};

const URL_PATTERN = /https?:\/\/[^\s)]+/g;

/** Pull real links out of a stored source line. Unread notes stay empty. */
export function overviewSourceLinks(source: string, libraries: readonly OverviewLibraryPage[] = []): OverviewSourceLink[] {
  const urls = [...source.matchAll(URL_PATTERN)].map((match) => match[0].replace(/[.,]+$/, ""));
  if (urls.length > 0) {
    return disambiguate(urls.map((href) => ({ href, label: labelForUrl(href) })), libraries);
  }
  if (!/ad library/i.test(source)) return [];
  const mentioned = libraries.filter((page) => page.url && source.includes(page.name));
  return disambiguate(
    mentioned.map((page) => ({ href: page.url, label: "US Ad Library" })),
    libraries,
  );
}

function labelForUrl(href: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return "Source";
  }
  const host = url.hostname.replace(/^www\./, "");
  if (host === "trustpilot.com") return "Trustpilot";
  if (host === "g2.com" || host === "ai.g2.com") return "G2";
  if (host === "capterra.com" || host.endsWith(".capterra.com") || host.startsWith("capterra.")) return "Capterra";
  if (host === "apps.apple.com") return "App Store";
  if (host === "play.google.com") return "Google Play";
  if (host === "producthunt.com") return "Product Hunt";
  if (host === "reddit.com") return "Reddit";
  if (host === "facebook.com" && url.pathname.includes("/ads/library")) return "US Ad Library";
  return "Source";
}

function disambiguate(links: OverviewSourceLink[], libraries: readonly OverviewLibraryPage[]): OverviewSourceLink[] {
  const counts = new Map<string, number>();
  for (const link of links) counts.set(link.label, (counts.get(link.label) ?? 0) + 1);
  return links.map((link) => {
    if ((counts.get(link.label) ?? 0) < 2) return link;
    const brand = brandFromHref(link.href, libraries);
    if (!brand) return link;
    return { ...link, label: `${brand} ${link.label}` };
  });
}

/**
 * A review slug's domain that names the brand: dreamcloudsleep.com is DreamCloud, tuftandneedle.com is
 * Tuft & Needle, jenni.ai is Jenni AI, and copilot.microsoft.com is Microsoft Copilot.
 */
function domainNamesBrand(slug: string, name: string): boolean {
  const plain = (text: string) => text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
  const label = plain(slug.replace(/^www\./i, "").split(".")[0] ?? "");
  const brand = plain(name);
  if (brand.length < 4 || !label) return false;
  return label.startsWith(brand) || (label.length >= 5 && (brand.startsWith(label) || brand.endsWith(label)));
}

function brandFromHref(href: string, libraries: readonly OverviewLibraryPage[]): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const slug = decodeURIComponent(url.pathname.match(/\/review\/([^/]+)/)?.[1] ?? "");
  if (slug) {
    const named =
      libraries.find((page) => page.name.toLowerCase() === slug.toLowerCase()) ??
      libraries.find((page) => domainNamesBrand(slug, page.name));
    return named?.name ?? slug;
  }
  const stored = libraries.find((page) => page.url === href);
  return stored?.name ?? null;
}
