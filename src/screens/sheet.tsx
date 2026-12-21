"use client";

import Link from "next/link";
import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, X } from "./filled-icons";
import type { IconRef, SheetModel } from "@/models/overview";
import { CheckDiscIcon, DotDiscIcon } from "@/screens/glyphs";
import { Favicon, cx, fmt, plural } from "./ui";
import { CrossDiscIcon, TickDiscIcon } from "./disc-icons";
import { BrowserIcon, MegaphoneIcon, StarIcon } from "./icons";
import { Img } from "./parts";
import { Mark, pairVars, usePair, type Pair } from "./rival-colour";
import { findingPoints, reviewLines, reviewScoreIn, reviewsOfAnother, type PointGroup, type PointShare } from "@/lib/finding-points";
import { glue } from "@/lib/glue";

/*
  The finding modal: a dialog in the middle of the page. Its head is one flat colour: the rival's
  own when the finding is about one of them (the competitor page's Poster), else the finding's: green for what works,
  wine for what fails, brown for a change in the offer. Under it the finding is taken apart (lib/finding-points.ts):
  - a finding: a row per rival with what it says, and for counted ads one small ad card per ad read, the counted
    ones in the rival's colour; beside the name its live ads, or its review score, which opens its reviews;
  - a rival's reviews: the score in the head, what buyers praise and fault, and every rival on a line from 1 to 5,
    each opening its own reviews;
  then the stored ad line it rests on, the concept that answers it, and the sources.
*/

type Rival = SheetModel["rivals"][number];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Numbers worth the eye: prices, shares, "11 of the 16", scores, review counts. */
const FACTS = String.raw`\$[\d,.]*\d(?:\/\w+)?|\b\d[\d,.]*%|\b\d+ of (?:the |its )?\d+\b|\b\d(?:\.\d+)? out of 5\b|\b[\d,.]+K? (?:reviews|ratings)\b|\b(?:All|all) \d+\b|\b\d+-day\b`;

/** The line with the rivals' names and the numbers in ink. */
export function Marked({ text, names }: { text: string; names: readonly string[] }) {
  const known = [...names].sort((one, other) => other.length - one.length).map(escape);
  const parts = text.split(new RegExp(`(${[...known, FACTS].join("|")})`, "g"));
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="el-sh-mark">
            {glue(part)}
          </strong>
        ) : (
          <Fragment key={index}>{glue(part)}</Fragment>
        ),
      )}
    </>
  );
}

/** The rival a line names first, if any. */
function rivalIn(text: string, rivals: readonly Rival[]): Rival | null {
  let best: { rival: Rival; at: number } | null = null;
  for (const rival of rivals) {
    const at = text.toLowerCase().indexOf(rival.name.toLowerCase());
    if (at >= 0 && (!best || at < best.at)) best = { rival, at };
  }
  return best?.rival ?? null;
}

type Kind = "ads" | "reviews" | "site";

function kindOf(label: string): Kind {
  if (/ad library|\bads?\b/i.test(label)) return "ads";
  if (/trustpilot|review|g2|capterra|app store|reddit/i.test(label)) return "reviews";
  return "site";
}

function KindIcon({ kind }: { kind: Kind }) {
  if (kind === "ads") return <MegaphoneIcon className="el-sh-kind is-ads" />;
  if (kind === "reviews") return <StarIcon className="el-sh-kind is-reviews" />;
  return <BrowserIcon className="el-sh-kind is-site" />;
}

/** Where a source sits, without the rival's name: "QuillBot US Ad Library" reads "US Ad Library". */
function placeOf(label: string, rival: Rival | null): string {
  const place = rival ? label.replace(new RegExp(escape(rival.name), "i"), "").trim() : label;
  return place.replace(/^[\s·:,-]+|[\s·:,-]+$/g, "") || label;
}

/* ───────── The head ───────── */

/** A score out of 5 as five stars, filled to the score, in the head's own ink. */
function Stars({ score }: { score: number }) {
  return (
    <span className="el-sh-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((at) => (
        <span key={at} className="el-sh-star">
          <StarIcon className="el-sh-star-base" />
          <span className="el-sh-star-fill" style={{ width: `${Math.max(0, Math.min(1, score - at)) * 100}%` }}>
            <StarIcon className="el-sh-star-on" />
          </span>
        </span>
      ))}
    </span>
  );
}

type HeadProps = { title: string; faces: ReadonlyArray<{ name: string; icon: IconRef }>; close: () => void; children?: ReactNode };

function Head({ title, faces, close, children, className, pair }: HeadProps & { className?: string; pair?: Pair }) {
  return (
    <header className={cx("el-sh-head", className)} style={pair && pairVars(pair)}>
      <div className="el-sh-top">
        <span className="el-sh-faces">
          {faces.map((face) => (
            <Mark key={face.name} model={face} size={faces.length > 1 ? 28 : 40} on={pair} />
          ))}
        </span>
        <button type="button" className="el-sh-close" aria-label="Close" onClick={close}>
          <X strokeWidth={2} />
        </button>
      </div>
      <div className="el-sh-say">
        <h2 className="el-sh-title">{glue(title)}</h2>
        {children}
      </div>
    </header>
  );
}

/** The head of a finding about one brand: that brand's own colour, as on its Poster. */
function BrandHead({ brand, ...props }: HeadProps & { brand: { icon: IconRef } }) {
  return <Head {...props} pair={usePair(brand)} />;
}

/* ───────── A finding, a row per rival ───────── */

/** One small ad card per ad read, the counted ones in the rival's own colour. The line under it says the numbers. */
export function AdCards({ share, brand }: { share: PointShare; brand: { icon: IconRef } }) {
  return (
    <span className="el-sh-cards" style={pairVars(usePair(brand))} aria-hidden="true">
      {Array.from({ length: share.of }, (_, at) => (
        <span key={at} className={cx("el-sh-card", at < share.count && "is-on")} style={{ "--i": at } as CSSProperties} />
      ))}
    </span>
  );
}

/** Beside a name: its score, opening its reviews, or how many ads it runs. */
function Aside({ rival, about }: { rival: Rival; about: Kind }) {
  if (about === "reviews" && typeof rival.score === "number" && rival.openReview) {
    return (
      <button type="button" onClick={rival.openReview} className="el-btn el-btn-sm el-sh-aside" aria-label={`Reviews for ${rival.name}, ${rival.score.toFixed(1)} of 5`}>
        <StarIcon className="el-star" />
        {rival.score.toFixed(1)}
      </button>
    );
  }
  if (about === "ads" && rival.count) return <span className="el-sh-live">{glue(`${fmt(rival.count)} live ${plural(rival.count, "ad", "ads")}`)}</span>;
  return null;
}

function Points({ groups, people, about, single }: { groups: PointGroup[]; people: ReadonlyMap<string, Rival>; about: Kind; single: boolean }) {
  const names = [...people.keys()];
  return (
    <ul className="el-sh-rows">
      {groups.map((group, at) => {
        const who = group.who.flatMap((name) => people.get(name) ?? []);
        /* The head already says whose finding this is */
        const named = who.length > 0 && !single;
        return (
          <li key={at} className={cx("el-sh-row", !named && "is-plain")}>
            {named ? (
              <div className="el-sh-row-head">
                {who.map((rival) =>
                  rival.href ? (
                    <Link key={rival.name} href={rival.href} className="el-sh-who">
                      <Favicon icon={rival.icon} name={rival.name} size={20} />
                      {rival.name}
                    </Link>
                  ) : (
                    <span key={rival.name} className="el-sh-who">
                      <Favicon icon={rival.icon} name={rival.name} size={20} />
                      {rival.name}
                    </span>
                  ),
                )}
                {who.length === 1 ? <Aside rival={who[0]} about={about} /> : null}
              </div>
            ) : null}
            <div className="el-sh-lines">
              {group.lines.map((line) => (
                <div key={line.text} className="el-sh-line">
                  {line.share && who[0] ? <AdCards share={line.share} brand={who[0]} /> : null}
                  <p className="el-sh-text">
                    <Marked text={line.text} names={names} />
                  </p>
                </div>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────── A rival's reviews ───────── */

function ReviewPoints({ text, names }: { text: string; names: readonly string[] }) {
  return (
    <ul className="el-sh-feel">
      {reviewLines(text, names).map((line) => (
        <li key={line.text} className={cx("el-sh-feel-row", `is-${line.tone}`)}>
          {line.tone === "like" ? <TickDiscIcon className="el-sh-disc is-ok" /> : line.tone === "dislike" ? <CrossDiscIcon className="el-sh-disc is-no" /> : null}
          <p className="el-sh-text">
            {line.tone !== "plain" ? <span className="sr-only">{line.tone === "like" ? "Praise: " : "Complaint: "}</span> : null}
            <Marked text={line.text} names={names} />
          </p>
        </li>
      ))}
    </ul>
  );
}

type Scored = Rival & { score: number };

/**
 * How high each favicon stands over the line: on it when there is room, else on top of the ones it would cover.
 * `gap` is how far apart, in stars, two must be to stand side by side.
 */
function heights(rivals: readonly Scored[], gap: number): number[] {
  const placed: Array<{ score: number; level: number }> = [];
  return rivals.map((rival) => {
    let level = 0;
    while (placed.some((other) => other.level === level && Math.abs(other.score - rival.score) < gap)) level += 1;
    placed.push({ score: rival.score, level });
    return level;
  });
}

/** Every scored rival on one line from 1 to 5, stacked where scores meet; this one's stretch is filled in its colour. */
function ScoreLine({ rivals, current }: { rivals: readonly Scored[]; current: Scored }) {
  const [hot, setHot] = useState<Scored | null>(null);
  /* This rival first, so it stands on the line itself */
  const ordered = [current, ...rivals.filter((rival) => rival.name !== current.name).sort((one, other) => other.score - one.score)];
  const wide = heights(ordered, 0.22);
  const narrow = heights(ordered, 0.42);
  const told = hot ?? current;
  const place = (score: number) => `${((score - 1) / 4) * 100}%`;
  return (
    <section className="el-sh-sec" aria-label="Scores side by side">
      <div className="el-sh-sec-head">
        <h3 className="el-sh-h3">Next to the others</h3>
        <span className="el-sh-told">
          {told.name} <b>{told.score.toFixed(1)}</b>
        </span>
      </div>
      <div className="el-sh-scale" style={{ ...pairVars(usePair(current)), "--wide": Math.max(...wide) + 1, "--narrow": Math.max(...narrow) + 1 } as CSSProperties}>
        <div className="el-sh-scale-plot" onMouseLeave={() => setHot(null)}>
          {ordered.map((rival, at) => {
            const mine = rival.name === current.name;
            const style = { left: place(rival.score), "--w": wide[at], "--n": narrow[at] } as CSSProperties;
            const face = <Favicon icon={rival.icon} name={rival.name} size={22} />;
            return mine || !rival.openReview ? (
              <span key={rival.name} className={cx("el-sh-dot", mine && "is-mine")} style={style} onMouseEnter={() => setHot(rival)}>
                {face}
              </span>
            ) : (
              <button
                key={rival.name}
                type="button"
                className="el-sh-dot"
                style={style}
                aria-label={`${rival.name}, ${rival.score.toFixed(1)} of 5: open its reviews`}
                onClick={rival.openReview}
                onMouseEnter={() => setHot(rival)}
                onFocus={() => setHot(rival)}
                onBlur={() => setHot(null)}
              >
                {face}
              </button>
            );
          })}
        </div>
        <div className="el-sh-scale-line" aria-hidden="true">
          <span style={{ width: place(current.score) }} />
        </div>
        <div className="el-sh-scale-nums" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} style={{ left: place(star) }}>
              {star}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── The foot ───────── */

function AdLine({ quote, rival }: { quote: NonNullable<SheetModel["quote"]>; rival: Rival | null }) {
  return (
    <figure className="el-sh-sec el-sh-quote">
      <figcaption className="el-sh-sec-head">
        <h3 className="el-sh-h3">In their words</h3>
        <span className="el-sh-who is-small">
          {rival ? <Favicon icon={rival.icon} name={rival.name} size={16} /> : null}
          {quote.from}
        </span>
      </figcaption>
      <div className="el-sh-quote-ad">
        {quote.imageUrl ? <Img src={quote.imageUrl} className="el-sh-quote-pic" /> : null}
        <blockquote className="el-sh-quote-line">{glue(quote.text)}</blockquote>
      </div>
    </figure>
  );
}

function Answer({ concept }: { concept: NonNullable<SheetModel["concept"]> }) {
  return (
    <section className="el-sh-sec">
      <h3 className="el-sh-h3">Answer it with</h3>
      <Link href={concept.href} className="el-sh-answer">
        <Img src={concept.imageUrl} className="el-sh-answer-pic" />
        <span className="el-sh-answer-text">
          <span className="el-sh-answer-title">{glue(concept.title)}</span>
          <span className="el-sh-answer-say">{glue(concept.text)}</span>
        </span>
      </Link>
    </section>
  );
}

function Sources({ model }: { model: SheetModel }) {
  if (!model.links.length && !model.note) return null;
  return (
    <section className="el-sh-sec el-sh-sources">
      <h3 className="el-sh-h3">Sources</h3>
      {model.links.length ? (
        <div className="el-sh-links">
          {model.links.map((link) => {
            const rival = rivalIn(link.label, model.rivals);
            return (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" data-testid="overview-source" className="el-btn el-btn-sm el-sh-link">
                {rival ? <Favicon icon={rival.icon} name={rival.name} size={16} /> : <KindIcon kind={kindOf(link.label)} />}
                <span>{rival ? rival.name : link.label}</span>
                {rival ? <span className="el-sh-link-place">{placeOf(link.label, rival)}</span> : null}
                <ArrowUpRight className="el-sh-link-go" strokeWidth={1.75} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      ) : (
        <p className="el-sh-note">{glue(model.note ?? "")}</p>
      )}
    </section>
  );
}

/* ───────── The modal ───────── */

export function PeekySheet({ model }: { model: SheetModel }) {
  const { title, kind, blocks, rivals, own, close } = model;
  const people = new Map<string, Rival>(rivals.map((rival) => [rival.name, rival]));
  if (own && !people.has(own.name)) people.set(own.name, { ...own });
  const names = [...people.keys()];
  const body = blocks.map((block) => block.text).join(" ");

  /* A rival's reviews: whose they are is in the title, "GPTZero: charged after a free trial" (or two that have none, "OWYN and Kate Farms") */
  const whose = title.split(":")[0].toLowerCase();
  const reviewed = kind === "review" ? [...people.values()].filter((rival) => whose.includes(rival.name.toLowerCase())) : [];
  if (reviewed.length) {
    const [first] = reviewed;
    const found = reviewed.length > 1 || reviewsOfAnother(body, first.name) ? null : reviewScoreIn(body);
    const scored = rivals.filter((rival): rival is Scored => typeof rival.score === "number");
    const head = { title, faces: reviewed, close };
    return (
      <div className="el-sh">
        {reviewed.length > 1 ? (
          <Head className="is-review" {...head} />
        ) : (
          <BrandHead brand={first} {...head}>
            {found ? (
              <div className="el-sh-score">
                <span className="el-sh-score-num">{found.score.toFixed(1)}</span>
                <span className="el-sh-score-side">
                  <Stars score={found.score} />
                  <span>{found.count ? glue(`of 5, from ${found.count} reviews`) : "of 5"}</span>
                </span>
              </div>
            ) : null}
          </BrandHead>
        )}
        <div className="el-sh-body">
          <ReviewPoints text={body} names={names} />
          {found && scored.length > 1 ? <ScoreLine rivals={scored} current={{ ...first, score: found.score }} /> : null}
          {model.concept ? <Answer concept={model.concept} /> : null}
          <Sources model={model} />
        </div>
      </div>
    );
  }

  const sections = blocks.map((block) => ({ heading: block.heading, groups: findingPoints(block.text, names) }));
  const about = kind === "summary" ? "site" : kindOf([...model.links.map((link) => link.label), model.note ?? ""].join(" "));
  const faces = [...new Set(sections.flatMap((section) => section.groups.flatMap((group) => group.who)))].flatMap((name) => people.get(name) ?? []);
  const single = kind !== "summary" && faces.length === 1 && sections.every((section) => section.groups.every((group) => group.who.length === 1));
  const head = { title, faces: faces.slice(0, 5), close };
  return (
    <div className="el-sh">
      {single ? <BrandHead brand={faces[0]} {...head} /> : <Head className={`is-${kind}`} {...head} />}
      <div className="el-sh-body">
        {sections.map((section, at) => (
          <section key={section.heading ?? at} className="el-sh-sec">
            {section.heading ? (
              <h3 className="el-sh-h3 is-big">
                {/^what works/i.test(section.heading) ? <CheckDiscIcon className="el-sh-h-icon is-works" /> : <DotDiscIcon className="el-sh-h-icon is-offer" />}
                {section.heading}
              </h3>
            ) : null}
            <Points groups={section.groups} people={people} about={about} single={single} />
          </section>
        ))}
        {model.quote ? <AdLine quote={model.quote} rival={people.get(model.quote.from) ?? null} /> : null}
        {model.concept ? <Answer concept={model.concept} /> : null}
        <Sources model={model} />
      </div>
    </div>
  );
}
