"use client";

import type { SVGProps } from "react";

/*
  Filled stand-ins for the few line icons from lucide-react: the same names
  and the same `size` prop, drawn solid on the 16px grid of icons.tsx so every icon is filled. `strokeWidth` is accepted and ignored. The spinner stays a line, as a
  ring is the only way to draw one.
*/

export { LoaderCircle } from "lucide-react";

type Props = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number | string; strokeWidth?: number | string };

function filled(name: string, body: React.ReactNode) {
  function Icon({ size = 24, strokeWidth: _strokeWidth, className, ...props }: Props) {
    void _strokeWidth;
    return (
      <svg
        viewBox="0 0 16 16"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className ? `el-fi ${className}` : "el-fi"}
        {...props}
      >
        {body}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

/* Chevrons, arrows and the plus sit next to small text, so they are drawn lighter than the other glyphs:
   a bar of 1.4 to 1.5 units, as thick as the letters beside it, not 2 */
const CHEVRON = "M6.1 3.5a.7.7 0 0 1 1 0l4 4a.7.7 0 0 1 0 1l-4 4a.7.7 0 0 1-1-1L9.6 8 6.1 4.5a.7.7 0 0 1 0-1Z";

export const ArrowLeft = filled(
  "ArrowLeft",
  <path d="M6.83 4.73 4.31 7.25h8.94a.75.75 0 0 1 0 1.5H4.31l2.52 2.52a.75.75 0 0 1-1.06 1.06l-3.8-3.8a.75.75 0 0 1 0-1.06l3.8-3.8a.75.75 0 0 1 1.06 1.06Z" />,
);
export const ArrowUpRight = filled(
  "ArrowUpRight",
  <path d="M5.25 3a.75.75 0 0 0 0 1.5h5.19l-7.22 7.22a.75.75 0 1 0 1.06 1.06l7.22-7.22v5.19a.75.75 0 0 0 1.5 0v-7a.75.75 0 0 0-.75-.75h-7Z" />,
);
export const Check = filled(
  "Check",
  <path d="M13.7 3.8a1 1 0 0 1 0 1.4l-6.5 6.5a1 1 0 0 1-1.4 0L2.3 8.2a1 1 0 1 1 1.4-1.4l2.8 2.8 5.8-5.8a1 1 0 0 1 1.4 0Z" />,
);
export const Plus = filled(
  "Plus",
  <path d="M8 2.25a.75.75 0 0 1 .75.75v4.25H13a.75.75 0 0 1 0 1.5H8.75V13a.75.75 0 0 1-1.5 0V8.75H3a.75.75 0 0 1 0-1.5h4.25V3A.75.75 0 0 1 8 2.25Z" />,
);
export const X = filled(
  "X",
  <path d="M3.8 2.4 8 6.6l4.2-4.2a1 1 0 1 1 1.4 1.4L9.4 8l4.2 4.2a1 1 0 0 1-1.4 1.4L8 9.4l-4.2 4.2a1 1 0 0 1-1.4-1.4L6.6 8 2.4 3.8a1 1 0 0 1 1.4-1.4Z" />,
);
/* Two sheets: the one behind shows round the corner of the one in front */
export const Copy = filled(
  "Copy",
  <>
    <path opacity="0.45" d="M3.5 1.5h5A2 2 0 0 1 10.5 3.5V4.5H7A2.5 2.5 0 0 0 4.5 7v3.5h-1a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" />
    <rect x="5.5" y="5.5" width="9" height="9" rx="2" />
  </>,
);
export const Menu = filled(
  "Menu",
  <>
    <rect x="2" y="3" width="12" height="2" rx="1" />
    <rect x="2" y="7" width="12" height="2" rx="1" />
    <rect x="2" y="11" width="12" height="2" rx="1" />
  </>,
);
export const ChevronRight = filled("ChevronRight", <path d={CHEVRON} />);
export const ChevronDown = filled("ChevronDown", <path d={CHEVRON} transform="rotate(90 8 8)" />);
export const ChevronUp = filled("ChevronUp", <path d={CHEVRON} transform="rotate(-90 8 8)" />);
export const ChevronsUpDown = filled(
  "ChevronsUpDown",
  <>
    <path d="M7.5 2.2a.7.7 0 0 1 1 0l3 3a.7.7 0 0 1-1 1L8 3.7 5.5 6.2a.7.7 0 0 1-1-1l3-3Z" />
    <path d="M4.5 9.8a.7.7 0 0 1 1 0L8 12.3l2.5-2.5a.7.7 0 0 1 1 1l-3 3a.7.7 0 0 1-1 0l-3-3a.7.7 0 0 1 0-1Z" />
  </>,
);
