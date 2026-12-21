"use client";

import { type ReactNode } from "react";
import { cx } from "../ui";
import { ICONS, LineInput, ResetLink, firstSentence, orderedFields, sentencesOf, type BrandLines } from "./shared";
import { RoundBadge, Sticker, WhoPill, audiencesOf, figuresOf, priceCardsOf, ratingOf, salesPlanOf } from "./elements";
import { ScriptIcon } from "../icons";
import "./layouts.css";

/*
  The Brand page under its heading (brand.tsx): the brand's main stickers loose on one 16:10 board,
  each free to be dragged anywhere on it and each read whole from its line, so nothing on it looks
  cut short or wrong; under it, every line as a text box that is always open, its label beside it.
  The board follows what is typed. The stickers themselves are in elements.tsx.
*/

type Props = { lines: BrandLines };

/** What each line is, in a few words, under its label. */
const LINE_WHAT: Record<string, string> = {
  promise: "What it says it does",
  audience: "Who it sells to",
  platform: "Where it shows up",
  proof: "Why people believe it",
  offer: "What it costs",
  cta: "What ads ask for",
  success: "What a good ad does",
  always: "What every ad does",
  never: "What ads never say",
};

/** The lines in the order they are written down: what the ad says first, the rules for every ad last. */
const LINE_ORDER = ["promise", "audience", "platform", "proof", "offer", "cta", "success", "always", "never"];
const linesInOrder = (lines: BrandLines) => [...orderedFields(lines, LINE_ORDER), ...lines.fields.filter((field) => !LINE_ORDER.includes(field.id))];

/** A line's icon, from the set the sidebar uses. */
function LineIcon({ id }: { id: string }) {
  const Icon = ICONS[id] ?? ScriptIcon;
  return <Icon className="el-bb-label-icon" />;
}

/** A sticker on the board: where it starts (a share of the board's width and height), and what it is. */
export type BoardItem = { key: string; x: number; y: number; tilt: number; label: string; small?: boolean; className: string; body: ReactNode };

/** A board item as its sticker, at its own tilt or one a layout asks for. */
export function stickerOf(item: BoardItem, tilt = item.tilt): ReactNode {
  return (
    <Sticker tilt={tilt} className={item.className}>
      {item.body}
    </Sticker>
  );
}

/** The promise's tagline: the words before its colon when they are short ("Think big. We'll take care of the details."), else its first sentence. */
export function taglineOf(text: string): string {
  const head = text.split(":")[0].trim();
  const line = head && head.length <= 64 && head.length < text.trim().length ? head : firstSentence(text);
  return /[.!?]$/.test(line) ? line : `${line}.`;
}

/** A big number as people write it on a sticker: "40 million" as 40M, "2 billion" as 2B, "500m+" as 500M+. */
const short = (num: string) =>
  num.replace(/[kmb](?=\+?$)/, (unit) => unit.toUpperCase()).replace(/^(\d+(?:\.\d+)?)\s*(million|billion|thousand)$/i, (_, n: string, unit: string) => `${n}${{ million: "M", billion: "B", thousand: "K" }[unit.toLowerCase() as "million"]}`);

/** The few words before a figure in its sentence, when they lead into it: "Trusted by". */
function leadInto(text: string, num: string): string | null {
  /* A point inside a number ("4.2 from 30,490 reviews") does not end the sentence */
  const sentence = (text.match(/(?:[^.!?]|\.(?=\d))+[.!?]*/g) ?? []).find((part) => part.includes(num));
  const before = sentence?.slice(0, sentence.indexOf(num)).trim() ?? "";
  return before && before.split(/\s+/).length <= 3 ? before.charAt(0).toUpperCase() + before.slice(1) : null;
}

/**
 * Only what can stand on its own, read whole from its line, so nothing on the board looks cut
 * short or wrong: the promise's tagline, its first sentence in die-cut letters and the rest on
 * a ribbon; who it is for, a sticker each with a mark for the kind of buyer; each figure the proof names as a sticker of its own, and the rating; a price card for
 * every plan, each in the same three slots, and the plan sold through sales as a tag. Platform,
 * CTA, success and the rules stay in the lines below. A line left empty leaves its sticker out.
 */
export function boardItems(lines: BrandLines): BoardItem[] {
  const items: BoardItem[] = [];
  const promise = lines.text("promise").trim();
  if (promise) {
    const [lead, ...rest] = sentencesOf(taglineOf(promise));
    items.push({
      key: "promise",
      x: 3,
      y: 5,
      label: lead,
      tilt: -4,
      className: "is-lettering",
      body: (
        <span className="el-bc-lettering">{lead}</span>
      ),
    });
    if (rest.length) {
      items.push({
        key: "promise-rest",
        x: 3,
        y: 26.5,
        label: rest.join(" "),
        tilt: 2,
      className: "is-ribbon",
      body: (
        <span className="el-bc-ribbon">{rest.join(" ")}</span>
      ),
      });
    }
  }
  /* Who it is for, a sticker each, loosely stacked */
  const spots = [
    { x: 22.5, y: 49.5, tilt: -4 },
    { x: 2.5, y: 56, tilt: 3 },
    { x: 4, y: 77, tilt: -2 },
    { x: 24, y: 88, tilt: 4 },
  ];
  audiencesOf(lines.text("audience")).forEach((who, at) => {
    items.push({
      key: `who-${at}`,
      x: spots[at].x,
      y: spots[at].y,
      small: true,
      label: `For ${who}`,
      tilt: spots[at].tilt,
      className: cx("is-who", `is-tone-${at}`),
      body: (
        <WhoPill who={who} />
      ),
    });
  });
  const proof = lines.text("proof");
  const [first, second] = figuresOf(proof, 2);
  if (first) {
    const lead = leadInto(proof, first.num);
    items.push({
      key: "figure",
      x: 49.5,
      y: 5,
      label: [lead, first.num, first.cap].filter(Boolean).join(" "),
      tilt: 5,
      className: "is-number",
      body: (
        <span className="el-bc-number">
          {lead ? <span className="el-bc-number-lead">{lead}</span> : null}
          <span className={cx("el-bc-number-big", first.num.length > 6 && "is-tight")}>{short(first.num)}</span>
          <span className="el-bc-number-cap">{first.cap}</span>
        </span>
      ),
    });
  }
  if (second) {
    /* "Trusted by 50,000 organizations and 40 million people": the second figure shares the first one's lead */
    const lead = leadInto(proof, second.num) ?? (first ? leadInto(proof, first.num) : null);
    items.push({
      key: "figure-2",
      x: 49,
      y: 36,
      small: true,
      label: [lead, second.num, second.cap].filter(Boolean).join(" "),
      tilt: -8,
      className: "is-coin",
      body: (
        <span className="el-bc-coin">
          {lead ? <span className="el-bc-coin-lead">{lead}</span> : null}
          <span className={cx("el-bc-coin-big", short(second.num).length > 4 && "is-tight")}>{short(second.num)}</span>
          <span className="el-bc-coin-cap">{second.cap}</span>
        </span>
      ),
    });
  }
  const rating = ratingOf(proof);
  if (rating) {
    items.push({
      key: "rating",
      x: 78.5,
      y: 12,
      label: `Rated ${rating.num} out of 5`,
      tilt: -10,
      className: "is-badge",
      body: (
        <RoundBadge big={rating.num} ring={`${rating.num} out of 5${rating.cap ? ` · ${rating.cap}` : ""}`} />
      ),
    });
  }
  const offer = lines.text("offer");
  /* Every plan its own price card, the same three slots each, side by side; the saving beside them */
  const row = [
    { x: 41.5, y: 67.5, tilt: -5 },
    { x: 59, y: 65.5, tilt: 3 },
    { x: 76.5, y: 68.5, tilt: 6 },
  ];
  priceCardsOf(offer).forEach((card, at) => {
    items.push({
      key: `price-${at}`,
      x: row[at].x,
      y: row[at].y,
      label: [card.plan, `${card.price}${card.unit}`, card.note].filter(Boolean).join(" "),
      tilt: row[at].tilt,
      className: cx("is-price", `is-tone-${at}`),
      body: (
        <span className="el-bc-price is-card">
          <span className="el-bc-price-plan">{card.plan}</span>
          <span className={cx("el-bc-price-big", card.price.length + card.unit.length / 2 > 5 && "is-tight")}>
            {card.price}
            {card.unit ? <span className="el-bc-price-unit">{card.unit}</span> : null}
          </span>
          <span className="el-bc-price-per">{card.note}</span>
        </span>
      ),
    });
  });
  const sales = salesPlanOf(offer);
  if (sales) {
    items.push({
      key: "sales",
      x: 70,
      y: 46,
      small: true,
      label: `${sales}: contact sales`,
      tilt: -2,
      className: "is-sales",
      body: (
        <span className="el-bc-sales">
          <b>{sales}</b> · Contact sales
        </span>
      ),
    });
  }
  return items;
}

/** The text box's parts (layouts.css). */
const PARTS = { input: "el-bb-input", frame: "el-bb-frame", wrap: "el-bb-box", grip: "el-bb-grip", actions: "el-bb-actions" };

/** Every line as a text box that is always open, its label beside it and, when a layout asks, something of its own in a margin after the box. */
export function LineList({ lines, className, aside }: Props & { className?: string; aside?: (id: string) => ReactNode }) {
  return (
    <section className={cx("el-bb-lines", className)} aria-label="Brand lines">
      <div className="el-bb-fields">
        {linesInOrder(lines).map((field) => (
          <div key={field.id} className="el-bb-field" data-line={field.id}>
            <div className="el-bb-label">
              <label htmlFor={`brand-${field.id}`} className="el-bb-label-name">
                <LineIcon id={field.id} />
                {field.label}
              </label>
              <span className="el-bv-what">{LINE_WHAT[field.id] ?? ""}</span>
              <ResetLink lines={lines} id={field.id} className="el-bb-reset" />
            </div>
            <LineInput lines={lines} id={field.id} parts={PARTS} />
            {aside ? <div className="el-bb-aside">{aside(field.id)}</div> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

