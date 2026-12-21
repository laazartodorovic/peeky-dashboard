"use client";

import { useState } from "react";
import { sharpLogo } from "@/lib/sharp-logos";

const isGuess = (file: string) => file.includes("google.com/s2/");

/** A site's own icon file. If none loads, the slot stays empty. */
export function SiteIcon({ domain, src, size = 20 }: { domain?: string | null; /** A known icon file. Used before any guess from the domain. */ src?: string | null; size?: number }) {
  /* Which source failed last, kept per icon so a new domain starts again from its first source */
  const [failed, setFailed] = useState<{ key: string; step: number }>({ key: "", step: 0 });
  const file = src?.trim() || "";
  /* A listed sharp file comes first, so the icon stays crisp at any size; the rest are the fallbacks */
  const sharp = sharpLogo(domain) ?? (file && !isGuess(file) ? sharpLogo(file) : null);
  const sources = [...new Set([sharp, file, domain ? `https://${domain}/favicon.ico` : null])].filter((url): url is string => Boolean(url));

  const key = `${domain ?? ""}|${file}`;
  const step = failed.key === key ? failed.step : 0;
  const box = { width: size, height: size };
  const current = sources[step];
  if (!current) return <span aria-hidden="true" data-testid="site-icon-missing" style={box} className="inline-flex shrink-0 rounded-[6px]" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the icon file comes from the site
    <img src={current} alt="" width={size} height={size} data-testid="site-icon" style={box} className="shrink-0 rounded-[6px] object-contain" onError={() => setFailed({ key, step: step + 1 })} />
  );
}
