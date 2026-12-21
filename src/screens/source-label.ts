/** Where a point came from, as a short label: from the Dusk direction, kept when it was archived. */

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const siteName = (host: string) => capital(host.replace(/^www\./i, "").replace(/\.(com|org|net|co\.uk|co)$/i, ""));

/** One source as [site, subject]: a review URL gives ["Trustpilot", "Predis.ai"]. */
function sourceParts(part: string): [string, string | null] {
  const text = part.trim();
  const url = text.match(/^https?:\/\/(?:www\.)?([^/?#]+)([^?#]*)/i);
  if (url) {
    const review = url[2].match(/^\/review\/(?:www\.)?([^/?#]+)/i);
    return [siteName(url[1]), review ? capital(review[1]) : null];
  }
  const library = text.match(/^(.+?)\s+(?:US\s+)?Ad Library/i);
  if (library) return [library[1].trim(), "Ad Library"];
  return [text, null];
}

/**
 * A tidy label for where a point came from, e.g. "Trustpilot · Predis.ai" or "Predis.ai · Ad Library".
 * Several sources on one site share it: "Trustpilot · Predis.ai, Adcreative.ai". Trailing notes like ", stored 2026-10-03" drop off.
 */
export function tidySource(source: string): string {
  const pieces = source
    .split(/\s+and\s+|;\s*/i)
    .map((piece) => piece.split(/,\s*(?=stored\b)/i)[0])
    .filter((piece) => piece.trim());
  const groups = new Map<string, string[]>();
  for (const piece of pieces) {
    const [site, subject] = sourceParts(piece);
    const list = groups.get(site) ?? [];
    if (subject && !list.includes(subject)) list.push(subject);
    groups.set(site, list);
  }
  return [...groups].map(([site, subjects]) => (subjects.length ? `${site} · ${subjects.join(", ")}` : site)).join("; ") || source;
}
