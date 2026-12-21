"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "./filled-icons";
import type { Insight } from "@/models/overview";
import type { CompetitorDetailModel, CompetitorShare } from "@/models/competitor-detail";
import { Favicon, cx, fmt, plural } from "./ui";
import { KindDiscs, kindOf } from "./make-next";
import { Img, Section } from "./parts";
import { AdCards, Marked } from "./sheet";
import { CrossDiscIcon, TickDiscIcon } from "./disc-icons";
import { BulbIcon, EyeIcon, GridIcon, PeopleIcon, PictureIcon, StarIcon, VideoIcon } from "./icons";
import { useDark } from "@/components/use-theme";
import { pointsAbout } from "@/lib/finding-points";
import { glue } from "@/lib/glue";
import { Mark, pairVars, shades, usePair, type Pair } from "./rival-colour";
import { useDrawn } from "./use-drawn";

/*
  A competitor's page: one stacked page under a poster, with their share, ad mix and score drawn in the
  poster's colour. No head and no tabs: the poster carries their name, links, the line they repeat most and three figures,
  on their own brand colour tuned in OKLCH. Under it, what they sell as a lead, their share of the live ads as a waffle,
  what they run as a ring, the lines they repeat, their ads, the score on a gauge beside what buyers say, Details as one
  open list, the creators, and what works and what fails. Each section is a title with its count over a white box, 56px
  apart. Only what was read is said.

  Motion: the poster's line leads and its figures follow, over by 400ms, while
  the name, the links and everything under the poster stand still from the start; each chart draws once, when it is reached;
  buttons give under a press. Reduced motion turns all of it off (theme.css).
*/

type P = { model: CompetitorDetailModel };

const pct = (share: number | null) => (share === null ? null : share > 0 && share < 0.01 ? "<1%" : `${Math.round(share * 100)}%`);

function mediaGlyph(label: string, className: string) {
  const name = label.toLowerCase();
  if (name.includes("video")) return <VideoIcon className={className} />;
  if (name.includes("carousel") || name.includes("catalog")) return <GridIcon className={className} />;
  return <PictureIcon className={className} />;
}

function Stars({ score, size }: { score: number; size: number }) {
  return (
    <span className="el-cr-stars" style={{ "--s": `${size}px` } as CSSProperties} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((at) => (
        <span key={at} className="el-cr-star">
          <StarIcon className="el-cr-star-base" />
          <span className="el-cr-star-fill" style={{ width: `${Math.min(1, Math.max(0, score - at)) * 100}%` }}>
            <StarIcon className="el-cr-star-on" />
          </span>
        </span>
      ))}
    </span>
  );
}

/*
  The Poster's page: no head and no tabs. The poster carries the name, the links, the line they
  repeat and three figures; what they sell follows as a lead, and everything else is stacked under it.
*/
function Stack({ accent, children }: { accent: string; children: ReactNode }) {
  /* Their own colour leads every chart under the poster, so the page stays one family */
  const brand = { "--bc-accent": accent, "--pc-deep": accent } as CSSProperties;
  return (
    <div className="el-page el-cr el-cv" style={brand}>
      {children}
    </div>
  );
}

/** A white box whose chart draws once, the first time the reader gets to it. */
function ChartBox({ className, children }: { className: string; children: ReactNode }) {
  const ref = useDrawn<HTMLDivElement>();
  return (
    <div ref={ref} className={cx("el-box el-cr-box", className)}>
      {children}
    </div>
  );
}

/** Delays whose gaps shrink as a group goes on, so it reads as one wave and not a queue. `within` is when the last one starts. */
const wave = (at: number, count: number, within: number) => ({ "--d": `${Math.round(within * (1 - (1 - at / Math.max(count - 1, 1)) ** 2))}ms` }) as CSSProperties;

const byCount = (rows: CompetitorShare[]) => [...rows].sort((a, b) => (b.count ?? b.share ?? 0) - (a.count ?? a.share ?? 0));
/* ───────── Poster ───────── */

/* "14,869" as "14.9k", so a figure's label stays on one line */
const short = (n: number) => (n >= 100000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : fmt(n));

/*
  What their ads say: the lines they repeat set as quotes with their share, and, when there are
  several, their calls to action shaped like the buttons under an ad. Hidden with no line to show.
*/
function SaySection({ model, shown }: P & { shown: string }) {
  const lines = model.ads.repeats.filter((row) => row.label !== shown);
  /* A lone call to action is shown on its ad below, not as a section of one button */
  const ctas = model.ads.ctas.length > 1 ? model.ads.ctas : [];
  if (!lines.length) return null;
  return (
    <Section id="el-cv-say" title="What their ads say" className="el-cr-sec">
      <ChartBox className="el-cv-say">
        {lines.map((row, at) => (
          <figure key={row.label} className="el-cv-say-item" style={wave(at, lines.length, 120)}>
            <blockquote className="el-cv-say-line">{row.label}</blockquote>
            <figcaption className="el-cv-say-meta">
              {row.share !== null ? (
                <span className="el-cv-say-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(4, Math.round(row.share * 100))}%` }} />
                </span>
              ) : null}
              <span>
                {row.count !== null && row.of !== null ? `In ${row.count} of ${row.of} ads read` : (row.detail ?? "Repeated")}
                {row.share !== null ? <b>{pct(row.share)}</b> : null}
              </span>
            </figcaption>
          </figure>
        ))}
        {ctas.length ? (
          <div className="el-cv-say-ctas">
            <p className="el-cv-say-sub">Their calls to action</p>
            <ul className="el-cv-say-btns">
              {ctas.map((row) => (
                <li key={row.label} className="el-cv-say-btn">
                  <span className="el-cv-adbtn">{row.label}</span>
                  <span className="el-cv-say-share">{row.count !== null && row.of !== null ? `${row.count} of ${row.of} ${plural(row.of, "ad", "ads")}` : (row.detail ?? "")}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </ChartBox>
    </Section>
  );
}

/*
  Their stored ads as the overview's Make next cards: a square picture on the left with the kind of ad on
  it, two lines of the ad's words beside it and the Ad Library button under them. The picture is the ad's own; when
  none was kept, or its link has expired, a cover in the poster's colour with their mark. Three show;
  Show all opens the rest when more were stored.
*/
const ADS_SHOWN = 3;

function PosterAds({ model, pair }: P & { pair: Pair }) {
  const { stored, read, note } = model.ads;
  const [all, setAll] = useState(false);
  const line = read !== null && read > stored.length ? `${stored.length} stored of ${fmt(read)} read` : undefined;
  const shown = all ? stored : stored.slice(0, ADS_SHOWN);
  return (
    <Section id="el-cv-ads" title="Their ads" count={stored.length || undefined} note={line} className="el-cr-sec">
      {stored.length ? (
        <>
          <ul className="el-cv-posts">
            {shown.map((ad, at) => (
              <li key={ad.id} className={cx("el-box el-cr-box el-cv-post", at >= ADS_SHOWN && "is-more")} style={at >= ADS_SHOWN ? wave(at - ADS_SHOWN, stored.length - ADS_SHOWN, 120) : undefined}>
                <span className="el-cv-post-thumb" style={pairVars(pair)} aria-hidden="true">
                  <Mark model={model} size={40} on={pair} />
                  {ad.imageUrl ? <Img src={ad.imageUrl} className="el-cv-post-pic" /> : null}
                  <KindDiscs kind={kindOf(ad.format)} />
                </span>
                <div className="el-cv-post-main">
                  <p className="el-cv-post-text">
                    <span className="sr-only">{ad.format}: </span>
                    {glue(ad.text)}
                  </p>
                  {ad.libraryUrl ? (
                    <a href={ad.libraryUrl} target="_blank" rel="noreferrer" className="el-cv-pill">
                      Ad Library
                      <ArrowUpRight aria-hidden="true" className="el-cv-pill-icon" strokeWidth={1.75} />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {stored.length > ADS_SHOWN ? (
            <div className="el-cv-more">
              <button type="button" className="el-btn el-btn-sm" aria-expanded={all} onClick={() => setAll((value) => !value)}>
                {all ? "Show fewer" : `Show all ${stored.length}`}
                {all ? <ChevronUp aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} /> : <ChevronDown aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />}
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <p className="el-cr-quiet">
          {note ?? `No ad was stored for ${model.name}.`}{" "}
          <a href={model.libraryUrl} target="_blank" rel="noreferrer" className="el-cv-pill">
            Their Ad Library
            <ArrowUpRight aria-hidden="true" className="el-cv-pill-icon" strokeWidth={1.75} />
          </a>
        </p>
      )}
    </Section>
  );
}

/* The creators whose ads run on their page, each a card: their own picture over an initial, the name and what they do, and a button to the ads */
function PosterCreators({ model }: P) {
  const { creators } = model.ads;
  if (!creators.length) return null;
  return (
    <Section id="el-cv-creators" title="Creators" count={creators.length} className="el-cr-sec">
      <ul className="el-cv-posts">
        {creators.map((creator) => (
          <li key={creator.name} className="el-box el-cr-box el-cv-creator">
            <span className="el-cv-creator-avatar" aria-hidden="true">
              {creator.name.slice(0, 1).toUpperCase()}
              {creator.imageUrl ? <Img src={creator.imageUrl} className="el-cv-creator-pic" /> : null}
            </span>
            <span className="el-cv-creator-text">
              <span className="el-cv-creator-name">{creator.name}</span>
              {creator.detail ? <span className="el-cv-creator-detail">{creator.detail}</span> : null}
            </span>
            <a href={creator.href ?? model.libraryUrl} target="_blank" rel="noreferrer" className="el-cv-pill">
              Ad Library
              <ArrowUpRight aria-hidden="true" className="el-cv-pill-icon" strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/*
  What buyers say: the number of reviews and the source as a link beside the title, then the score on its gauge with what
  they like and dislike beside it, in words alone, in one box. A star split, when one was stored, takes their place there.
*/
function PosterReviews({ model }: P) {
  const { reviews } = model;
  const source = reviews.sources.find((item) => item.href) ?? null;
  const feel = [...reviews.likes.map((text) => ({ text, good: true })), ...reviews.dislikes.map((text) => ({ text, good: false }))];
  if (model.score === null && !feel.length && !reviews.none) return null;
  const beside = model.score !== null && feel.length > 0 && !reviews.stars.length;
  const points = (
    <ul className={cx("el-cv-finds-list", beside ? "el-cv-dial-feel" : "el-cv-feel")}>
      {feel.map(({ text, good }) => (
        <li key={text} className="el-cv-find is-bare">
          <p className="el-cv-find-body is-plain">
            <span className="sr-only">{good ? "Praise: " : "Complaint: "}</span>
            {glue(text)}
          </p>
        </li>
      ))}
    </ul>
  );
  return (
    <Section
      id="el-cv-reviews"
      title="What buyers say"
      note={
        <span className="el-cv-rev-note">
          {model.score !== null && model.reviewCount !== null ? `${fmt(model.reviewCount)} ${plural(model.reviewCount, "review", "reviews")}` : null}
          {source?.href ? (
            <a href={source.href} target="_blank" rel="noreferrer" className="el-cv-pill">
              {source.label}
              <ArrowUpRight aria-hidden="true" className="el-cv-pill-icon" strokeWidth={1.75} />
            </a>
          ) : (
            (model.reviewSource ?? null)
          )}
        </span>
      }
      className="el-cr-sec"
    >
      {model.score !== null ? (
        <ChartBox className="el-cv-chart">
          <ScoreDial model={model} score={model.score}>
            {beside ? points : null}
          </ScoreDial>
        </ChartBox>
      ) : null}
      {feel.length && !beside ? points : null}
      {reviews.none ? <p className="el-cv-none">{glue(reviews.none)}</p> : null}
      {reviews.aim ? (
        <section className="el-why el-cr-aim" aria-label="Who to aim the ads at">
          <p className="el-why-title">Who to aim the ads at</p>
          <p className="el-why-text">{reviews.aim}</p>
        </section>
      ) : null}
      {reviews.note ? <p className="el-cr-quiet">{reviews.note}</p> : null}
    </Section>
  );
}

/*
  Details as one open list on the page: a label column and a value column, one rhythm for every
  row. Only what was read or written for them is shown.
*/
function PosterDetails({ model }: P) {
  const glance = (label: string) => {
    const row = model.glance.find((item) => item.label === label);
    return row?.read ? row.value : null;
  };
  const link = model.ads.destinations.length
    ? model.ads.destinations
        .slice(0, 3)
        .map((row) => row.label)
        .join(", ")
    : glance("Where they link");
  const rows: Array<{ label: string; icon: ReactNode; value: ReactNode }> = [
    ...(glance("Who they speak to") ? [{ label: "Who they speak to", icon: <PeopleIcon className="el-cv-dl-icon" />, value: glance("Who they speak to") }] : []),
    ...(glance("How it works") ? [{ label: "How it works", icon: <BulbIcon className="el-cv-dl-icon" />, value: glance("How it works") }] : []),
    ...(link ? [{ label: "Where they link", icon: <GridIcon className="el-cv-dl-icon" />, value: link }] : []),
    ...(glance("Whose page") ? [{ label: "Whose page", icon: <EyeIcon className="el-cv-dl-icon" />, value: glance("Whose page") }] : []),
  ];
  if (!rows.length) return null;
  return (
    <Section id="el-cv-details" title="Details" className="el-cr-sec">
      <dl className="el-cv-dl">
        {rows.map((row) => (
          <div key={row.label} className="el-cv-dl-row">
            <dt>
              {row.icon}
              {row.label}
            </dt>
            <dd>{typeof row.value === "string" ? glue(row.value) : row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/*
  One kind of finding as its own section, a card each: what this rival does, with a small ad card per ad read and the
  counted ones in its colour, and at the right the other rivals the finding names, each opening its own page.
*/
function FindingSection({ model, id, title, rows, good }: P & { id: string; title: string; rows: Insight[]; good: boolean }) {
  if (!rows.length) return null;
  const names = [model.name, model.ownName, ...model.peers.map((peer) => peer.name)].filter(Boolean);
  return (
    <Section id={id} title={title} count={rows.length} className="el-cr-sec">
      <ul className="el-cv-finds-list el-cv-cards">
        {rows.map((row, at) => {
          const { lines, others } = pointsAbout(row.body, model.name, names);
          const peers = others.flatMap((name) => model.peers.find((peer) => peer.name === name) ?? []);
          return (
            <li key={`${row.title}-${at}`} className={cx("el-cv-find", good ? "is-good" : "is-fails")}>
              {good ? <TickDiscIcon className="el-cv-find-icon" /> : <CrossDiscIcon className="el-cv-find-icon" />}
              <div className="el-cv-find-main">
                <div className="el-cv-find-top">
                  <h3 className="el-cv-find-title">{glue(row.title)}</h3>
                  {peers.length ? (
                    <span className="el-cv-find-peers" role="group" aria-label="Rivals this is also about">
                      {peers.map((peer) => (
                        <Link key={peer.name} href={peer.href} title={peer.name} aria-label={peer.name} className="el-cv-find-peer">
                          <Favicon icon={peer.icon} name={peer.name} size={18} />
                        </Link>
                      ))}
                    </span>
                  ) : null}
                </div>
                {lines.map((line) => (
                  <div key={line.text} className="el-cv-find-line">
                    <p className="el-cv-find-body">
                      <Marked text={line.text} names={[]} />
                    </p>
                    {line.share ? <AdCards share={line.share} brand={model} /> : null}
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/* What works (their ads and reviews), then what fails, each its own section */
function PosterFindings({ model }: P) {
  const { ads, reviews, fails } = model.findings;
  return (
    <>
      <FindingSection model={model} id="el-cv-works" title={`What works for ${model.name}`} rows={[...ads, ...reviews.filter((row) => row.body !== model.reviews.none)]} good />
      <FindingSection model={model} id="el-cv-fails" title={`What fails for ${model.name}`} rows={fails} good={false} />
    </>
  );
}

/* ───────── Charts ───────── */

/*
  One slice of the ring, its corners rounded like the meter's segments: the slice is drawn smaller by the corner's radius
  and its outline, joined round, brings it back to size. Both sides run parallel, so every gap is as wide inside as outside.
*/
function slice(from: number, to: number, gap: number, corner: number) {
  const outer = RING.outer - corner;
  const inner = RING.inner + corner;
  const inset = gap / 2 + corner;
  const at = (radius: number, turn: number, side: 1 | -1) => {
    const angle = turn * 2 * Math.PI + side * Math.asin(inset / radius);
    return `${(68 + radius * Math.sin(angle)).toFixed(2)} ${(68 - radius * Math.cos(angle)).toFixed(2)}`;
  };
  const long = to - from > 0.5 ? 1 : 0;
  return `M ${at(outer, from, 1)} A ${outer} ${outer} 0 ${long} 1 ${at(outer, to, -1)} L ${at(inner, to, -1)} A ${inner} ${inner} 0 ${long} 0 ${at(inner, from, 1)} Z`;
}
const RING = { outer: 64, inner: 45, gap: 3.5, corner: 4.5 };

/* The mix as a ring, a colour per kind. Shares that fall short of the whole leave the rest of the ring grey */
function Ring({ mix, tones }: { mix: CompetitorShare[]; tones: string[] }) {
  const sum = mix.reduce((all, row) => all + (row.share ?? 0), 0);
  const total = Math.max(1, sum);
  const parts = mix.map((row, at) => ({ key: row.label, part: (row.share ?? 0) / total, colour: tones[at] })).filter((row) => row.part > 0);
  if (sum < 0.995) parts.push({ key: "rest", part: 1 - sum, colour: "var(--el-fill-2)" });
  const starts = parts.map((_, at) => parts.slice(0, at).reduce((all, row) => all + row.part, 0));
  /* The whole ring shows through one round stroke, which sweeps clockwise from the top as it draws */
  const sweep = useId();
  const middle = (RING.outer + RING.inner) / 2;
  return (
    <svg viewBox="0 0 136 136" className="el-cv-ring" aria-hidden="true">
      <mask id={sweep} maskUnits="userSpaceOnUse" x="0" y="0" width="136" height="136">
        <circle cx="68" cy="68" r={middle} pathLength={1} className="el-cv-ring-sweep" transform="rotate(-90 68 68)" />
      </mask>
      <g mask={`url(#${sweep})`}>
        {parts.length === 1 ? (
          <circle cx="68" cy="68" r={middle} fill="none" stroke={parts[0].colour} strokeWidth={RING.outer - RING.inner} />
        ) : (
          parts.map((row, at) => {
            /* A thin slice gets smaller corners, so it never turns inside out */
            const corner = Math.max(0.5, Math.min(RING.corner, (row.part * 2 * Math.PI * RING.inner - RING.gap) / 2 - 0.4));
            return <path key={row.key} d={slice(starts[at], starts[at] + row.part, RING.gap, corner)} fill={row.colour} stroke={row.colour} strokeWidth={corner * 2} strokeLinejoin="round" />;
          })
        )}
      </g>
    </svg>
  );
}

/* The score on a half dial, with a tick at each whole star */
function Gauge({ score }: { score: number }) {
  const at = Math.min(1, Math.max(0, score / 5));
  const R = 84;
  const point = (to: number, radius = R) => {
    const a = Math.PI * (1 - to);
    return [100 + radius * Math.cos(a), 100 - radius * Math.sin(a)];
  };
  const arc = (to: number) => {
    const [x, y] = point(to);
    return `M 16 100 A ${R} ${R} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
  };
  return (
    <svg viewBox="0 0 200 108" className="el-cv-gauge" aria-hidden="true">
      <path d={arc(1)} className="el-cv-gauge-base" />
      {at > 0 ? <path d={arc(at)} pathLength={1} className="el-cv-gauge-fill" /> : null}
      {[1, 2, 3, 4].map((star) => {
        const [x1, y1] = point(star / 5, R - 16);
        const [x2, y2] = point(star / 5, R - 21);
        return <line key={star} x1={x1} y1={y1} x2={x2} y2={y2} className="el-cv-gauge-tick" />;
      })}
    </svg>
  );
}

function ShareChart({ model }: P) {
  if (model.liveAds === null || model.totalAds <= 0) return null;
  const share = model.liveAds / model.totalAds;
  const filled = Math.max(share > 0 ? 1 : 0, Math.round(share * 100));
  // An even split of the scan between every brand in it (`rivals` counts them all, theirs included): the yardstick the grid is read against
  const even = model.rivals > 1 ? Math.round(100 / model.rivals) : 0;
  const versus = even ? (share >= 1 / model.rivals ? "more than" : "less than") : null;
  return (
    <Section id="el-cv-share" title="Share of all live ads" note={model.rank !== null ? `#${model.rank} of ${model.rivals} rivals` : undefined} className="el-cr-sec">
      <ChartBox className="el-cv-chart">
        <p className="el-cv-chart-num">
          <b>{pct(share)}</b>
          <span>
            {fmt(model.liveAds)} of the {fmt(model.totalAds)} live US ads in this scan
          </span>
        </p>
        <span className="el-cv-waffle" role="img" aria-label={`${pct(share)} of all live ads in this scan`}>
          {Array.from({ length: 100 }, (_, at) => (
            <span key={at} className={cx(at < filled && "is-on", at >= filled && at < even && "is-even")} style={at < filled ? wave(at, filled, 320) : undefined} />
          ))}
        </span>
        {versus ? (
          <p className="el-cv-even">
            {filled < even ? <span className="el-cv-even-key" aria-hidden="true" /> : null}
            An even split between the {model.rivals} brands would be {even}% each, so {model.name} runs {versus} its share.
          </p>
        ) : null}
      </ChartBox>
    </Section>
  );
}

function MixChart({ model, pair }: P & { pair: Pair }) {
  const dark = useDark();
  const mix = byCount(model.ads.media);
  if (!mix.length) return null;
  const tones = shades(pair.deep, mix.length, dark);
  const read = model.ads.read;
  return (
    <Section id="el-cv-mix" title="What they run" count={mix.length} className="el-cr-sec">
      <ChartBox className="el-cv-chart">
        <div className="el-cv-mix">
          <span className="el-cv-ring-wrap">
            <Ring mix={mix} tones={tones} />
            <span className="el-cv-ring-mid">
              <b>{read !== null ? fmt(read) : "–"}</b>
              {read !== null ? plural(read, "ad read", "ads read") : "ads read"}
            </span>
          </span>
          <ul className="el-cv-legend" aria-label="Ad mix">
            {mix.map((row, at) => (
              <li key={row.label} className="el-cv-legend-row">
                <span className="el-cv-legend-dot" style={{ background: tones[at] }} aria-hidden="true" />
                <span className="el-cv-legend-name">
                  {mediaGlyph(row.label, "el-cv-legend-icon")}
                  {row.label}
                </span>
                <span className="el-cv-legend-num">{row.count !== null ? `${row.count} ${plural(row.count, "ad", "ads")}` : ""}</span>
                <b className="el-cv-legend-pct">{pct(row.share) ?? ""}</b>
              </li>
            ))}
          </ul>
        </div>
      </ChartBox>
    </Section>
  );
}

/* The gauge with the figure and stars inside; beside it the star split when it was stored, or what the page puts there */
function ScoreDial({ model, score, children }: P & { score: number; children?: ReactNode }) {
  const stars = model.reviews.stars;
  return (
    <div className={cx("el-cv-score", !stars.length && !children && "is-solo")}>
      <span className="el-cv-gauge-wrap">
        <Gauge score={score} />
        <span className="el-cv-gauge-num">
          <b>{score.toFixed(1)}</b>
          <Stars score={score} size={14} />
        </span>
      </span>
      {stars.length ? (
        <ul className="el-cv-stars" aria-label="Reviews by stars">
          {stars.map((row) => (
            <li key={row.label} className="el-cv-stars-row">
              <span className="el-cv-stars-label">{row.label}</span>
              <span className="el-cv-stars-bar" aria-hidden="true">
                <span style={{ width: `${Math.max(2, Math.round((row.share ?? 0) * 100))}%` }} />
              </span>
              <span className="el-cv-stars-pct">{pct(row.share) ?? ""}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}

/* ───────── The page ───────── */

/* A long ad keeps to its first sentences on the poster (its whole text is in Stored ads below) */
function posterLine(text: string) {
  if (text.length <= 140) return text;
  const cut = text.slice(0, 140);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return end > 40 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export function PeekyCompetitorPage({ model }: P) {
  const pair = usePair(model);
  const line = model.ads.repeats[0] ?? null;
  const ad = model.ads.stored[0] ?? null;
  const full = line?.label ?? ad?.text ?? model.description;
  const text = posterLine(full);
  const over = line
    ? line.count !== null && line.of !== null && line.of > 1
      ? `Their most repeated line, in ${line.count} of ${line.of} ads read`
      : "Their most repeated line"
    : ad
      ? `What their stored ${ad.format.toLowerCase()} ad says`
      : "What they sell";
  const lead = model.description && model.description !== full ? model.description : null;
  return (
    <Stack accent={pair.deep}>
      <section className="el-cv-poster" style={pairVars(pair)} aria-labelledby="el-cv-poster-name">
        <header className="el-cv-poster-head">
          <div className="el-cv-poster-top">
            <Mark model={model} size={48} on={pair} />
            <h1 id="el-cv-poster-name" className="el-cv-poster-name">
              {model.name}
            </h1>
          </div>
          <nav className="el-cv-poster-links" aria-label={`${model.name} links`}>
            <a href={model.libraryUrl} target="_blank" rel="noreferrer" className="el-cv-poster-link">
              Ad Library
              <ArrowUpRight aria-hidden="true" className="el-cv-poster-link-icon" strokeWidth={1.75} />
            </a>
            {model.site ? (
              <a href={model.site.href} target="_blank" rel="noreferrer" title={model.site.label} className="el-cv-poster-link">
                Website
                <ArrowUpRight aria-hidden="true" className="el-cv-poster-link-icon" strokeWidth={1.75} />
              </a>
            ) : null}
          </nav>
        </header>
        <div className="el-cv-poster-say">
          <p className="el-cv-poster-over">{over}</p>
          <blockquote className={cx("el-cv-poster-line", text.length > 60 && "is-long", text.length > 120 && "is-longer")}>{glue(text)}</blockquote>
        </div>
        <dl className="el-cv-poster-figs">
          <div className="el-cv-poster-fig">
            <dt>{model.liveAds !== null ? "Live US ads" : "Not counted"}</dt>
            <dd>{model.liveAds !== null ? fmt(model.liveAds) : "–"}</dd>
          </div>
          <div className="el-cv-poster-fig">
            <dt>
              {model.rank !== null ? (
                <>
                  Rank of {model.rivals}
                  <span className="el-cv-wide"> by ads</span>
                </>
              ) : (
                "Not ranked"
              )}
            </dt>
            <dd>{model.rank !== null ? `#${model.rank}` : "–"}</dd>
          </div>
          {model.score !== null ? (
            <div className="el-cv-poster-fig">
              <dt>
                {model.reviewSource ?? "Score"}
                {model.reviewCount !== null ? (
                  <span className="el-cv-count">
                    , {short(model.reviewCount)}
                    <span className="el-cv-wide"> {plural(model.reviewCount, "review", "reviews")}</span>
                  </span>
                ) : null}
              </dt>
              <dd>{model.score.toFixed(1)}</dd>
            </div>
          ) : model.ads.read !== null ? (
            /* No score was read, so the third figure is how many of their ads were read */
            <div className="el-cv-poster-fig">
              <dt>Ads read</dt>
              <dd>{fmt(model.ads.read)}</dd>
            </div>
          ) : null}
        </dl>
      </section>
      {/* What they sell, under the poster rather than on it, so the poster keeps to the line and the figures */}
      {lead ? <p className="el-cv-lead">{glue(lead)}</p> : null}
      <ShareChart model={model} />
      <MixChart model={model} pair={pair} />
      <SaySection model={model} shown={full} />
      <PosterAds model={model} pair={pair} />
      <PosterReviews model={model} />
      <PosterDetails model={model} />
      <PosterCreators model={model} />
      <PosterFindings model={model} />
    </Stack>
  );
}
