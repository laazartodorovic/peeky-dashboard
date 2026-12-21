"use client";

import type { SVGProps } from "react";
import type { ConceptDetailModel } from "@/models/concept-detail";
import { formatKind, kindOfPlatforms, type FormatKind } from "@/lib/ad-format-catalog";
import "./concept-detail.css";
import "./concept-timeline.css";

/*
  The concept page: the head (format, the title, the rival ad it starts from) beside
  a thumbnail of the ad, the facts as one line of filled marks, the idea, then the script down a
  dotted line: the hook first, each scene numbered, what is said in a bubble and the words on
  screen as a black caption. Then the ad's copy, how to make it, more in the format and where it
  starts. Every line is editable where it stands, and every editable line sits flush with the
  text around it.
*/

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;
const Glyph = ({ children, ...props }: IconProps & { children: React.ReactNode }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    {children}
  </svg>
);
/** Filled glyphs on the 16px grid, for the parts of a scene. */
export const MicIcon = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M8 1.25A2.85 2.85 0 0 0 5.15 4.1v3.6a2.85 2.85 0 0 0 5.7 0V4.1A2.85 2.85 0 0 0 8 1.25Z" />
    <path d="M3.6 7.05c.41 0 .75.34.75.75a3.65 3.65 0 0 0 7.3 0 .75.75 0 0 1 1.5 0 5.15 5.15 0 0 1-4.4 5.1v1.4a.75.75 0 0 1-1.5 0v-1.4a5.15 5.15 0 0 1-4.4-5.1c0-.41.34-.75.75-.75Z" />
  </Glyph>
);
export const TextIcon = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M2.75 3.6c0-.47.38-.85.85-.85h8.8c.47 0 .85.38.85.85v1.6a.85.85 0 0 1-1.7 0v-.75H8.85v7.1h.9a.85.85 0 0 1 0 1.7h-3.5a.85.85 0 0 1 0-1.7h.9v-7.1H4.45v.75a.85.85 0 0 1-1.7 0V3.6Z" />
  </Glyph>
);
export const kindOf = (model: ConceptDetailModel): FormatKind => kindOfPlatforms(model.platforms) ?? formatKind(model.format.id) ?? "static";
;
