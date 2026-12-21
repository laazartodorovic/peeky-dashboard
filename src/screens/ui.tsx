"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SiteIcon } from "@/components/site-icon";
import type { IconRef } from "@/models/overview";

/* Small shared parts. */

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const fmt = (value: number) => value.toLocaleString("en-US");
export const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

/**
  A bare favicon, never on a tile. Until it loads (or when a site has none) the first letter
  shows in its place, as plain text.
*/
export function Favicon({ icon, name, size = 16 }: { icon: IconRef; name: string; size?: number }) {
  return (
    <span className="el-fav" style={{ width: size, height: size, fontSize: Math.round(size * 0.68) }} aria-hidden="true">
      <span className="el-fav-letter">{name.trim().charAt(0).toUpperCase() || "?"}</span>
      <span className="el-fav-img">
        <SiteIcon domain={icon.domain} src={icon.src} size={size} />
      </span>
    </span>
  );
}

/** A menu that opens on click and closes on Escape or a click outside. */
export function Popover({
  label,
  trigger,
  triggerClass,
  align = "left",
  side = "down",
  testId,
  children,
}: {
  label: string;
  trigger: ReactNode;
  triggerClass: string;
  /** "stretch" makes the menu exactly as wide as its trigger. */
  align?: "left" | "right" | "stretch";
  /** "up" opens the menu above its trigger, for a trigger at the foot of the sidebar. */
  side?: "down" | "up";
  testId?: string;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  // A menu opened near the edge of a phone moves in by what would stick out, 12px clear of the edge
  useLayoutEffect(() => {
    if (!open || !menu.current) return;
    const { left, right } = menu.current.getBoundingClientRect();
    const room = document.documentElement.clientWidth - 12;
    const by = right > room ? room - right : left < 12 ? 12 - left : 0;
    if (by) menu.current.style.translate = `${by}px 0`;
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    const esc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={box} className="relative min-w-0" data-testid={testId}>
      <button type="button" aria-label={label} aria-expanded={open} className={triggerClass} onClick={() => setOpen((value) => !value)}>
        {trigger}
      </button>
      {open ? <div ref={menu} className={cx("el-pop", `is-${align}`, side === "up" && "is-up")}>{children(() => setOpen(false))}</div> : null}
    </div>
  );
}
