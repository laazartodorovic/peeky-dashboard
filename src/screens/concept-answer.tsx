"use client";

import Link from "next/link";
import { useState, type ReactNode, type SVGProps } from "react";
import { ArrowLeft } from "./filled-icons";
import type { ConceptDetailModel } from "@/models/concept-detail";
import { assetCut, assetRatio } from "@/lib/format-assets";
import { CrossDiscIcon, TickDiscIcon } from "./disc-icons";
import { Favicon, Popover, cx } from "./ui";
import { AppIcon, placesOf } from "./parts";
import { Editable } from "./concept-edit";
import { CopyConcept, conceptText } from "./concept-detail";
import { MicIcon, TextIcon, kindOf } from "./concept-timeline";
import { EffortBars, FunnelMark, KindIcons, funnelPhrase, funnelReach } from "./concepts-list";
import { AdTile, effortLevel } from "./detail-kit";
import { toggleMade, useMade } from "./made";
import { KIND_MEANING } from "./format-board";
import { formatSummary } from "@/lib/format-summaries";
import { glue } from "@/lib/glue";
import "./concept-detail.css";
import "./concept-timeline.css";
import "./concept-answer.css";

/*
  A concept's page: the rival's ad quoted first, the concept as the answer to it. It keeps to the
  overview's 550px column. Every line can be edited where it stands, and the script is the hook and
  its scenes, what is said and the words on screen. The top is one quiet line: back to Concepts,
  and one menu for Mark as made, Copy script and the Ad Library.
*/

type Model = { model: ConceptDetailModel };

/* ───────── Glyphs: filled, on the 16px grid ───────── */

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;
const Glyph = ({ children, ...props }: IconProps & { children: ReactNode }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    {children}
  </svg>
);
const DotsIcon = (props: IconProps) => (
  <Glyph {...props}>
    <circle cx="3.25" cy="8" r="1.5" />
    <circle cx="8" cy="8" r="1.5" />
    <circle cx="12.75" cy="8" r="1.5" />
  </Glyph>
);
const CopyGlyph = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M5.5 1.75h6.25a2.5 2.5 0 0 1 2.5 2.5v6.25a1.25 1.25 0 0 1-1.25 1.25H12V4.75c0-.97-.78-1.75-1.75-1.75H4.25v-.25c0-.55.45-1 1-1Z" />
    <path d="M1.75 6.25A2 2 0 0 1 3.75 4.25h5.5a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2v-6Z" />
  </Glyph>
);
const LibraryGlyph = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M4 2h3.25a.75.75 0 0 1 0 1.5H4c-.28 0-.5.22-.5.5v8c0 .28.22.5.5.5h8c.28 0 .5-.22.5-.5V8.75a.75.75 0 0 1 1.5 0V12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Z" />
    <path d="M9.5 1.75h4c.41 0 .75.34.75.75v4a.75.75 0 0 1-1.28.53L11.5 5.56 8.53 8.53a.75.75 0 0 1-1.06-1.06l2.97-2.97-1.47-1.47A.75.75 0 0 1 9.5 1.75Z" />
  </Glyph>
);
const FormatGlyph = (props: IconProps) => (
  <Glyph {...props}>
    <rect x="1.75" y="1.75" width="5.5" height="5.5" rx="1.6" />
    <rect x="8.75" y="1.75" width="5.5" height="5.5" rx="1.6" />
    <rect x="1.75" y="8.75" width="5.5" height="5.5" rx="1.6" />
    <rect x="8.75" y="8.75" width="5.5" height="5.5" rx="1.6" />
  </Glyph>
);
const EyeIcon = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M8 3C4.6 3 2.1 5.2 1 7.55a1.05 1.05 0 0 0 0 .9C2.1 10.8 4.6 13 8 13s5.9-2.2 7-4.55a1.05 1.05 0 0 0 0-.9C13.9 5.2 11.4 3 8 3Zm0 7.75a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z" />
    <circle cx="8" cy="8" r="1.35" />
  </Glyph>
);

/* ───────── Words ───────── */

const listWords = (words: string[]) => (words.length < 2 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`);


const EFFORT_WORD = { 1: "Easy", 2: "Some work", 3: "Big shoot" } as const;

const KIND_NAME = {
  static: "Static",
  video: "Video",
  both: "Static or video",
} as const;

/** The facts in one sentence, as the format page opens its key: "A static ad for top and mid funnel, on Meta. Easy to make." */
function factSentence(model: ConceptDetailModel) {
  const kind = kindOf(model);
  const what = kind === "video" ? "A video" : kind === "static" ? "A static ad" : "A static or video ad";
  const phrase = funnelPhrase(model.funnel)?.toLowerCase() ?? null;
  const funnel = phrase === "full funnel" ? "the full funnel" : phrase;
  const places = placesOf(model.platforms).map((place) => place.name);
  const effort = model.effort.trim().replace(/\.?$/, ".");
  return `${what}${funnel ? ` for ${funnel}` : ""}${places.length ? `, on ${listWords(places)}` : ""}. ${effort}`;
}

type FactRow = {
  tone: string;
  mark: ReactNode;
  name: string;
  says: string | null;
  href?: string;
};

/** Each fact as the format page's key has it: its mark, its name, and what it means, in the catalog's own words. */
function factRows(model: ConceptDetailModel): FactRow[] {
  const kind = kindOf(model);
  const level = effortLevel(model.effort);
  const funnel = funnelPhrase(model.funnel);
  const rows: Array<FactRow | null> = [
    {
      tone: "is-format",
      mark: <FormatGlyph />,
      name: model.format.name.replace(/\s+(format|ads?)$/i, ""),
      says: formatSummary(model.format.id),
      href: model.format.href,
    },
    /* An ad that can be either shows both kinds, a row each */
    ...(kind === "both" ? (["static", "video"] as const) : [kind]).map((one) => ({
      tone: `is-kind is-kind-${one}`,
      mark: <KindIcons kind={one} />,
      name: KIND_NAME[one],
      says: KIND_MEANING[one],
    })),
    /* The funnel is one fact, so one row in one colour, its stages lit on the mark */
    ...(funnel
      ? [{ tone: "is-funnel", mark: <FunnelMark funnel={model.funnel.join(" ")} />, name: funnel, says: funnelReach(model.funnel, model.brand.name) }]
      : []),
    ...placesOf(model.platforms).map((place, at) => ({
      tone: `is-places is-place-${at}`,
      mark: <AppIcon domain={place.domain} />,
      name: place.name,
      says: "Where this ad runs.",
    })),
    level
      ? {
          tone: `is-effort is-effort-${level}`,
          mark: <EffortBars level={level} />,
          name: EFFORT_WORD[level],
          says: `Effort ${level} of 3; 1 is the lightest.`,
        }
      : null,
  ];
  return rows.filter((row): row is FactRow => Boolean(row));
}

/** The facts as a section under the ad, as the format page has its key: one sentence, then each fact with its mark and what it means. */
function FactSection({ model }: Model) {
  return (
    <section className="el-kv-sec el-kv-about" aria-label="About this ad">
      <p className="el-fx-about">{factSentence(model)}</p>
      <ul className="el-fx-mean">
        {factRows(model).map((row, at) => (
          <li key={`${row.name}-${at}`} className={cx("el-fx-mean-row", row.tone)}>
            <span className="el-fx-mean-mark" aria-hidden="true">
              {row.mark}
            </span>
            <span className="el-fx-mean-text">
              {row.href ? (
                <Link href={row.href} className="el-fx-mean-name">
                  {row.name}
                </Link>
              ) : (
                <span className="el-fx-mean-name">{row.name}</span>
              )}
              {row.says ? <span className="el-fx-mean-says">{glue(row.says)}</span> : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── The quiet top: back to Concepts, one menu ───────── */

function Back({ model, className }: Model & { className?: string }) {
  return (
    <Link href={model.hrefs.list} className={cx("el-btn el-btn-sm el-kv-backbtn", className)}>
      <ArrowLeft aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />
      Concepts
    </Link>
  );
}

/** One menu for what the top used to hold as buttons: Mark as made, Copy script, the Ad Library, the format. */
function MoreMenu({ model, copy = true, made = true, className }: Model & { copy?: boolean; made?: boolean; className?: string }) {
  const isMade = useMade().has(model.id);
  const [copied, setCopied] = useState(false);
  return (
    <span className={cx("el-kv-menu", className)}>
      <Popover label="Concept actions" align="right" triggerClass="el-kv-more" trigger={<DotsIcon />}>
        {(close) => (
          <>
            {made ? (
              <button
                type="button"
                className="el-pop-item"
                aria-pressed={isMade}
                onClick={() => {
                  toggleMade(model.id);
                  close();
                }}
              >
                <TickDiscIcon className={cx("el-pop-icon el-kv-menu-tick", isMade && "is-on")} />
                {isMade ? "Made · mark as still to make" : "Mark as made"}
              </button>
            ) : null}
            {copy ? (
              <button
                type="button"
                className="el-pop-item"
                onClick={() => {
                  void navigator.clipboard
                    ?.writeText(conceptText(model))
                    .then(() => {
                      setCopied(true);
                      window.setTimeout(() => {
                        close();
                        setCopied(false);
                      }, 700);
                    })
                    .catch(() => close());
                }}
              >
                <CopyGlyph className="el-pop-icon el-kv-menu-icon" />
                {copied ? "Copied" : "Copy script"}
              </button>
            ) : null}
            {model.source ? (
              <a href={model.source.library} target="_blank" rel="noreferrer" className="el-pop-item" onClick={close}>
                <LibraryGlyph className="el-pop-icon el-kv-menu-icon" />
                <span className="flex-1">{model.source.name} in the Ad Library</span>
              </a>
            ) : null}
            <Link href={model.format.href} className="el-pop-item" onClick={close}>
              <FormatGlyph className="el-pop-icon el-kv-menu-icon" />
              <span className="min-w-0 flex-1 truncate">{model.format.name.replace(/\s+(ads?|format)$/i, "")} format</span>
            </Link>
          </>
        )}
      </Popover>
    </span>
  );
}

/** Mark as made, in view: grey until it is made, then mint with its tick. */
function MadeButton({ model }: Model) {
  const isMade = useMade().has(model.id);
  return (
    <button type="button" className={cx("el-btn el-btn-sm el-kv-madebtn", isMade && "is-made")} aria-pressed={isMade} onClick={() => toggleMade(model.id)}>
      <TickDiscIcon className="el-kv-madebtn-tick" />
      {isMade ? "Made" : "Mark as made"}
    </button>
  );
}

function Bar({ model, copy, className }: Model & { copy?: boolean; className?: string }) {
  return (
    <nav className={cx("el-kv-bar", className)} aria-label="Concept">
      <Back model={model} />
      <span className="el-kv-bar-end">
        <MadeButton model={model} />
        <MoreMenu model={model} copy={copy} made={false} />
      </span>
    </nav>
  );
}

function Title({ model, className }: Model & { className?: string }) {
  return <Editable edit={model.edit} path="title" label="Title" as="h1" className={cx("el-kv-title", className)} />;
}

function Idea({ model, className }: Model & { className?: string }) {
  return <Editable edit={model.edit} path="idea" label="The idea" className={cx("el-kv-idea", className)} />;
}

/* ───────── The script's parts ───────── */

const LABEL = {
  shows: (i: number) => `Scene ${i + 1}, what is on screen`,
  says: (i: number) => `Scene ${i + 1}, what is said`,
  text: (i: number) => `Scene ${i + 1}, words on screen`,
};

/** What a scene shows, what is said in a pale blue bubble, the words on screen as a black caption. */
function SceneParts({
  model,
  index,
  shows = true,
  said = true,
  caption = true,
}: Model & {
  index: number;
  shows?: boolean;
  said?: boolean;
  caption?: boolean;
}) {
  const scene = model.scenes[index];
  const { edit } = model;
  return (
    <>
      {shows ? (
        <div className="el-kv-see">
          <EyeIcon className="el-kv-pi" />
          <Editable edit={edit} path={`scenes.${index}.shows`} label={LABEL.shows(index)} className="el-kv-pt" />
        </div>
      ) : null}
      {said && scene.says ? (
        <div className="el-kv-said">
          <MicIcon className="el-kv-pi" />
          <Editable edit={edit} path={`scenes.${index}.says`} label={LABEL.says(index)} className="el-kv-pt" />
        </div>
      ) : null}
      {caption && scene.text ? (
        <div className="el-kv-cap">
          <TextIcon className="el-kv-pi" />
          <Editable edit={edit} path={`scenes.${index}.text`} label={LABEL.text(index)} className="el-kv-pt" />
        </div>
      ) : null}
    </>
  );
}

/* ═══════════ The script ═══════════ */
/*
  The hook as the section's title, Copy script beside it, then each cut down the page: "Cut 1"
  in grey at the left, what we see (grey) and what we read (lemon) under each other. Every line
  is editable where it stands.
*/

function Script({ model }: Model) {
  return (
    <section className="el-kv-sec el-ks-sec" aria-label="Script">
      <div className="el-kit-head el-ks-head">
        <Editable edit={model.edit} path="hook" label="Hook" className="el-ks-hook" />
        <CopyConcept model={model} />
      </div>
      <div className="el-ks el-ks-split">
        <ol className="el-ks-split-list">
          {model.scenes.map((_, index) => (
            <li key={index} className="el-ks-split-row" id={`el-kv-part-scene-${index}`}>
              <span className="el-ks-num">Cut {index + 1}</span>
              <div className="el-ks-split-body">
                <SceneParts model={model} index={index} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══════════ 07 Answer ═══════════ */

/** The ad's copy as it sits under an ad in a feed: the brand, the words, then the headline beside its button. */
function FeedCopy({ model }: Model) {
  const { edit } = model;
  return (
    <section className="el-kv-sec" aria-labelledby="el-kv-copy">
      <h2 id="el-kv-copy" className="el-h2">
        Ad copy
      </h2>
      <div className="el-kv-feed">
        <span className="el-kv-feed-who">
          <Favicon icon={model.brand.icon} name={model.brand.name} size={32} />
          <span className="el-kv-feed-name">
            {model.brand.name}
            <span className="el-kv-feed-sponsored">Sponsored</span>
          </span>
        </span>
        <Editable edit={edit} path="copy.primary" label="Primary text" className="el-kv-feed-primary" />
        <span className="el-kv-feed-foot">
          <Editable edit={edit} path="copy.headline" label="Headline" className="el-kv-feed-headline" />
          <Editable edit={edit} path="copy.cta" label="Button" as="span" className="el-kv-feed-button" />
        </span>
      </div>
    </section>
  );
}

/** How to make it: the shoot in a line, then each do and each don't on a line of its own with its own mark. */
function Rules({ model }: Model) {
  const { edit } = model;
  const groups = [
    {
      kind: "do",
      name: "Do",
      key: "dos",
      lines: model.dos,
      Icon: TickDiscIcon,
    },
    {
      kind: "dont",
      name: "Don\u2019t",
      key: "donts",
      lines: model.donts,
      Icon: CrossDiscIcon,
    },
  ] as const;
  return (
    <section className="el-kv-sec" aria-labelledby="el-kv-make">
      <div className="el-kv-make-head">
        <h2 id="el-kv-make" className="el-h2">
          Make it
        </h2>
        <Editable edit={edit} path="production" label="How to make it" className="el-kv-make-how" />
      </div>
      <ul className="el-kv-rules">
        {groups.flatMap(({ kind, name, key, lines, Icon }) =>
          lines.map((_, index) => (
            <li key={`${kind}-${index}`} className={cx("el-kv-rule-line", `is-${kind}`)}>
              <Icon className="el-kv-rule-mark" />
              <span className="sr-only">{name}: </span>
              <Editable edit={edit} path={`${key}.${index}`} label={`${name} ${index + 1}`} as="span" />
            </li>
          )),
        )}
      </ul>
    </section>
  );
}

export function PeekyConceptDetail({ model }: Model) {
  const first = model.examples[0];
  const image = first?.image || model.image;
  const cut = image ? assetCut(image) : null;
  /* The ad's own shape: from its cut when known, else read off the picture once it loads */
  const [seen, setSeen] = useState<number | null>(null);
  const ratio = Math.min(2, Math.max(9 / 16, cut ? assetRatio(cut) : (seen ?? 4 / 5)));
  return (
    <div className="el-page el-cd el-kv el-kv-answer">
      <Bar model={model} />
      <header className="el-kv-head">
        <Title model={model} />
        <Idea model={model} />
      </header>
      {image ? (
        <figure
          className="el-kv-board"
          onLoadCapture={(event) => {
            const img = event.target as HTMLImageElement;
            if (!cut && img.naturalWidth && img.naturalHeight) setSeen(img.naturalWidth / img.naturalHeight);
          }}
        >
          <AdTile src={image} cut={cut} ratio={ratio} exact={Boolean(cut || seen)} fallback={model.format.image} className="el-kv-board-ad" style={{ aspectRatio: String(ratio) }} />
        </figure>
      ) : null}
      <FactSection model={model} />
      <Script model={model} />
      <FeedCopy model={model} />
      <Rules model={model} />
    </div>
  );
}
