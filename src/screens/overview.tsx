"use client";

import Link from "next/link";
import { Fragment, useId, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronUp } from "./filled-icons";
import { AlertDiscIcon, BrowserIcon, MegaphoneIcon, StarIcon } from "./icons";
import type { CompetitorRow, Insight, OverviewModel } from "@/models/overview";
import { tidySource } from "@/screens/source-label";
import { CheckDiscIcon, CrossDiscIcon, DotDiscIcon } from "@/screens/glyphs";
import { Favicon, cx, fmt, plural } from "./ui";
import { Section } from "./parts";
import { MakeNext } from "./make-next";
import { glue, openingMarks } from "@/lib/glue";

/*
  Overview: a white page, light type and halo cards, plus colour where it carries meaning:
  1. the head: the brand's favicon beside its name, "Visit site";
  2. three numbers, a card each, each with its coloured icon in the top right corner (an
     orange megaphone, teal people, an amber star); a card jumps to its section;
  3. what to do as the cream spotlight: the title, the advice with its figures in green, the
     figures in three white boxes;
  4. competitors without a box: one grey line under the title
     with the total and the biggest share, a bar cut per rival, and the list under it as the bar's legend;
  5. findings as folds: closed, a line with the coloured disc,
     the title, the count and the findings' titles; open, each finding with its rival and source;
  6. what to make next: the picture, the title with the format as a pill to its right (an icon
     for its kind), the ad's words.
*/

const live = (row: CompetitorRow) => (row.stopped || row.count === null ? 0 : row.count);



/* ───────── 3. Chart ───────── */

/** Share of the total, rounded, with "<1%" for a sliver. */
function shareText(value: number, total: number) {
  if (total <= 0) return "0%";
  const share = (value / total) * 100;
  return share > 0 && share < 1 ? "<1%" : `${Math.round(share)}%`;
}

const PALETTE_SIZE = 10;

/* ───────── 4. What to do, and what to make next ───────── */

/** The advice text with each quoted figure set in green. */
function lit(text: string) {
  const parts = text.split(/(\$\d[\d,]*(?:\.\d+)?|\d+(?:\.\d+)?%|\d+-(?:day|week|month|year)\b)/gi);
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="el-fig">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Verbs that open an instruction in the advice ("Answer…", "show the price…", "Lead with…"). */
const ACTION_VERB =
  /^(lead|answer|show|keep|open|use|put|cut|test|try|add|drop|run|make|start|name|say|match|avoid|offer|give|move|price|pair|copy|quote|spell|tell|lean|swap|skip|stop|frame|anchor|launch|build|write|end|close)\b/i;
const PREPOSITION = /^(with|in|on|for|to|from|at|by|before|after|into|across|over|under|beside|inside)$/i;

type Advice = { what: string; how: string; kind: "lead" | "offer" | "fix" };

/**
 * The concrete instructions in the advice: each sentence that opens with a verb (cut at its first
 * comma) and each ", so <verb>…" tail. Each is split into what to do, the verb and its object up to
 * the first preposition (three or four words, highlighted), and how, the rest in plain type.
 * Tagged by what it answers: a complaint to fix (price, charge, cancel, trial, refund), an offer
 * (%, off, plan, saving), or something to lead with.
 */
function adviceIn(text: string): Advice[] {
  const found: Advice[] = [];
  const add = (clause: string) => {
    let short = clause.split(/,\s/)[0].replace(/[.;:\s]+$/, "").trim();
    // Keep the heading to three lines: a long instruction ends before its second "and" clause.
    if (short.length > 50) {
      for (const join of [" and the ", " and "]) {
        const at = short.indexOf(join);
        if (at >= 24 && at <= 50) {
          short = short.slice(0, at);
          break;
        }
      }
    }
    const words = short.split(/\s+/);
    if (words.length < 3) return;
    let cut = words.findIndex((word, index) => index > 1 && PREPOSITION.test(word));
    if (cut < 0 || cut > 4) cut = Math.min(3, words.length);
    const what = words.slice(0, cut).join(" ");
    const how = words.slice(cut).join(" ");
    if (found.some((item) => item.what === what)) return;
    const kind = /price|charge|cancel|trial|refund|complain/i.test(short) ? "fix" : /\d+%|\boff\b|plan|saving|offer|discount/i.test(short) ? "offer" : "lead";
    found.push({ what: what.charAt(0).toLowerCase() + what.slice(1), how, kind });
  };
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (ACTION_VERB.test(sentence)) add(sentence);
    const tail = sentence.match(/,\s*so\s+(.+)$/i)?.[1];
    if (tail && ACTION_VERB.test(tail)) add(tail);
  }
  // The two most concrete: an offer to answer and a complaint to fix come before what to lead with.
  const rank = { offer: 0, fix: 1, lead: 2 } as const;
  return found.sort((a, b) => rank[a.kind] - rank[b.kind]).slice(0, 2);
}

/** A written headline split into plain text and highlights: "{offer:answer 40–50% off}". */
function headlineParts(headline: string): Array<{ text: string; kind: Advice["kind"] | null }> {
  const parts: Array<{ text: string; kind: Advice["kind"] | null }> = [];
  let last = 0;
  for (const match of headline.matchAll(/\{(offer|fix|lead):([^}]+)\}/g)) {
    if (match.index > last) parts.push({ text: headline.slice(last, match.index), kind: null });
    parts.push({ text: match[2], kind: match[1] as Advice["kind"] });
    last = match.index + match[0].length;
  }
  if (last < headline.length) parts.push({ text: headline.slice(last), kind: null });
  return parts;
}

function AdviceIcon({ kind }: { kind: Advice["kind"] }) {
  if (kind === "fix") return <AlertDiscIcon className="el-act-icon is-fix" />;
  if (kind === "offer") return <DotDiscIcon className="el-act-icon is-offer" />;
  return <CheckDiscIcon className="el-act-icon is-lead" />;
}

/*
  The page's heading: the brand's bare favicon and name, then the headline
  the report wrote when there is one, else the two most concrete instructions from the advice, in
  one sentence of up to three lines. What to do is
  highlighted (a few words, in a light tint, led by a filled disc: amber dot for an offer to
  answer, red "!" for a complaint to fix, green tick for what to lead with); how to do it follows
  in plain type. A highlight opens the full summary. Without instructions, the advice is set.
*/
function WhatToDo({ model }: { model: OverviewModel }) {
  const { summary } = model;
  const advice = summary.find((block) => /^for\b/i.test(block.heading)) ?? summary[summary.length - 1] ?? null;
  const steps = advice ? adviceIn(advice.text) : [];
  // A headline the report wrote wins over the one put together from the advice. Its opening
  // "Brand, " is dropped here, since the favicon and the name lead every heading.
  const brandLead = new RegExp(`^${model.brandName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")},\\s*`, "i");
  const written = model.headline ? headlineParts(model.headline.replace(brandLead, "")) : null;
  const open = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    if (summary.length) model.openSummary();
  };
  return (
    <header className="el-todo-say" aria-label="What to do">
      <h1 className="el-say">
        <span className="el-say-brand">
          <Favicon icon={model.icon} name={model.brandName} size={30} />
          {model.brandName},
        </span>{" "}
        {written
          ? written.map((part, index) =>
              part.kind ? (
                <span key={index} className="whitespace-nowrap">
                  <span
                    role="button"
                    tabIndex={0}
                    className={cx("el-act", `is-${part.kind}`, part.text.length > 30 && "is-long")}
                    style={{ "--i": index } as CSSProperties}
                    data-testid="open-summary"
                    onClick={open}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") open(event);
                    }}
                  >
                    <AdviceIcon kind={part.kind} />
                    {part.text}
                  </span>
                  {openingMarks(written[index + 1]?.text)}
                </span>
              ) : (
                <Fragment key={index}>{index > 0 && written[index - 1].kind ? part.text.slice(openingMarks(part.text).length) : part.text}</Fragment>
              ),
            )
          : steps.length
            ? steps.map((step, index) => (
                <Fragment key={step.what}>
                  {index > 0 ? ", and " : null}
                  <span
                    role="button"
                    tabIndex={0}
                    className={cx("el-act", `is-${step.kind}`)}
                    style={{ "--i": index } as CSSProperties}
                    data-testid="open-summary"
                    onClick={open}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") open(event);
                    }}
                  >
                    <AdviceIcon kind={step.kind} />
                    {step.what}
                  </span>
                  {step.how ? ` ${step.how}` : null}
                </Fragment>
              ))
            : advice
              ? lit(advice.text)
              : model.lede}
        {!written && steps.length ? "." : null}
      </h1>
    </header>
  );
}

/* ───────── 5. Findings ───────── */

type Rivals = ReadonlyMap<string, CompetitorRow>;
/** The brand whose page this is, for a finding about its own ads */
type Own = Pick<CompetitorRow, "name" | "icon">;

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Where a finding comes from ("Predis.ai Trustpilot"), the rival it names first, and the label without it ("Trustpilot"). */
function provenance(row: Insight) {
  const names = row.evidence?.rivals ?? [];
  const raw = row.evidence?.links?.[0]?.label?.trim() || (row.source ? tidySource(row.source) : "");
  const lead = names.find((name) => raw.toLowerCase().includes(name.toLowerCase())) ?? names[0] ?? null;
  const source = names
    .reduce((text, name) => text.replace(new RegExp(escape(name), "gi"), ""), raw)
    .replace(/^[\s·:,-]+|[\s·:,-]+$/g, "")
    .replace(/\s{2,}/g, " ");
  return { names, lead, source: source || null };
}

/** The source's icon, in the colour of the number it feeds: ads orange, reviews amber, the rest teal. */
function SourceIcon({ source }: { source: string | null }) {
  if (source && /ad library|\bads?\b/i.test(source)) return <MegaphoneIcon className="el-frow-icon is-ads" />;
  if (source && /trustpilot|review|g2|capterra|app store|reddit/i.test(source)) return <StarIcon className="el-frow-icon is-reviews" />;
  return <BrowserIcon className="el-frow-icon is-site" />;
}

/*
  One finding inside an open fold, in two lines: the rival's bare favicon in the fold's icon
  column, the point with its source on the right, and its reason on one grey line under it.
*/
function FindingItem({ row, rivals, own, open }: { row: Insight; rivals: Rivals; own: Own; open: (row: Insight) => void }) {
  const { names, lead, source } = provenance(row);
  // A finding about the brand itself ("Grammarly's own ads are in Spanish") leads with the brand's icon
  const rival = (lead ? rivals.get(lead.toLowerCase()) : undefined) ?? (row.title.toLowerCase().includes(own.name.toLowerCase()) ? own : undefined);
  const more = names.length > 1 ? names.length - 1 : 0;
  return (
    <li>
      <button type="button" onClick={() => open(row)} className="el-fitem" data-testid="insight-row">
        <span className="el-fitem-lead">{rival ? <Favicon icon={rival.icon} name={rival.name} size={18} /> : null}</span>
        <span className="el-fitem-main">
          <span className="el-fitem-head">
            <span className="el-fitem-title">{glue(row.title)}</span>
            {source || more ? (
              <span className="el-fitem-src">
                {more ? <span className="el-fitem-more">+{more}</span> : null}
                {source ? (
                  <>
                    <SourceIcon source={source} />
                    {source}
                  </>
                ) : null}
              </span>
            ) : null}
          </span>
          <span className="el-fitem-body">{glue(row.body)}</span>
        </span>
      </button>
    </li>
  );
}

const FOLD_ICON = { works: CheckDiscIcon, fails: CrossDiscIcon, offer: DotDiscIcon } as const;

/*
  A fold: closed, the coloured disc, the title with its count,
  one grey line on how many findings and where from, the rivals' favicons, a chevron; open,
  the findings sit under the title.
  No box: folds are divided by hairlines.
*/
function Fold({ tone, title, rows, rivals, own, open }: { tone: keyof typeof FOLD_ICON; title: string; rows: Insight[]; rivals: Rivals; own: Own; open: (row: Insight) => void }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const Icon = FOLD_ICON[tone];
  const facts = rows.map(provenance);
  const faces = [
    ...new Map(
      facts
        .map((fact) => (fact.lead ? rivals.get(fact.lead.toLowerCase()) : undefined))
        .filter((rival): rival is CompetitorRow => Boolean(rival))
        .map((rival) => [rival.href, rival]),
    ).values(),
  ].slice(0, 3);
  /** The top finding's point, as a preview: the count is already beside the title. */
  const summary = rows[0]?.title ?? "";
  return (
    <div className={cx("el-fold", `is-${tone}`, expanded && "is-open")}>
      <button type="button" className="el-fold-bar" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded((value) => !value)}>
        <Icon className="el-fold-icon" />
        <span className="el-fold-text">
          <span className="el-fold-title">
            {title}
            <span className="el-count">{rows.length}</span>
          </span>
          <span className="el-fold-line">{summary}</span>
        </span>
        {faces.length ? (
          <span className="el-fold-faces" aria-hidden="true">
            {faces.map((rival) => (
              <Favicon key={rival.href} icon={rival.icon} name={rival.name} size={18} />
            ))}
          </span>
        ) : null}
        <ChevronDown aria-hidden="true" className="el-fold-chev" strokeWidth={1.75} />
      </button>
      {expanded ? (
        <ul id={id} className="el-fold-body">
          {rows.map((row, index) => (
            <FindingItem key={`${row.title}-${index}`} row={row} rivals={rivals} own={own} open={open} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Findings({ model, rivals }: { model: OverviewModel; rivals: Rivals }) {
  const own: Own = { name: model.brandName, icon: model.icon };
  const total = model.working.length + model.failing.length + model.offer.length;
  if (!total) return null;
  return (
    <Section id="el-works" title="Findings" count={model.working.length + model.failing.length} className="el-finds">
      <div className="el-folds">
        {model.working.length ? <Fold tone="works" title="What works" rows={model.working} rivals={rivals} own={own} open={model.open} /> : null}
        {model.failing.length ? <Fold tone="fails" title="What fails" rows={model.failing} rivals={rivals} own={own} open={model.open} /> : null}
        {model.offer.length ? <Fold tone="offer" title="Change in your offer" rows={model.offer} rivals={rivals} own={own} open={model.open} /> : null}
      </div>
    </Section>
  );
}

/* ───────── 6. Competitors ───────── */

const SHOWN = 5;

function Review({ row }: { row: CompetitorRow }) {
  const score = row.score !== null ? row.score.toFixed(1) : null;
  if (score && row.openReview) {
    return (
      <button type="button" onClick={row.openReview} className="el-btn el-btn-sm el-review" aria-label={`Reviews for ${row.name}, ${score} of 5`}>
        <StarIcon className="el-star" />
        {score}
      </button>
    );
  }
  if (score) {
    return (
      <span className="el-review el-review-text">
        <StarIcon className="el-star" />
        {score}
      </span>
    );
  }
  if (row.openReview) {
    return (
      <button type="button" onClick={row.openReview} className="el-btn el-btn-sm el-review" aria-label={`Reviews for ${row.name}`}>
        Read
      </button>
    );
  }
  return (
    <span className="el-review el-review-text el-faint" aria-label="No reviews read">
      –
    </span>
  );
}

/** One rival in the list. A peeking row only shows: it is hidden from the keyboard and screen readers. */
function RivalRow({
  row,
  leader,
  total,
  point,
  tone,
  mark,
  peek = false,
}: {
  row: CompetitorRow;
  leader: CompetitorRow | null;
  total: number;
  point: (href: string | null) => () => void;
  tone: (href: string) => CSSProperties;
  mark: (href: string) => string | false;
  peek?: boolean;
}) {
  const on = live(row) > 0;
  return (
    <li
      className={cx("el-list-row", !on && "is-quiet", mark(row.href), peek && "el-peek")}
      onMouseEnter={peek ? undefined : point(on ? row.href : null)}
      aria-hidden={peek || undefined}
      inert={peek || undefined}
    >
      <Link href={row.href} className="el-list-who" title={row.countLine} onFocus={point(on ? row.href : null)} onBlur={point(null)}>
        <Favicon icon={row.icon} name={row.name} size={18} />
        <span className="truncate">{row.name}</span>
        {row === leader ? <span className="el-pill">Leads</span> : null}
      </Link>
      <span className="el-list-num">{on ? `${fmt(live(row))} ${plural(live(row), "ad", "ads")}` : row.count === null ? "Not read" : "None live"}</span>
      <span className="el-list-pct">
        {on ? (
          <>
            <span className="el-legend-dot" style={tone(row.href)} aria-hidden="true" />
            {shareText(live(row), total)}
          </>
        ) : null}
      </span>
      <Review row={row} />
    </li>
  );
}

/*
  Competitors as one card: the total, a sentence on the biggest
  share, and one bar cut into a segment per rival (the leader in the megaphone's orange); the
  list under it is the bar's legend, each share led by its segment's colour. Pointing at a
  segment or a row lights the pair: the segment takes a ring in its own colour, the row its grey
  rectangle. Nothing else fades.
*/
function Competitors({ model }: { model: OverviewModel }) {
  const [all, setAll] = useState(false);
  const [hot, setHot] = useState<string | null>(null);
  const rows = model.competitors;
  if (!rows.length) return null;
  const running = rows.filter((row) => live(row) > 0).sort((a, b) => live(b) - live(a));
  const ordered = [...running, ...rows.filter((row) => live(row) === 0)];
  const shown = all ? ordered : ordered.slice(0, SHOWN);

  const total = running.reduce((sum, row) => sum + live(row), 0);
  const leader = running[0] ?? null;
  const slot = new Map(running.map((row, index) => [row.href, index]));
  const tone = (href: string) => ({ "--c": `var(--el-c${(slot.get(href) ?? 0) % PALETTE_SIZE})` }) as CSSProperties;
  const mark = (href: string) => hot === href && "is-hot";
  const point = (href: string | null) => () => setHot(href);
  /** Collapsed, the next rival peeks out under the fade, behind "Show all". Pointing at the
      segment of a rival that is not listed puts that rival in the peek's place, in focus. */
  const hiddenHot = !all && hot !== null && !shown.some((row) => row.href === hot) ? (ordered.find((row) => row.href === hot) ?? null) : null;
  const peek = !all && ordered.length > SHOWN ? (hiddenHot ?? ordered[SHOWN]) : null;
  return (
    <Section id="el-rivals" title="Competitors" count={rows.length}>
      <div className="el-card el-rivals-card el-box">
        {leader ? (
          <div className="el-rivals-top">
            <dl className="el-rivals-stats">
              <div className="el-rstat">
                <dt>Live ads</dt>
                <dd>{fmt(total)}</dd>
              </div>
              <div className="el-rstat">
                <dt>Per rival</dt>
                <dd>{fmt(Math.round(total / running.length))}</dd>
              </div>
              {model.totals.averageScore !== null ? (
                <div className="el-rstat">
                  <dt>Average review</dt>
                  <dd>
                    {model.totals.averageScore.toFixed(1)}
                    <span className="el-unit">of 5</span>
                  </dd>
                </div>
              ) : null}
            </dl>
            <div className="el-meter" onMouseLeave={point(null)}>
              {running.map((row) => (
                <Link
                  key={row.href}
                  href={row.href}
                  className={cx("el-meter-seg", mark(row.href))}
                  style={{ ...tone(row.href), flexGrow: live(row) }}
                  aria-label={`${row.name}: ${fmt(live(row))} live ads, ${shareText(live(row), total)}`}
                  onMouseEnter={point(row.href)}
                  onFocus={point(row.href)}
                  onBlur={point(null)}
                />
              ))}
            </div>
          </div>
        ) : null}
        <div className={cx("el-peekable", peek && "is-collapsed")}>
          <ul className="el-list" onMouseLeave={point(null)}>
            {shown.map((row) => (
              <RivalRow key={row.href} row={row} leader={leader} total={total} point={point} tone={tone} mark={mark} />
            ))}
            {peek ? <RivalRow key={peek.href} row={peek} leader={leader} total={total} point={point} tone={tone} mark={mark} peek /> : null}
          </ul>
          {ordered.length > SHOWN ? (
            <div className="el-peek-foot">
              <button type="button" className="el-btn el-btn-sm" aria-expanded={all} onClick={() => setAll((value) => !value)}>
                {all ? "Show fewer" : `Show all ${ordered.length}`}
                {all ? (
                  <ChevronUp aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />
                ) : (
                  <ChevronDown aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />
                )}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}

/* ───────── Page ───────── */

export function PeekyOverview({ model }: { model: OverviewModel }) {
  const rivals: Rivals = new Map(model.competitors.map((row) => [row.name.toLowerCase(), row]));
  return (
    <div className="el-page">
      <WhatToDo model={model} />
      <Competitors model={model} />
      <Findings model={model} rivals={rivals} />
      <MakeNext model={model} />
      {model.sheet}
    </div>
  );
}
