"use client";

import { assetRatio, type AssetCut } from "@/lib/format-assets";
import type { CSSProperties, ReactNode } from "react";
import { SiteIcon } from "@/components/site-icon";

/* Page parts. */

/** A section: a plain heading on the white page, then the content. */
export function Section({
  id,
  title,
  count,
  note,
  action,
  className,
  children,
}: {
  id: string;
  title: string;
  count?: number;
  note?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={className ? `el-sec ${className}` : "el-sec"} aria-labelledby={id}>
      <div className="el-sec-head">
        <h2 id={id} className="el-h2">
          {title}
          {count !== undefined ? <span className="el-count">{count}</span> : null}
        </h2>
        {note ? <p className="el-sec-note">{note}</p> : null}
        {action}
      </div>
      {children}
    </section>
  );
}

/** A picture that hides itself when it fails, on the soft grey fill. */
/** An image that failed: swap in the fallback once (whole, not cut), else hide it so the grey ground shows. */
function recover(img: HTMLImageElement, fallback?: string | null) {
  if (fallback && img.getAttribute("src") !== fallback) {
    img.removeAttribute("style");
    img.className = "";
    img.src = fallback;
  } else img.style.display = "none";
}
/** Catches an image that failed before React was listening (it errored during server render). */
const catchEarly = (fallback?: string | null) => (img: HTMLImageElement | null) => {
  if (img && img.complete && img.naturalWidth === 0 && img.getAttribute("src")) recover(img, fallback);
};

export function Img({ src, fallback, className }: { src: string | null; fallback?: string | null; className?: string }) {
  const first = src ?? fallback ?? null;
  return (
    <span className={className ? `el-img ${className}` : "el-img"}>
      {first ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={first}
          alt=""
          loading="lazy"
          ref={catchEarly(fallback)}
          // An expired ad image falls back to the format's own picture, then to the grey fill.
          onError={(event) => recover(event.currentTarget, fallback)}
        />
      ) : null}
    </span>
  );
}

/**
 * Only the ad from a catalog picture: the picture cut to the ad (lib/format-assets.ts), at the ad's
 * own proportions, never stretched or cropped further. Without a cut, the whole picture.
 */
export function Asset({ src, cut, className, style, fallback }: { src: string; cut?: AssetCut | null; className?: string; style?: CSSProperties; fallback?: string | null }) {
  const w = cut ? 100 - cut.left - cut.right : 100;
  const h = cut ? 100 - cut.top - cut.bottom : 100;
  const ratio = cut ? assetRatio(cut) : null;
  return (
    <span className={join("el-asset", className)} style={{ ...(ratio ? { aspectRatio: String(ratio) } : {}), ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        loading="lazy"
        className={cut ? "is-cut" : undefined}
        ref={catchEarly(fallback)}
        // An expired ad image falls back to the format's own picture (whole, not cut), else hides
        onError={(event) => recover(event.currentTarget, fallback)}
        style={
          cut
            ? { width: `${(100 * 100) / w}%`, height: `${(100 * 100) / h}%`, left: `${(-cut.left * 100) / w}%`, top: `${(-cut.top * 100) / h}%` }
            : undefined
        }
      />
    </span>
  );
}

/* The places an ad runs, by their own logos. Static, Video and Carousel are kinds of ad, not places. */
const PLACE_SITES: Array<{ re: RegExp; name: string; domain: string }> = [
  { re: /^(meta|facebook)$/i, name: "Meta", domain: "meta.com" },
  { re: /^(ig|instagram)(\s+reels)?$/i, name: "Instagram", domain: "instagram.com" },
  { re: /^tik ?tok$/i, name: "TikTok", domain: "tiktok.com" },
  { re: /^spark$/i, name: "TikTok Spark", domain: "tiktok.com" },
  { re: /^(youtube|yt)(\s+shorts)?$/i, name: "YouTube", domain: "youtube.com" },
  { re: /^pinterest$/i, name: "Pinterest", domain: "pinterest.com" },
  { re: /^linkedin$/i, name: "LinkedIn", domain: "linkedin.com" },
  { re: /^snapchat$/i, name: "Snapchat", domain: "snapchat.com" },
  { re: /^google$/i, name: "Google", domain: "google.com" },
];

/** The labels that name places to run, each once, with its site. */
export function placesOf(labels: string[]): Array<{ name: string; domain: string }> {
  const out: Array<{ name: string; domain: string }> = [];
  for (const label of labels) {
    const site = PLACE_SITES.find((item) => item.re.test(label.trim()));
    if (site && !out.some((item) => item.name === site.name)) out.push({ name: site.name, domain: site.domain });
  }
  return out;
}

/*
  Each platform as its app icon, filling the key's 32px square: a logo drawn on clear ground sits on white, a logo
  cut from its own colour sits smaller on that exact colour, and a full app icon fills the square. Size is the logo's.
*/
const APP_ICONS: Record<string, { ground: "white" | "black" | "linkedin" | "snapchat" | "full"; size: number }> = {
  "meta.com": { ground: "white", size: 30 },
  "instagram.com": { ground: "full", size: 32 },
  "tiktok.com": { ground: "black", size: 24 },
  "youtube.com": { ground: "white", size: 22 },
  "pinterest.com": { ground: "white", size: 26 },
  "linkedin.com": { ground: "linkedin", size: 26 },
  "snapchat.com": { ground: "snapchat", size: 26 },
  "google.com": { ground: "white", size: 28 },
};

/** A platform's app icon, for the key's square. */
export function AppIcon({ domain }: { domain: string }) {
  const app = APP_ICONS[domain] ?? { ground: "white", size: 24 };
  return (
    <span className={`el-appicon is-${app.ground}`}>
      <SiteIcon domain={domain} size={app.size} />
    </span>
  );
}

const join = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");
