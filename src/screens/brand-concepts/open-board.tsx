"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";
import { BrandHeading, sentencesOf, type BrandLines } from "./shared";
import { LineList, boardItems, stickerOf, taglineOf, type BoardItem } from "./layouts";
import { PeelSticker } from "./elements";
import "./open-board.css";

/*
  The Brand page: the open board. The brand's sentence, then its stickers loose on a
  wide, low field with no grey and no dots, centred on the screen, then every line as a text box
  that is always open.
*/

/** Where a sticker lies: a share of the plate, its tilt, and how big it is next to the others (1 is as drawn). */
type Spot = { x: number; y: number; tilt?: number; size?: number };

/** The sticker last picked up lies on top of the others, as real ones would. */
function useLift() {
  const lift = useRef(100);
  const [onTop, setOnTop] = useState<Record<string, number>>({});
  return {
    z: (key: string, at: number) => onTop[key] ?? at + 1,
    raise: (key: string) => setOnTop((current) => ({ ...current, [key]: ++lift.current })),
  };
}

/** The promise's tagline in two parts: its first sentence, and the rest. */
function taglineParts(lines: BrandLines): { lead: string; rest: string } {
  const promise = lines.text("promise").trim();
  if (!promise) return { lead: "", rest: "" };
  const [lead = "", ...rest] = sentencesOf(taglineOf(promise));
  return { lead, rest: rest.join(" ") };
}

/**
 * Stickers loose on a plate, each where `place` puts it (a share of the plate's width and height)
 * or, failing that, where the board puts it; each can be moved anywhere on the plate.
 */
function Loose({
  items,
  place,
  few = false,
  className,
  label = "Brand stickers. Every sticker can be moved.",
  children,
}: {
  items: BoardItem[];
  place?: Record<string, Spot>;
  few?: boolean;
  className?: string;
  label?: string;
  children?: ReactNode;
}) {
  const { z, raise } = useLift();
  return (
    <div className={cx("el-bc-show-plate el-bv-plate", className)} role="group" aria-label={label}>
      {children}
      {items.map((item, at) => {
        const spot = place?.[item.key] ?? item;
        return (
          <div
            key={item.key}
            className={cx("el-bb-item", item.small && "is-small")}
            data-key={item.key}
            style={
              {
                "--x": `${spot.x}%`,
                "--y": `${spot.y}%`,
                /* Stuck on from the left (motion.css); a few stickers stand side by side, so they go in their own order */
                "--mo-at": few ? at * 15 : spot.x,
                "--size": "size" in spot && spot.size ? spot.size : 1,
                zIndex: z(item.key, at),
              } as CSSProperties
            }
            onPointerDown={() => raise(item.key)}
            onFocus={() => raise(item.key)}
          >
            <PeelSticker label={item.label}>{stickerOf(item, spot.tilt ?? item.tilt)}</PeelSticker>
          </div>
        );
      })}
    </div>
  );
}

/**
 * The page. A tagline of a word or two stays on one line of die-cut letters ("Think big."); a longer
 * one is set over two or three lines, smaller the longer it is, so it always fits the same place.
 */
function Page({ id, lines, children }: { id: string; lines: BrandLines; children: ReactNode }) {
  const length = taglineParts(lines).lead.length;
  const long = length > 12;
  const fit = long ? Math.min(1, 3.68 / Math.sqrt(length)) : 1;
  return (
    <div className={cx("el-bc-show el-bv", `el-bv-${id}`, long && "is-long-tag")} style={{ "--fit": Number(fit.toFixed(3)) } as CSSProperties}>
      {children}
    </div>
  );
}

/* A wide, low field in three loose groups: the tagline and who it is for, the proof, the prices */
const OPEN: Record<string, Spot> = {
  promise: { x: 3, y: 6, tilt: -4, size: 1.45 },
  "promise-rest": { x: 66, y: 82, tilt: 2, size: 0.9 },
  "who-0": { x: 22, y: 44, tilt: -4, size: 0.9 },
  "who-1": { x: 5, y: 42, tilt: 3 },
  "who-2": { x: 4, y: 66, tilt: -2, size: 1.1 },
  "who-3": { x: 18, y: 84, tilt: 4 },
  figure: { x: 44, y: 4, tilt: 5, size: 1.2 },
  "figure-2": { x: 31, y: 62, tilt: -8, size: 0.85 },
  rating: { x: 45, y: 42, tilt: -10, size: 1.3 },
  sales: { x: 42, y: 86, tilt: -2, size: 0.85 },
  "price-0": { x: 70, y: 8, tilt: -5, size: 0.85 },
  "price-1": { x: 83, y: 14, tilt: 3 },
  "price-2": { x: 68, y: 44, tilt: 6, size: 1.15 },
};

export function BrandOpenBoard({ lines }: { lines: BrandLines }) {
  const items = boardItems(lines);
  /* A brand with only a few stickers has them side by side in the middle: on the wide field they would leave it half empty */
  const few = items.length < 6;
  return (
    <Page id="open" lines={lines}>
      <header className="el-bk-head">
        <BrandHeading lines={lines} />
      </header>
      <Loose items={items} place={OPEN} few={few} className={cx("el-bv-wide el-bv-open-board", few && "is-few")} label="Brand board. Every sticker can be moved." />
      <LineList lines={lines} />
    </Page>
  );
}
