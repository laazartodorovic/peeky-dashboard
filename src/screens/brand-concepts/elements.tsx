"use client";

import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";
import "./elements.css";

/*
  The Brand board's stickers (look in elements.css), after a type foundry's sticker sheet (bold
  colours, each outlined in a lighter tone of its own, big rounded figures in Allo): die-cut
  lettering and a ribbon, a sticker for each kind of buyer, a big-number card, a coin, a round
  badge with words round its edge, price cards and a sales tag. Each peels off and sticks down
  again anywhere on the board, after uiarc's sticker peel. With them, the readers that pull what
  they show out of a line. Nothing is invented: each reads only its line.
*/

/* ───────── Reading a line ───────── */

const STOP = new Set(["a", "an", "the", "of", "per", "and", "or", "to", "in", "on", "for", "with", "by", "at", "from", "billed"]);

/** The few words after a price, to the end of its phrase: "a member a month". */
function wordsAfter(rest: string, most: number): string {
  const words: string[] = [];
  for (const raw of rest.trim().split(/\s+/)) {
    if (!raw || /\d/.test(raw)) break;
    const word = raw.replace(/[.,;:!?)"”]+$/, "");
    if (word) words.push(word);
    if (word !== raw || words.length >= most) break;
  }
  while (words.length && STOP.has(words[words.length - 1].toLowerCase())) words.pop();
  return words.join(" ");
}

type Plan = { plan: string | null; price: string; per: string };

/** Every price in a line with its plan and what it is per; a price with no plan named keeps the one before ("or $30 billed monthly"). */
function plansOf(text: string): Plan[] {
  const found: Plan[] = [];
  let plan: string | null = null;
  for (const match of text.matchAll(/(?:\b([A-Z][\w+]*)\s+(?:is|costs|at|from)\s+)?(\$\d[\d,]*(?:\.\d{2})?)/g)) {
    if (match[1]) plan = match[1];
    const end = (match.index ?? 0) + match[0].length;
    found.push({ plan, price: match[2], per: wordsAfter(text.slice(end, end + 80), 6) });
  }
  return found.slice(0, 4);
}

/** A plan as a price card: its name, the price with what it is per, and one short line under it. */
type PriceCard = { plan: string; price: string; unit: string; note: string };

/**
 * Every priced plan as a card in the same three slots, so the cards read alike: the plan, the
 * price with "/mo" or "/yr" when the line says so, and one short line: how it is billed ("billed
 * yearly"), else who it is per, else what it comes with ("100 AI prompts"). Nothing is added
 * that the line does not say.
 */
export function priceCardsOf(text: string): PriceCard[] {
  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
  return plansOf(text)
    .slice(0, 3)
    .map((plan) => {
      const per = plan.per.toLowerCase();
      const billing = per.match(/\bbilled (yearly|monthly|annually)\b/)?.[1]?.replace("annually", "yearly") ?? null;
      const seat = per.match(/\b(?:a|per) (member|user|seat)\b/)?.[1] ?? null;
      const zero = /^\$0(?:\.0+)?$/.test(plan.price);
      const unit = zero ? "" : /\bmonth(?:ly)?\b/.test(per) ? "/mo" : /\b(?:year|yearly|annually)\b/.test(per) && !billing ? "/yr" : "";
      let note = billing ? `billed ${billing}` : seat ? `per ${seat}` : "";
      if (!note) {
        const sentence = sentences.find((part) => part.includes(plan.price));
        note = sentence?.match(/\bwith ([^,.;]+)/)?.[1]?.trim() ?? "";
      }
      return { plan: plan.plan ?? "Price", price: plan.price, unit, note };
    });
}

/** A plan the line sells by talking to sales rather than at a price: "Enterprise runs through …, by contacting sales". */
export function salesPlanOf(text: string): string | null {
  for (const sentence of text.match(/[^.!?]+[.!?]*/g) ?? []) {
    if (!/\bcontact(?:ing|s)?\s+(?:our\s+)?sales\b/i.test(sentence) || /\$\d/.test(sentence)) continue;
    const name = sentence.trim().match(/^([A-Z][\w+]*)\b/);
    if (name) return name[1];
  }
  return null;
}

/** A rating out of 5 and the words after it: "4.9/5 customer satisfaction rating". */
export function ratingOf(text: string): { num: string; cap: string } | null {
  const match = text.match(/(\d(?:\.\d+)?)\s*(?:\/|out of)\s*5\b/i);
  if (!match) return null;
  const end = (match.index ?? 0) + match[0].length;
  return { num: match[1], cap: wordsAfter(text.slice(end, end + 60), 4) };
}


/** The figures worth showing big, in order: a count with its words ("100+ language courses", "500m+ learners"), or a share. A year is not one. */
export function figuresOf(text: string, most = 2): Array<{ num: string; cap: string }> {
  const found: Array<{ num: string; cap: string }> = [];
  for (const match of text.matchAll(/(\d{1,3}(?:,\d{3})+\+?|\d+(?:\.\d+)?%|\d+(?:\.\d+)?\s(?:thousand|million|billion)\b|\d+(?:\.\d+)?[kmb]\b\+?|\d{3,}\+?)/gi)) {
    if (/^(?:19|20)\d\d$/.test(match[1])) continue;
    const end = (match.index ?? 0) + match[0].length;
    const cap = wordsAfter(text.slice(end, end + 80), 4);
    if (cap && !found.some((item) => item.num.replace("+", "") === match[1].replace("+", ""))) found.push({ num: match[1], cap });
    if (found.length >= most) break;
  }
  return found;
}

/* ───────── A sticker ───────── */

/** A die-cut sticker, tilted; it straightens when its plate is pointed at. */
export function Sticker({ tilt, className, label, children }: { tilt: number; className?: string; label?: string; children: ReactNode }) {
  return (
    <span className={cx("el-bc-stickers-s", className)} style={{ "--tilt": `${tilt}deg` } as CSSProperties} role={label ? "img" : undefined} aria-label={label}>
      {children}
    </span>
  );
}

/* ───────── Shapes ───────── */

/** A starburst on a 100-unit square: sharp points between two radii. */
function spikes(count: number, inner: number, outer: number, c = 50): string {
  const points: string[] = [];
  for (let i = 0; i < count * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / (count * 2)) * Math.PI * 2 - Math.PI / 2;
    points.push(`${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${points.join("L")}Z`;
}

/* The badge's edge: a starburst, its points rounded by the outline, as on the type foundry's sheet */
const BADGE_EDGE = spikes(18, 48, 56, 60);

/** A round badge with a starburst rim: a big figure in the middle, and words running round inside its edge. */
export function RoundBadge({ big, ring }: { big: string; ring: string }) {
  const id = useId();
  /* Repeat the words until they go all the way round */
  const words = `${ring} · `;
  const round = words.repeat(Math.max(1, Math.round(46 / words.length)));
  return (
    <svg className="el-bc-round" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        {/* The words run round well inside the rim's inner points (radius 48), so they never crowd its edge */}
        <path id={id} d="M60 60m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
      </defs>
      <path className="is-face" d={BADGE_EDGE} />
      <text className="el-bc-round-ring">
        <textPath href={`#${id}`} textLength={224} lengthAdjust="spacing">
          {round}
        </textPath>
      </text>
      <text className="el-bc-round-big" x="60" y="61" textAnchor="middle" dominantBaseline="central">
        {big}
      </text>
    </svg>
  );
}

/* ───────── Words as stickers: who it is for, what every ad does and never does ───────── */

/** Who the line sells to, each once, in its order: "individuals", "teams", "larger organizations". */
export function audiencesOf(text: string): string[] {
  const who: string[] = [];
  for (const match of text.matchAll(/\b(?:to|for)\s+([a-z][a-z\s-]*?)\s+on\s+[A-Z]/g)) {
    for (const part of match[1].split(/\s+(?:and|or)\s+|,\s*/)) {
      const name = part.trim().replace(/^(?:to|for)\s+/, "");
      /* "People" alone says nothing about who */
      if (name && name !== "people" && !who.includes(name)) who.push(name);
    }
  }
  return who.slice(0, 4);
}

/* Three small marks for who: one person, a few people, a building */
function WhoMark({ who }: { who: string }) {
  if (/\b(team|teams|groups?)\b/i.test(who)) {
    return (
      <svg className="el-bc-who-mark" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="7.5" cy="6.5" r="3" />
        <path d="M2 16.2c0-3 2.5-5 5.5-5s5.5 2 5.5 5c0 .5-.4.8-.8.8H2.8c-.4 0-.8-.3-.8-.8Z" />
        <circle cx="14" cy="7" r="2.5" />
        <path d="M14.4 11.3c2.2.2 3.8 1.9 3.8 4.3 0 .4-.3.7-.7.7h-3.1c.2-1.8-.1-3.6-1.3-4.7.4-.2.8-.3 1.3-.3Z" />
      </svg>
    );
  }
  if (/\b(organi[sz]ations?|compan(?:y|ies)|enterprises?|business(?:es)?|agenc(?:y|ies)|brands?)\b/i.test(who)) {
    return (
      <svg className="el-bc-who-mark" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 3.5c0-.8.7-1.5 1.5-1.5h6c.8 0 1.5.7 1.5 1.5V7h2.5c.8 0 1.5.7 1.5 1.5V18H4V3.5Zm3 2.2v1.6h1.6V5.7H7Zm3.4 0v1.6H12V5.7h-1.6ZM7 9.2v1.6h1.6V9.2H7Zm3.4 0v1.6H12V9.2h-1.6Zm3.6 1.2v1.6h1.5v-1.6H14ZM7 12.7v1.6h1.6v-1.6H7Zm3.4 0v1.6H12v-1.6h-1.6Zm3.6.9v1.6h1.5v-1.6H14Z" />
      </svg>
    );
  }
  return (
    <svg className="el-bc-who-mark" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="6.2" r="3.4" />
      <path d="M3.8 16.4c0-3.3 2.8-5.6 6.2-5.6s6.2 2.3 6.2 5.6c0 .5-.4.9-.9.9H4.7c-.5 0-.9-.4-.9-.9Z" />
    </svg>
  );
}

/** Who the brand is for, one sticker each: a mark for the kind of buyer, and the words. */
export function WhoPill({ who }: { who: string }) {
  return (
    <span className="el-bc-who">
      <WhoMark who={who} />
      <span className="el-bc-who-words">{who.charAt(0).toUpperCase() + who.slice(1)}</span>
    </span>
  );
}

/* ───────── A sticker you can peel off and stick down ───────── */

type Room = { minX: number; maxX: number; minY: number; maxY: number };
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Holds a sticker you can peel off and stick down again, after uiarc's sticker peel. Pointed at,
 * it lifts a little; pulled, it peels up (it rises, straightens, its shadow deepens) and follows
 * the hand, always inside its plate; let go, it sticks down where it was dropped. A double click
 * puts it back. From the keyboard, Enter picks it up or sticks it down, the arrows move it (Shift
 * for longer steps) and Escape puts it back.
 */
export function PeelSticker({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [carried, setCarried] = useState(false);
  const drag = useRef<{ px: number; py: number; x: number; y: number; k: number; room: Room } | null>(null);

  /** How much the sticker is scaled on screen (a layout may show it smaller), so it keeps up with the hand. */
  const scale = () => {
    const el = ref.current;
    return el && el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth || 1 : 1;
  };
  /** How far it may go from where it was put and still stay inside its plate. */
  const roomFrom = (x: number, y: number): Room => {
    const el = ref.current;
    const plate = el?.closest(".el-bc-show-plate");
    if (!el || !plate) return { minX: x, maxX: x, minY: y, maxY: y };
    const r = el.getBoundingClientRect();
    const p = plate.getBoundingClientRect();
    const k = scale();
    const pad = 8;
    return {
      minX: x - (r.left - p.left - pad) / k,
      maxX: x + (p.right - r.right - pad) / k,
      minY: y - (r.top - p.top - pad) / k,
      maxY: y + (p.bottom - r.bottom - pad) / k,
    };
  };
  const moveTo = (x: number, y: number, room: Room) => setAt({ x: clamp(x, room.minX, room.maxX), y: clamp(y, room.minY, room.maxY) });
  const putDown = () => {
    drag.current = null;
    setCarried(false);
  };

  return (
    <span
      ref={ref}
      role="button"
      tabIndex={0}
      aria-roledescription="sticker"
      aria-label={label}
      aria-pressed={carried}
      className={cx("el-peel", className, carried && "is-carried")}
      style={{ translate: `${at.x}px ${at.y}px` }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { px: event.clientX, py: event.clientY, x: at.x, y: at.y, k: scale(), room: roomFrom(at.x, at.y) };
        setCarried(true);
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (start) moveTo(start.x + (event.clientX - start.px) / start.k, start.y + (event.clientY - start.py) / start.k, start.room);
      }}
      onPointerUp={putDown}
      onPointerCancel={() => {
        const start = drag.current;
        if (start) setAt({ x: start.x, y: start.y });
        putDown();
      }}
      onDoubleClick={() => setAt({ x: 0, y: 0 })}
      onBlur={() => setCarried(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setCarried((value) => !value);
          return;
        }
        if (event.key === "Escape") {
          setAt({ x: 0, y: 0 });
          setCarried(false);
          return;
        }
        const step = event.shiftKey ? 40 : 10;
        const by = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, [number, number]>)[event.key];
        if (!by || !carried) return;
        event.preventDefault();
        moveTo(at.x + by[0], at.y + by[1], roomFrom(at.x, at.y));
      }}
    >
      {children}
    </span>
  );
}
