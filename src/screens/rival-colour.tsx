"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import type { IconRef } from "@/models/overview";
import { cx } from "./ui";
import { sharpLogo } from "@/lib/sharp-logos";
import { useDark } from "@/components/use-theme";
import "./rival-colour.css";

/*
  A rival's own colour and mark: the colour its poster, its ads' covers and the finding
  modal stand on, the ink written on it, the shades its charts are drawn in, and its logo, sharp. Used by
  the competitor page (competitor-page.tsx) and the finding modal (sheet.tsx).
*/

/** Whoever the colour belongs to: its icon, and its site when the icon names no domain. */
type Branded = { icon: IconRef; site?: { href: string } | null };

/* ───────── The rival's own colour and mark ───────── */

/*
  Each bundled rival in its real brand colour, at full strength: the colour of its logo, its main button or the
  ground its homepage stands on, measured on its own site on 2026-12-16 (Copilot's on Microsoft's page for it).
  QuillBot's, ChatGPT's, Talkpal's and Factor's are their icon's: the first two close their sites to a script.
  A rival not listed here gets its colour from its icon in the browser when the icon file can be read, or a
  near-black ink.
*/
type Own = {
  ground: string;
  /** The ink they write on it themselves; without one, white or near-black, whichever reads */
  text?: string;
  /** A black and white brand: its white, which takes the poster in the dark theme, where its black would sink into the page */
  paper?: string;
  /** Their second colour, for charts where the first cannot be read: on a white box, on a dark one */
  light?: string;
  dark?: string;
  /** How the mark is drawn on their own colour: in the poster's ink (see KNOCK), or with its white ground melted away */
  mark?: keyof typeof KNOCK | "melt";
};

const BRAND: Record<string, Own> = {
  // Grammarly and its rivals
  "grammarly.com": { ground: "#027e6f" },
  "quillbot.com": { ground: "#45c740", text: "#171c17" },
  "prowritingaid.com": { ground: "#fcc4c5", text: "#161d1a" },
  "chatgpt.com": { ground: "#0d0d0d", paper: "#ffffff", mark: "cut" },
  // Their clay (#d97757) a few steps deeper: near-black on it read muddy, and their own ivory does not read on it
  "claude.ai": { ground: "#b4502e", text: "#faf9f5", mark: "cut" },
  "copilot.microsoft.com": { ground: "#0078d4" },
  "notion.com": { ground: "#191919", paper: "#f6f5f4" },
  "notion.so": { ground: "#191919", paper: "#f6f5f4" },
  "jenni.ai": { ground: "#323dd6", mark: "tone" },
  "paperpal.com": { ground: "#0062ff", mark: "cut" },
  "gptzero.me": { ground: "#00703c", mark: "tone" },
  "undetectable.ai": { ground: "#131615", paper: "#f1f1f1" },
  // Duolingo and its rivals
  "duolingo.com": { ground: "#58cc02" },
  "rosettastone.com": { ground: "#021dff", mark: "cut" },
  "pimsleur.com": { ground: "#1745fa" },
  "preply.com": { ground: "#ff7aac", text: "#121117" },
  "praktika.ai": { ground: "#7429ff" },
  "talkpal.ai": { ground: "#2c3ac7" },
  "migaku.com": { ground: "#fe6b5b", text: "#0a002a" },
  "lingopie.com": { ground: "#ff8243", text: "#1a1a1a", mark: "lift" },
  "languatalk.com": { ground: "#fb5d5d", mark: "cut" },
  "mangolanguages.com": { ground: "#ffc845", text: "#121316", light: "#121316" },
  "berlitz.com": { ground: "#004fef" },
  // Huel and its rivals
  "huel.com": { ground: "#0c0c0d", paper: "#f5f2ec" },
  "kachava.com": { ground: "#b27756", text: "#271207", mark: "cut" },
  "drinkag1.com": { ground: "#023d3d", dark: "#46de46" },
  "factor75.com": { ground: "#000000", paper: "#f1f1ea" },
  "premierprotein.com": { ground: "#da291c", mark: "cut" },
  "orgain.com": { ground: "#268703", mark: "cut" },
  "liveowyn.com": { ground: "#ffce49", text: "#431800", light: "#36726e" },
  "katefarms.com": { ground: "#004469", mark: "lift" },
  "ensure.com": { ground: "#001489", dark: "#007acc", mark: "cut" },
  "daily-harvest.com": { ground: "#ec9808", text: "#000000", mark: "melt" },
  "liquid-iv.com": { ground: "#00cdc6", text: "#003f6a" },
};

/*
  A mark on a poster of its own colour would sink into it, so it is drawn in the poster's ink, as the brands print
  their own one-colour logos. What turns to ink and what to nothing goes by how light each part of the file is,
  as `lift * lightness + keep * opacity`:
  "cut" inks the coloured parts and clears the white ones, "tone" does so but leaves a paler part paler, and "lift"
  inks the white drawing and clears the colour around it.
*/
const KNOCK = { cut: { lift: -3, keep: 2.8 }, tone: { lift: -1.5, keep: 1.45 }, lift: { lift: 2.4, keep: -1.4 } } as const;
const FALLBACK = "#18181a";
const PAPER = "#f4f4f4";

/*
  Rivals whose mark is one dark colour on a clear ground, with the files that are clear: on a deep
  ground those are drawn reversed, in white. Any other file of theirs may have a white ground of its
  own (Premier Protein's PNG icons do), so it stays as it is.
*/
const DARK_MARKS: Record<string, RegExp> = {
  "drinkag1.com": /drinkag1\.com\/icon\.png|s2\/favicons/,
  "liveowyn.com": /favicon/,
  "premierprotein.com": /\/api\/icon|\.svg/,
};

function domainOf(model: Branded): string | null {
  const raw = model.icon.domain ?? model.site?.href ?? null;
  if (!raw) return null;
  try {
    const host = raw.includes("://") ? new URL(raw).hostname : raw;
    return host.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

/* A dark mark in two tones (GPTZero's): turned light tone by tone, since plain white would lose its drawing */
const TONED_MARKS: Record<string, RegExp> = { "gptzero.me": /logo\.png/ };

type RGB = [number, number, number];
const hexRgb = (hex: string): RGB => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)) as RGB;
const rgbHex = (rgb: RGB) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const lum = ([r, g, b]: RGB) => {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const INK = "#121212";
/* A box in the dark theme (--el-box in theme-dark.css), which a chart has to stand out from there */
const DARK_BOX = "#121212";

/* The dominant saturated colour of an icon, when its file can be read (it sends CORS headers) */
function readColour(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;
        const buckets = new Map<string, { n: number; sum: RGB }>();
        let dark = { n: 0, sum: [0, 0, 0] as RGB };
        let opaque = 0;
        for (let at = 0; at < data.length; at += 4) {
          const [r, g, b, a] = [data[at], data[at + 1], data[at + 2], data[at + 3]];
          if (a < 200) continue;
          opaque += 1;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const light = (max + min) / 510;
          const sat = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
          if (light < 0.22 && sat < 0.3) {
            dark = { n: dark.n + 1, sum: [dark.sum[0] + r, dark.sum[1] + g, dark.sum[2] + b] };
            continue;
          }
          if (sat < 0.3 || light < 0.12 || light > 0.9) continue;
          const key = `${r >> 4},${g >> 4},${b >> 4}`;
          const row = buckets.get(key) ?? { n: 0, sum: [0, 0, 0] as RGB };
          buckets.set(key, { n: row.n + 1, sum: [row.sum[0] + r, row.sum[1] + g, row.sum[2] + b] });
        }
        const top = [...buckets.values()].sort((x, y) => y.n - x.n)[0];
        if (top && top.n >= Math.max(6, opaque * 0.04)) return resolve(rgbHex(top.sum.map((v) => v / top.n) as RGB));
        if (dark.n >= opaque * 0.2) return resolve(rgbHex(dark.sum.map((v) => v / dark.n) as RGB));
        resolve(null);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/** The rival's brand colour: the table above, else read from their icon, else ink. */
function useOwn(model: Branded): Own {
  const domain = domainOf(model);
  const known = domain ? BRAND[domain] : undefined;
  const [read, setRead] = useState<{ key: string; hex: string | null } | null>(null);
  const key = `${domain ?? ""}|${model.icon.src ?? ""}`;
  useEffect(() => {
    if (known) return;
    let live = true;
    const urls = [model.icon.src, domain ? `https://${domain}/apple-touch-icon.png` : null].filter((url): url is string => Boolean(url));
    (async () => {
      for (const url of urls) {
        const hex = await readColour(url);
        if (hex) {
          if (live) setRead({ key, hex });
          return;
        }
      }
      if (live) setRead({ key, hex: null });
    })();
    return () => {
      live = false;
    };
  }, [known, domain, model.icon.src, key]);
  if (known) return known;
  const ground = (read?.key === key ? read.hex : null) ?? FALLBACK;
  return oklch(ground)[1] < 0.03 && lum(hexRgb(ground)) < 0.18 ? { ground, paper: PAPER } : { ground };
}

/*
  Their mark, sharp: the largest of the listed sharp file (lib/sharp-logos.ts), their stored icon, their apple-touch icon and Google's 256px
  favicon, shown no larger than its file holds at this screen's pixel density. Bare, never framed.
*/
function useMark(model: Branded): { src: string; px: number; dpr: number } | null {
  const domain = domainOf(model);
  const [best, setBest] = useState<{ key: string; src: string; px: number; dpr: number } | null>(null);
  const key = `${domain ?? ""}|${model.icon.src ?? ""}`;
  useEffect(() => {
    let live = true;
    const google = domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=256` : null;
    const urls = [sharpLogo(domain), google, domain ? `https://${domain}/apple-touch-icon.png` : null, model.icon.src ?? null].filter((url): url is string => Boolean(url));
    let top: { src: string; px: number } | null = null;
    let left = urls.length;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const src of urls) {
      const img = new Image();
      const done = () => {
        left -= 1;
        /* A vector file is sharp at any size */
        const px = /\.svg(\?|$)/i.test(src) ? 512 : Math.min(img.naturalWidth, img.naturalHeight);
        /* Google answers a site it does not know with a 16px globe, so its 16px answer is no mark */
        if (px >= (src === google ? 17 : 1) && (!top || px > top.px)) top = { src, px };
        /* A file big enough to stay sharp is shown at once; otherwise wait for the slowest guess */
        if (live && (left === 0 || (top && top.px >= 96))) setBest({ key, dpr, ...(top ?? { src: "", px: 0 }) });
      };
      img.onload = done;
      img.onerror = () => {
        left -= 1;
        if (left === 0 && live) setBest({ key, dpr, ...(top ?? { src: "", px: 0 }) });
      };
      img.src = src;
    }
    return () => {
      live = false;
    };
  }, [domain, model.icon.src, key]);
  return best?.key === key ? best : null;
}

/** `on` is the pair the mark stands on when that is its own brand's; on any other ground the file is drawn as it is. */
export function Mark({ model, size, on }: { model: Branded; size: number; on?: Pair }) {
  const mark = useMark(model);
  const knock = `el-knock-${useId().replace(/[^\w-]/g, "")}`;
  if (!mark) return <span className="el-cv-mark" style={{ width: size, height: size }} aria-hidden="true" />;
  if (!mark.px) return null;
  /* One file pixel may cover at most 1.5 screen pixels before it looks soft */
  const px = Math.max(20, Math.min(size, Math.floor((mark.px * 1.5) / mark.dpr)));
  const ink = on?.mark && on.mark !== "melt" ? on.mark : null;
  const onLight = on ? lum(hexRgb(on.ground)) > 0.18 : false;
  const listed = (marks: Record<string, RegExp>) => !ink && !onLight && marks[domainOf(model) ?? ""]?.test(mark.src);
  return (
    <span className={cx("el-cv-mark", ink && `is-knocked is-${ink}`, listed(DARK_MARKS) && "is-reversed", listed(TONED_MARKS) && "is-turned")} style={{ height: size }} aria-hidden="true">
      {on && ink ? (
        <svg width="0" height="0" className="el-cv-knock">
          <filter id={knock} colorInterpolationFilters="sRGB">
            <feColorMatrix values={knockMatrix(on.text, ink)} />
          </filter>
        </svg>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- the icon file comes from the site */}
      <img src={mark.src} alt="" width={px} height={px} style={{ width: px, height: px, filter: ink ? `url(#${knock})` : undefined }} />
    </span>
  );
}

/** Every pixel in the ink, as opaque as KNOCK makes it. */
function knockMatrix(ink: string, kind: keyof typeof KNOCK) {
  const { lift, keep } = KNOCK[kind];
  const [r, g, b] = hexRgb(ink).map((v) => (v / 255).toFixed(3));
  return `0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  ${0.2126 * lift} ${0.7152 * lift} ${0.0722 * lift} ${keep} 0`;
}

/*
  The poster's colours: the rival's own colour as the ground, exactly as they use it, and the words in the ink they
  write on it. `deep` is the colour every chart starts from: the same one where it can be read on the box (3:1),
  else their second colour, else the nearest step of the same hue that can, as strong as the first.
*/
export type Pair = { ground: string; text: string; deep: string; mark?: Own["mark"] };
type Lch = [number, number, number];

const toLinear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

function oklch(hex: string): Lch {
  const [r, g, b] = hexRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}

/** An OKLCH colour as hex, its chroma eased down until it fits in sRGB. */
function lchHex([L, C, h]: Lch): string {
  for (let c = C; ; c *= 0.94) {
    const A = c * Math.cos((h * Math.PI) / 180);
    const B = c * Math.sin((h * Math.PI) / 180);
    const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
    const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
    const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    if (c < 0.002 || rgb.every((v) => v >= -0.0005 && v <= 1.0005)) return rgbHex(rgb.map((v) => fromLinear(Math.min(1, Math.max(0, v)))) as RGB);
  }
}

const against = (hex: string, ground: string) => contrast(lum(hexRgb(hex)), lum(hexRgb(ground)));

/** The step of a hue, its chroma kept, whose contrast on a box is `target`. */
function stepAt(C: number, h: number, box: string, target: number): string {
  const onDark = lum(hexRgb(box)) < 0.18;
  let [near, far] = onDark ? [0.2, 0.99] : [0.97, 0.12];
  for (let step = 0; step < 18; step += 1) {
    const mid = (near + far) / 2;
    if (against(lchHex([mid, C, h]), box) >= target) far = mid;
    else near = mid;
  }
  return lchHex([far, C, h]);
}

/** A grey stays grey; any other hue keeps at least this much colour, so a chart never goes pale. */
const strong = (C: number) => (C < 0.03 ? C : Math.max(C, 0.12));

function pairFor(own: Own, dark: boolean): Pair {
  const box = dark ? DARK_BOX : "#ffffff";
  const swap = dark && own.paper ? own.paper : null;
  const ground = swap ?? own.ground;
  const text = swap ? own.ground : (own.text ?? (against(ground, "#ffffff") >= 4.5 ? "#ffffff" : INK));
  const lead = (dark ? own.dark : own.light) ?? ground;
  const [, C, h] = oklch(lead);
  return { ground, text, deep: against(lead, box) >= 3 ? lead : stepAt(strong(C), h, box, 3.2), mark: swap ? "melt" : own.mark };
}

/**
 * `n` shades of the poster's hue for a chart on its box, their own colour first and every one at least 3:1. A colour with
 * room steps toward the box; one that is already close to 3:1 steps away from it.
 */
export function shades(deep: string, n: number, dark: boolean) {
  if (n <= 1) return [deep];
  const box = dark ? DARK_BOX : "#ffffff";
  const [, C, h] = oklch(deep);
  const lead = against(deep, box);
  const end = lead >= 6 ? 3.2 : lead * 2.4;
  return Array.from({ length: n }, (_, at) => (at === 0 ? deep : stepAt(strong(C), h, box, lead + ((end - lead) * at) / (n - 1))));
}

/** The poster's colours, for the theme that is on. */
export function usePair(model: Branded): Pair {
  return pairFor(useOwn(model), useDark());
}

export const pairVars = (pair: Pair) =>
  ({
    "--pc-ground": pair.ground,
    "--pc-text": pair.text,
    "--pc-deep": pair.deep,
    "--pc-blend": pair.mark === "melt" ? "multiply" : "normal",
  }) as CSSProperties;
