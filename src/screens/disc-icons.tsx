import type { SVGProps } from "react";

/*
  Filled discs with their glyph cut in white: a tick for "do", a cross for "don't".
  The glyph is drawn in white here, so it shows on any page without a stylesheet of its own.
*/

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

export const TickDiscIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <circle cx="12" cy="12" r="11" />
    <path d="M7.4 12.3l3.1 3 6.1-6.2" fill="none" style={{ stroke: "var(--el-disc-mark, #fff)" }} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrossDiscIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <circle cx="12" cy="12" r="11" />
    <path d="M8.6 8.6l6.8 6.8m0-6.8l-6.8 6.8" fill="none" style={{ stroke: "var(--el-disc-mark, #fff)" }} strokeWidth="2.3" strokeLinecap="round" />
  </svg>
);
