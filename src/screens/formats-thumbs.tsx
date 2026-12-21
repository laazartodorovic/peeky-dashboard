"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ChevronDown, ChevronUp } from "./filled-icons";
import { kindOfPlatforms, type FormatTier } from "@/lib/ad-format-catalog";
import type { FormatItem } from "@/models/overview";
import { assetRatio } from "@/lib/format-assets";
import { PictureIcon, StarIcon, VideoIcon } from "./icons";
import { cx } from "./ui";
import { Asset } from "./parts";
import "./formats-thumbs.css";

/*
  The formats on the Formats page: tier by tier, three to a row (two on a phone),
  each a 9:16 tile the ad itself fills. An ad about that shape covers the tile; any other shape sits
  whole in the middle of the tile, over its own picture blurred. The tile says only two things: in
  its top corner, whether the format is a static, a video or can be either (an icon, always shown),
  and its name, on a frosted bar at its foot when the tile is pointed at or has the keyboard (always
  on a touch screen). A long tier shows its first two rows, the next row peeking out under
  "Show all".
*/

type FormatGroup = { id: FormatTier; label: string; rows: FormatItem[] };
type Kind = "static" | "video" | "both";

const tierWords = (label: string) => label.replace(/^[A-Z/]+\s*[·:-]?\s*/, "");
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The ad's own proportion, width over height. */
const ratioOf = (format: FormatItem) => (format.imageCut ? assetRatio(format.imageCut) : 0.8);
/** The proportion as a CSS variable, so an ad is sized to its tile and never stretched. */
const fitStyle = (format: FormatItem) => ({ "--r": String(ratioOf(format)) }) as CSSProperties;

/** Static, video or either, by the catalog's one rule (ad-format-catalog.ts). */
function kindOf(format: FormatItem): Kind {
  return kindOfPlatforms(format.platforms) ?? "static";
}
const KIND_WORDS: Record<Kind, string> = { static: "Static", video: "Video", both: "Static or video" };

/** The kind as icons, in the tile's top corner: a picture, a play button, or both. */
function KindIcons({ kind }: { kind: Kind }) {
  return (
    <span className={cx("el-ft-kind", `is-${kind}`)} title={KIND_WORDS[kind]}>
      {kind !== "video" ? <PictureIcon className="el-ft-kind-icon" /> : null}
      {kind !== "static" ? <VideoIcon className="el-ft-kind-icon" /> : null}
      <span className="sr-only">{KIND_WORDS[kind]}</span>
    </span>
  );
}

/** Ads narrower than this cover the tile; wider ones sit whole in its middle. */
const COVERS_BELOW = 0.7;

/** A format's tile: the ad filling it, the kind in its corner, the name when pointed at. */
function FormatTile({ format }: { format: FormatItem }) {
  const style = fitStyle(format);
  return (
    <span className="el-ft-tile-ground">
      {ratioOf(format) < COVERS_BELOW ? (
        <Asset src={format.image} cut={format.imageCut} className="el-ft-cover el-ft-cover-ad" style={style} />
      ) : (
        <>
          <Asset src={format.image} cut={format.imageCut} className="el-ft-cover el-ft-blur-ground" style={style} />
          <span className="el-ft-blur-slot">
            <Asset src={format.image} cut={format.imageCut} className="el-fm-asset el-ft-fit" style={style} />
          </span>
        </>
      )}
      <KindIcons kind={kindOf(format)} />
      <span className="el-ft-over">
        <span className="el-ft-name">{format.name}</span>
      </span>
    </span>
  );
}

/** How many a long tier shows before "Show all" (two rows of three), and how many of the next ones peek out. */
const SHOWN = 6;
const PEEKING = 3;

/** A tier: its name and count, then its formats; a long tier folds. */
export function FormatsTier({ group, topId, folding }: { group: FormatGroup; topId: FormatTier | undefined; folding: boolean }) {
  const [all, setAll] = useState(false);
  const folds = folding && group.rows.length > SHOWN + 1;
  const rows = folds && !all ? group.rows.slice(0, SHOWN) : group.rows;
  const peeking = folds && !all ? group.rows.slice(SHOWN, SHOWN + PEEKING) : [];
  const item = (format: FormatItem, peek: boolean) => (
    <li key={format.id} className={cx("el-ft-item", peek && "el-peek")} aria-hidden={peek || undefined} inert={peek || undefined}>
      <Link href={format.href} className="el-ft-tile" aria-label={`${format.name}, ${KIND_WORDS[kindOf(format)].toLowerCase()}`}>
        <FormatTile format={format} />
      </Link>
    </li>
  );
  return (
    <div id={`tier-${group.id}`} role="group" aria-label={group.label} className="el-fm-group">
      <p className="el-fm-label">
        {group.id === topId ? <StarIcon className="el-fm-star" /> : <span className={cx("el-legend-dot", `is-tier-${group.id}`)} aria-hidden="true" />}
        {sentence(tierWords(group.label))}
        <span className="el-count">{group.rows.length}</span>
      </p>
      <div className={cx("el-peekable", peeking.length > 0 && "is-collapsed")}>
        <ul className="el-ft-grid">
          {rows.map((format) => item(format, false))}
          {peeking.map((format) => item(format, true))}
        </ul>
        {folds ? (
          <div className="el-peek-foot">
            <button type="button" className="el-btn el-btn-sm" aria-expanded={all} onClick={() => setAll((value) => !value)}>
              {all ? "Show fewer" : `Show all ${group.rows.length}`}
              {all ? <ChevronUp aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} /> : <ChevronDown aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
