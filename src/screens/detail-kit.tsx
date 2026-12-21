"use client";

import type { CSSProperties, ReactNode } from "react";
import type { AssetCut } from "@/lib/format-assets";
import { assetRatio } from "@/lib/format-assets";
import { cx } from "./ui";
import { Asset } from "./parts";
import "./detail-kit.css";

/*
  Pieces the format and concept pages share: the ad tile (an ad cut out of
  its example: it covers a tile of about its own shape, else sits whole in the middle over its own
  picture blurred), a phone, a line of facts each led by its mark, and a section heading.
*/

/** The ad in a tile of a given shape (width over height). */
export function AdTile({
  src,
  cut,
  ratio = 9 / 16,
  className,
  style,
  exact = false,
  fallback,
  children,
}: {
  src: string | null;
  /** The format's own picture, shown when the ad's image has expired */
  fallback?: string | null;
  cut: AssetCut | null;
  ratio?: number;
  /** The tile already has the picture's own shape, so it fills it with no blurred letterbox */
  exact?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const r = cut ? assetRatio(cut) : 0.8;
  const covers = exact || Math.abs(Math.log(r / ratio)) < 0.22;
  const vars = { "--r": String(r), aspectRatio: String(ratio), ...style } as CSSProperties;
  return (
    <span className={cx("el-at", className)} style={vars}>
      {src ? (
        covers ? (
          <Asset src={src} cut={cut} fallback={fallback} className="el-at-cover" />
        ) : (
          <>
            <Asset src={src} cut={cut} fallback={fallback} className="el-at-cover is-blur" />
            <span className="el-at-slot">
              <Asset src={src} cut={cut} fallback={fallback} className="el-fm-asset el-at-fit" />
            </span>
          </>
        )
      ) : null}
      {children}
    </span>
  );
}

/** "Easy to make" → 1, "Takes some production" → 2, anything heavier → 3; null when not named. */
export function effortLevel(text: string | null | undefined): 1 | 2 | 3 | null {
  if (!text) return null;
  if (/easy|quick|simple/i.test(text)) return 1;
  if (/some|medium|moderate/i.test(text)) return 2;
  return 3;
}

/** A section heading: an optional round number, the title, a grey count, and an action at the right. */
export function SecHead({ id, title, count, action, num }: { id: string; title: string; count?: number | string; action?: ReactNode; num?: number }) {
  return (
    <div className="el-kit-head">
      <h2 id={id} className="el-h2 el-kit-h2">
        {num !== undefined ? <span className="el-kit-num">{num}</span> : null}
        {title}
        {count !== undefined ? <span className="el-count">{count}</span> : null}
      </h2>
      {action}
    </div>
  );
}
