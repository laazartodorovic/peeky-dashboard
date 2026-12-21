/*
  Dusk: a small filled icon set, drawn on a 24px grid. Solid shapes in currentColor,
  with cut-outs (even-odd) or a white stroke where a glyph sits inside a shape.
*/

import type { SVGProps } from "react";

type FilledIcon = (props: { className?: string; "aria-hidden"?: boolean | "true" | "false" }) => React.JSX.Element;

function Svg({ children, className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

/** A filled disc with a white glyph inside: check, cross or dot. */
function Disc({ className, glyph }: { className?: string; glyph: "check" | "cross" | "dot" }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="10" />
      {glyph === "dot" ? (
        <circle cx="12" cy="12" r="3.5" className="qt-glyph-fill" />
      ) : (
        <path
          d={glyph === "check" ? "M7.5 12.4l3 2.9 6-6.1" : "M8.5 8.5l7 7m0-7l-7 7"}
          fill="none"
          className="qt-glyph-stroke"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

export const CheckDiscIcon: FilledIcon = ({ className }) => <Disc className={className} glyph="check" />;
export const CrossDiscIcon: FilledIcon = ({ className }) => <Disc className={className} glyph="cross" />;
export const DotDiscIcon: FilledIcon = ({ className }) => <Disc className={className} glyph="dot" />;
