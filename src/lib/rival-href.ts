/** Stable path segment for a rival's name. */
export function rivalSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const rivalHref = (name: string): string => `/competitors/${rivalSlug(name)}`;
