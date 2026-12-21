"use client";

import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, LoaderCircle, Plus } from "./filled-icons";
import type { FormatDetailModel } from "@/models/format-detail";
import { kindOfPlatforms, type FormatKind } from "@/lib/ad-format-catalog";
import { assetRatio } from "@/lib/format-assets";
import { TickDiscIcon, CrossDiscIcon } from "./disc-icons";
import { Favicon, cx } from "./ui";
import { AppIcon, Img, placesOf } from "./parts";
import { BulbIcon, StarIcon, TickIcon, TrendIcon, WarningIcon } from "./icons";
import { shortWhy } from "./format-detail";
import { FunnelMark, KindIcons, funnelPhrase, funnelReach } from "./concepts-list";
import { AdTile, SecHead } from "./detail-kit";
import { MakeCard } from "./make-next";
import { glue } from "@/lib/glue";
import "./format-detail.css";
import "./format-board.css";

/*
  The format page. The way back, the title and what the format is set left; the ad
  itself with its facts (the tier, #1 of 50, static or video, each place it runs, the funnel) stuck
  on its edges; one plain sentence under it; then how to make it, the brand's concepts in it with New
  concept, and rival ads.
*/


/* ───────── Shared ───────── */

const kindOf = (model: FormatDetailModel): FormatKind => kindOfPlatforms(model.platforms) ?? "video";
const KIND_WORDS: Record<FormatKind, string> = { static: "Static", video: "Video", both: "Static or video" };
const adRatio = (model: FormatDetailModel) => (model.imageCut ? assetRatio(model.imageCut) : 0.8);

/** A format name with line-break chances after "→" and "/", so "problem→solution" wraps instead of running under the ad. */
function withBreaks(name: string): ReactNode {
  return name.split(/(?<=[→/])/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ));
}

/** The way back to Formats: a grey pill, a plain arrow and word, or a round arrow alone. */
function Back({ model, look = "pill" }: { model: FormatDetailModel; look?: "pill" | "text" | "disc" }) {
  if (look === "disc") {
    return (
      <Link href={model.links.back} className="el-fx-backdisc" aria-label="Back to Formats" title="Formats">
        <ArrowLeft aria-hidden="true" strokeWidth={2} />
      </Link>
    );
  }
  return (
    <Link href={model.links.back} className={look === "pill" ? "el-btn el-btn-sm el-fx-back" : "el-fx-backtext"}>
      <ArrowLeft aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />
      Formats
    </Link>
  );
}

/** The tier's own mark: a star for the top tier, else a dot in its colour. */
/* Each tier's mark from the navigation's own icon set: Shoot first the star, Strong the trending line,
   Supporting a tick, Situational the bulb (make it when an idea fits), Avoid the warning */
const TIER_ICONS = { A: TrendIcon, B: TickIcon, C: BulbIcon, D: WarningIcon } as const;

/** One tier's mark, as the board and its key draw it. */
function TierGlyph({ tier }: { tier: FormatDetailModel["tier"] }) {
  if (tier === "S") return <StarIcon className="el-fx-star" />;
  const Icon = TIER_ICONS[tier];
  return <Icon className="el-fx-tier-icon" />;
}

function TierMark({ model }: { model: FormatDetailModel }) {
  return <TierGlyph tier={model.tier} />;
}

function Title({ model, className }: { model: FormatDetailModel; className?: string }) {
  return <h1 className={cx("el-fx-title", className)}>{withBreaks(model.name)}</h1>;
}

const sentence = (text: string) => {
  const t = text.trim();
  if (!t) return "";
  const up = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.!?]$/.test(up) ? up : `${up}.`;
};

/** What the format is, then why it is here, in two short sentences. */
function Lede({ model }: { model: FormatDetailModel }) {
  const words = [model.summary ? sentence(model.summary) : "", model.why ? sentence(shortWhy(model.why)) : ""].filter(Boolean).join(" ");
  return words ? <p className="el-fx-lede">{glue(words)}</p> : null;
}

/** The ad itself, in its own shape. */
function BoardAd({ model, className }: { model: FormatDetailModel; className?: string }) {
  return <AdTile src={model.image} cut={model.imageCut} ratio={adRatio(model)} className={cx("el-fx-board-ad", className)} />;
}

/** The facts as stickers: the rank, static or video, where it runs, the funnel. Each variant's board places them. */
function Stickers({
  model,
  tilts = [-8, 5, 4, -4],
  tier = false,
  rank = true,
}: {
  model: FormatDetailModel;
  tilts?: [number, number, number, number];
  tier?: boolean;
  rank?: boolean;
}) {
  const kind = kindOf(model);
  const places = placesOf(model.platforms);
  const funnel = funnelPhrase(model.funnels);
  const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;
  return (
    <span className="el-fx-stickers">
      {tier ? (
        <Link href={`${model.links.back}#tier-${model.tier}`} className={cx("el-fx-sticker is-tier", `is-tier-${model.tier}`)} style={tilt(-6)}>
          <TierMark model={model} />
          {model.tierWords}
        </Link>
      ) : null}
      {rank ? (
        <span className="el-fx-sticker is-rank" style={tilt(tilts[0])}>
          <span className="el-fx-sticker-big">#{model.rank}</span>
          <span>of {model.total}</span>
        </span>
      ) : null}
      {/* A format that can be either gets both stickers, as its key gets both rows */}
      {(kind === "both" ? (["static", "video"] as const) : [kind]).map((one, at) => (
        <span key={one} className={cx("el-fx-sticker is-kind", `is-kind-${one}`, at > 0 && "is-second")} style={tilt(at ? -tilts[1] : tilts[1])}>
          <KindIcons kind={one} />
          {KIND_WORDS[one]}
        </span>
      ))}
      {places.map((place, at) => (
        <span key={place.name} className={cx("el-fx-sticker is-places", `is-place-${at}`)} style={tilt(at % 2 ? -tilts[2] : tilts[2])}>
          <span className="el-fx-sticker-app" aria-hidden="true">
            <AppIcon domain={place.domain} />
          </span>
          {place.name}
        </span>
      ))}
      {funnel ? (
        <span className="el-fx-sticker is-funnel" style={tilt(tilts[3])}>
          <FunnelMark funnel={model.funnels.join(" ")} />
          {funnel}
        </span>
      ) : null}
    </span>
  );
}

/* ───────── Sections, each with a look ───────── */

type RulesLook = "boxes" | "plain" | "quotes";
type RivalsLook = "list" | "lines" | "quotes";

function Rules({ model, look = "boxes", num }: { model: FormatDetailModel; look?: RulesLook; num?: number }) {
  return (
    <section id="el-fx-how-sec" className="el-fx-sec" aria-labelledby="el-fx-how">
      <SecHead id="el-fx-how" title="How to make it" num={num} />
      <div className={cx("el-fx-rules", `is-${look}`)}>
        <p className="el-fx-rule is-do">
          <TickDiscIcon className="el-fx-rule-icon" />
          <span>
            <span className="sr-only">Do: </span>
            {glue(model.dos)}
          </span>
        </p>
        <p className="el-fx-rule is-dont">
          <CrossDiscIcon className="el-fx-rule-icon" />
          <span>
            <span className="sr-only">Don’t: </span>
            {glue(model.donts)}
          </span>
        </p>
      </div>
    </section>
  );
}

function NewConcept({ model }: { model: FormatDetailModel }) {
  const { writing } = model.newConcept;
  return (
    <button type="button" className="el-btn el-btn-sm" onClick={model.newConcept.run} disabled={writing} aria-busy={writing || undefined}>
      {writing ? <LoaderCircle aria-hidden="true" className="el-btn-icon el-fd2-spin" strokeWidth={2} /> : <Plus aria-hidden="true" className="el-btn-icon" strokeWidth={2} />}
      {writing ? "Writing a concept" : "New concept"}
    </button>
  );
}

function ConceptsBlock({ model, num }: { model: FormatDetailModel; num?: number }) {
  return (
    <section id="el-fx-concepts" className="el-fx-sec" aria-labelledby="el-fx-concepts-title">
      <SecHead id="el-fx-concepts-title" title="Concepts" count={model.concepts.length} num={num} action={<NewConcept model={model} />} />
      {model.concepts.length ? (
        <ul className="el-make el-make-cards el-fx-cards">
          {model.concepts.map((item) => (
            <li key={item.id}>
              <MakeCard href={item.href} title={item.title} text={item.idea || null} imageUrl={model.image} kind={kindOf(model)} formatName={model.name} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="el-empty-box">
          <p>No concepts in {model.name} yet. New concept writes one, with its scenes and the ad’s copy.</p>
        </div>
      )}
      {model.newConcept.failure ? (
        <p className="el-fx-fail" role="alert">
          {model.newConcept.failure}
        </p>
      ) : null}
    </section>
  );
}

function Rivals({ model, look = "list", num }: { model: FormatDetailModel; look?: RivalsLook; num?: number }) {
  return (
    <section id="el-fx-rivals" className="el-fx-sec" aria-labelledby="el-fx-rivals-title">
      <SecHead id="el-fx-rivals-title" title="Seen in rival ads" count={model.examples.length} num={num} />
      {model.examples.length ? (
        <ul className={cx("el-fx-rivals", `is-${look}`)}>
          {model.examples.map((example, index) => {
            const pic = look === "list" && example.imageUrl;
            const body = (
              <>
                {pic ? <Img src={example.imageUrl} className="el-fx-rival-pic" /> : null}
                <span className="el-fx-rival-words">
                <span className="el-fx-rival-who">
                  {example.icon ? <Favicon icon={example.icon} name={example.label} size={look === "lines" ? 20 : 18} /> : null}
                  <span className="truncate">{example.label}</span>
                </span>
                {example.text ? <span className="el-fx-rival-text">“{example.text}”</span> : null}
                </span>
              </>
            );
            return (
              <li key={`${example.label}-${index}`}>
                {example.href ? (
                  <Link href={example.href} className={cx("el-fx-rival", pic && "has-pic")}>
                    {body}
                  </Link>
                ) : (
                  <div className={cx("el-fx-rival", pic && "has-pic")}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="el-empty-box">
          <p>{model.examplesNote || "No rival ad read so far uses this format."}</p>
        </div>
      )}
    </section>
  );
}

type Part = "rules" | "concepts" | "rivals";

/** Everything under the head, in the order and looks a variant gives; numbered when asked. */
function Body({
  model,
  order = ["rules", "concepts", "rivals"],
  rules,
  rivals,
  numbered = false,
}: {
  model: FormatDetailModel;
  order?: Part[];
  rules?: RulesLook;
  rivals?: RivalsLook;
  numbered?: boolean;
}) {
  return (
    <>
      {order.map((part, index) => {
        const num = numbered ? index + 1 : undefined;
        if (part === "rules") return <Rules key={part} model={model} look={rules} num={num} />;
        if (part === "concepts") return <ConceptsBlock key={part} model={model} num={num} />;
        return <Rivals key={part} model={model} look={rivals} num={num} />;
      })}
    </>
  );
}

/* ───────── Under the board: one sentence ───────── */

const TIER_LEAD: Record<FormatDetailModel["tier"], string> = {
  S: "Make this first",
  A: "Make this soon",
  B: "Test this later",
  C: "Make this when it fits",
  D: "Skip this for now",
};

/** Names in plain words: "A, B and C". */
const listWords = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);

/** The rivals whose ads use the format, each once. */
function rivalsOf(model: FormatDetailModel) {
  const seen = new Set<string>();
  return model.examples.filter((example) => example.label && !seen.has(example.label) && seen.add(example.label));
}

/** What a funnel stage means, in the reader's words. */

const TIER_MEANING: Record<FormatDetailModel["tier"], string> = {
  S: "Make it before any other format.",
  A: "Make it right after the top tier.",
  B: "Test it once the stronger ones run.",
  C: "Make it when an idea fits.",
  D: "Leave it for later.",
};

export const KIND_MEANING: Record<FormatKind, string> = {
  video: "A short clip, shot on a phone.",
  static: "One picture, no filming.",
  both: "A short clip or one picture.",
};

/** Under the board: one plain sentence, then each sticker again with its mark and what it means. */
function About({ model }: { model: FormatDetailModel }) {
  const rivals = rivalsOf(model).length;
  const places = placesOf(model.platforms);
  const runs = rivals ? `${rivals === 1 ? "a rival already runs" : `${rivals} rivals already run`} it` : "";
  const where = places.length ? `on ${listWords(places.map((place) => place.name))}` : "";
  const rest = [runs, where].filter(Boolean).join(" ");
  const lead = TIER_LEAD[model.tier];
  const kind = kindOf(model);
  const rows: Array<{ key: string; mark: ReactNode; name: string; text: string }> = [
    { key: `tier is-tier-${model.tier}`, mark: <TierMark model={model} />, name: model.tierWords, text: TIER_MEANING[model.tier] },
    {
      key: "rank",
      mark: <span className="el-fx-mean-num">#{model.rank}</span>,
      name: `#${model.rank} of ${model.total}`,
      text: `Its place among ${model.total} formats; 1 is best.`,
    },
    /* A format that can be either shows both kinds, a row each */
    ...(kind === "both" ? (["static", "video"] as const) : [kind]).map((one) => ({
      key: `kind is-kind-${one}`,
      mark: <KindIcons kind={one} />,
      name: KIND_WORDS[one],
      text: KIND_MEANING[one],
    })),
    ...places.map((place) => ({
      key: "places",
      mark: <AppIcon domain={place.domain} />,
      name: place.name,
      text: "Rivals already run it here.",
    })),
    /* The funnel as the board has it: one sticker for all its stages, so one row */
    ...(model.funnels.length
      ? [{ key: "funnel", mark: <FunnelMark funnel={model.funnels.join(" ")} />, name: funnelPhrase(model.funnels) ?? "", text: funnelReach(model.funnels, model.brandName) ?? "" }]
      : []),
  ];
  return (
    <section id="el-fx-about-sec" className="el-fx-sec" aria-label="What the stickers mean">
      <p className="el-fx-about">{rest ? `${lead}: ${rest}.` : `${lead}.`}</p>
      <ul className="el-fx-mean">
        {rows.map((row, at) => (
          <li key={`${row.name}-${at}`} className={cx("el-fx-mean-row", ...row.key.split(" ").map((key) => `is-${key.replace(/^is-/, "")}`))}>
            <span className="el-fx-mean-mark" aria-hidden="true">
              {row.mark}
            </span>
            <span className="el-fx-mean-text">
              <span className="el-fx-mean-name">{row.name}</span>
              <span className="el-fx-mean-says">{glue(row.text)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── The thumbnail ───────── */

/** The ad big on the dotted board, the stickers stuck on its own edges and corners. */
function Showcase({ model }: { model: FormatDetailModel }) {
  const shape = { "--ar": String(adRatio(model)) } as CSSProperties;
  return (
    <div className="el-fx-show el-fx-cut is-edges" role="img" aria-label={`${model.name}: an example from another brand`} style={shape}>
      <span className="el-fx-show-ad">
        <BoardAd model={model} />
        <Stickers model={model} tilts={[8, -4, 3, -3]} tier />
      </span>
    </div>
  );
}

/* ───────── The page ───────── */

export function PeekyFormatDetail({ model }: { model: FormatDetailModel }) {
  return (
    <div className="el-page el-fx is-board">
      <header className="el-fx-left">
        <Back model={model} />
        <Title model={model} />
        <Lede model={model} />
      </header>
      <Showcase model={model} />
      <About model={model} />
      <Body model={model} />
    </div>
  );
}
