"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { BrandModel, IconRef } from "@/models/overview";
import { CheckDiscIcon, DotDiscIcon } from "@/screens/glyphs";
import { BrowserIcon, BulbIcon, CrownIcon, EyeIcon, MegaphoneIcon, PeopleIcon, StarIcon, TickIcon, TrendIcon, WarningIcon } from "../icons";
import { Favicon, cx } from "../ui";
import { openingMarks } from "@/lib/glue";

/*
  The Brand page's lines (see ../brand.tsx and layouts.tsx): the lines and their edits, kept in this
  browser per brand; the text box a line is typed into; the heading sentence set like the
  overview's; and the small readers that pull sentences out of a line.

  Editing works the same everywhere: a line's box is always ready to type in, leaving it keeps the
  edit, Escape puts back what was there, and an edited line can go back to the one read from the
  page. While a line is typed in, the draft is what every part of the page shows.
*/

export type Field = BrandModel["fields"][number];

/* ───────── The lines, their edits, and what is being typed ───────── */

const EVENT = "peeky-brand-edits";
const storageKey = (brand: string) => `peeky.brand.edits:${brand.toLowerCase()}`;

function readRaw(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "{}";
  } catch {
    return "{}";
  }
}

function parse(raw: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
  } catch {
    return {};
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function write(key: string, edits: Record<string, string>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(edits));
  } catch {
    // Storage is blocked; the edit is lost on reload.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Everything a concept needs about the lines. */
export type BrandLines = {
  model: BrandModel;
  brand: { name: string; icon: IconRef; host: string | null };
  /** All the fields, in the model's order. */
  fields: Field[];
  field: (id: string) => Field | undefined;
  /** What a line says now: the draft while it is typed in, else the saved edit, else the page's line. "" when the page showed nothing. */
  text: (id: string) => string;
  /** The line as read from the page, "" when the page showed nothing. */
  original: (id: string) => string;
  isEdited: (id: string) => boolean;
  /** The line being typed in, if any. */
  focused: string | null;
  setFocused: (id: string | null) => void;
  type: (id: string, value: string) => void;
  /** True while a line has a draft that is not saved yet. */
  changed: (id: string) => boolean;
  /** Save the draft (Save, or ⌘/Ctrl+Enter). */
  commit: (id: string) => void;
  /** Drop the draft (Cancel, or Escape). */
  drop: (id: string) => void;
  /** Back to the page's line. */
  reset: (id: string) => void;
  /** A line asked for from elsewhere (the heading's highlights), for a concept that shows one line at a time. */
  wanted: string | null;
  /** Take the reader to a line: focus its box if it is on the page, and note it as wanted. */
  open: (id: string) => void;
};

/** A line that says what the page did not show, from lib/brand-fields. */
const isMissing = (text: string) => !text.trim() || /^(The stored page does not\b|It was not read\.)/.test(text.trim());

export function useBrandLines(model: BrandModel): BrandLines {
  const key = storageKey(model.host ?? model.brandName);
  const raw = useSyncExternalStore(subscribe, () => readRaw(key), () => "{}");
  const edits = useMemo(() => parse(raw), [raw]);
  const [typing, setTyping] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [wanted, setWanted] = useState<string | null>(null);

  const byId = new Map(model.fields.map((field) => [field.id, field]));
  const original = (id: string) => {
    const value = byId.get(id)?.value ?? "";
    return isMissing(value) ? "" : value;
  };
  const saved = (id: string) => {
    if (id in edits) return edits[id];
    return original(id);
  };
  const stop = (id: string) =>
    setTyping((current) => {
      if (!(id in current)) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });

  return {
    model,
    brand: { name: model.brandName, icon: model.icon, host: model.host },
    fields: model.fields,
    field: (id) => byId.get(id),
    text: (id) => typing[id] ?? saved(id),
    original,
    isEdited: (id) => id in edits && edits[id] !== byId.get(id)?.value,
    focused,
    setFocused,
    type: (id, value) => setTyping((current) => ({ ...current, [id]: value })),
    changed: (id) => id in typing && typing[id].trim() !== saved(id).trim(),
    commit: (id) => {
      if (id in typing && typing[id] !== saved(id)) {
        const field = byId.get(id);
        const value = typing[id].trim();
        const next = { ...parse(readRaw(key)) };
        if (!value || value === field?.value.trim()) delete next[id];
        else next[id] = value;
        write(key, next);
      }
      stop(id);
    },
    drop: stop,
    reset: (id) => {
      stop(id);
      const next = { ...parse(readRaw(key)) };
      delete next[id];
      write(key, next);
    },
    wanted,
    open: (id) => {
      setWanted(id);
      const input = document.getElementById(`brand-${id}`) as HTMLTextAreaElement | HTMLElement | null;
      if (!input) return;
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
      if (input instanceof HTMLTextAreaElement) input.setSelectionRange(input.value.length, input.value.length);
    },
  };
}

/* ───────── The text box a line is typed into ───────── */

/** Grows a text box to fit its words, never below `least` (a height the writer dragged it to); returns its height. */
function fitBox(el: HTMLTextAreaElement, least: number): number {
  el.style.height = "auto";
  el.style.height = `${Math.max(el.scrollHeight, least)}px`;
  return el.offsetHeight;
}

/**
 * A line's text box: always ready to type in, growing with its text. A change is a draft until it
 * is saved: while it differs from what is kept, Cancel and Save show under the box (⌘/Ctrl+Enter
 * saves, Escape cancels), and leaving the box keeps the draft waiting. Saved, a tick says so for a
 * moment. Its id is "brand-<line>", so the heading's highlights reach it. A small grip at its lower
 * right corner drags it taller (never shorter than its words; a double click lets it fit them
 * again). Style it with the class names in `parts`; it carries no look of its own.
 */
export function LineInput({
  lines,
  id,
  parts,
  placeholder = "The line every ad should follow",
}: {
  lines: BrandLines;
  id: string;
  /** Class names: the box; the wrapper round the box and its grip; the wrapper round that and the
      row with Cancel and Save under it; the grip; the row. */
  parts: {
    input: string;
    frame: string;
    wrap: string;
    grip: string;
    actions: string;
  };
  placeholder?: string;
}) {
  const box = useRef<HTMLTextAreaElement>(null);
  /* A height the writer dragged the box to, if any */
  const dragged = useRef(0);
  const [justSaved, setJustSaved] = useState(false);
  const value = lines.text(id);
  const changed = lines.changed(id);

  useLayoutEffect(() => {
    if (box.current) fitBox(box.current, dragged.current);
  }, [value]);

  /* The box hugs its words from the moment it is on the page (and again once the web font is in,
     which wraps them differently), and a narrower box wraps them onto more rows: it grows with
     them, so nothing is ever cut off */
  const watching = useRef<ResizeObserver | null>(null);
  const attach = useCallback((el: HTMLTextAreaElement | null) => {
    watching.current?.disconnect();
    watching.current = null;
    box.current = el;
    if (!el) return;
    fitBox(el, dragged.current);
    void document.fonts?.ready.then(() => {
      if (box.current === el) fitBox(el, dragged.current);
    });
    if (typeof ResizeObserver === "undefined") return;
    let width = el.clientWidth;
    watching.current = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      fitBox(el, dragged.current);
    });
    watching.current.observe(el);
  }, []);

  /* "Saved" shows for a moment, then goes */
  useEffect(() => {
    if (!justSaved) return;
    const timer = window.setTimeout(() => setJustSaved(false), 1800);
    return () => window.clearTimeout(timer);
  }, [justSaved]);

  const save = () => {
    lines.commit(id);
    setJustSaved(true);
  };
  const cancel = () => {
    lines.drop(id);
    setJustSaved(false);
  };

  /* The grip: the box follows the pointer down and up for as long as it is held */
  const drag = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const el = box.current;
    if (!el || event.button !== 0) return;
    event.preventDefault();
    const handle = event.currentTarget;
    const top = event.clientY;
    const from = el.offsetHeight;
    handle.setPointerCapture(event.pointerId);
    const move = (moved: PointerEvent) => {
      dragged.current = Math.max(0, from + moved.clientY - top);
      fitBox(el, dragged.current);
    };
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  };

  return (
    <div className={parts.wrap}>
      <div className={parts.frame}>
        <textarea
          ref={attach}
          id={`brand-${id}`}
          rows={1}
          className={parts.input}
          value={value}
          placeholder={placeholder}
          spellCheck={false}
          onChange={(event) => {
            lines.type(id, event.target.value);
            setJustSaved(false);
          }}
          onFocus={() => lines.setFocused(id)}
          onBlur={() => {
            if (lines.focused === id) lines.setFocused(null);
            /* Nothing changed: no draft to keep */
            if (!lines.changed(id)) lines.drop(id);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              cancel();
              event.currentTarget.blur();
            } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              if (lines.changed(id)) save();
            }
          }}
        />
        <span
          className={parts.grip}
          aria-hidden="true"
          title="Drag to make the box taller"
          onPointerDown={drag}
          onDoubleClick={() => {
            dragged.current = 0;
            if (box.current) fitBox(box.current, 0);
          }}
        >
          <svg viewBox="0 0 10 10" fill="none">
            <path d="M8.5 2.5 2.5 8.5M8.5 6 6 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      {changed ? (
        <div className={parts.actions} role="group" aria-label="Unsaved change">
          <button type="button" className="el-btn el-btn-sm" onClick={cancel}>
            Cancel
          </button>
          <button type="button" className="el-btn el-btn-sm is-save" onClick={save} title="Save (⌘ Enter)">
            Save
          </button>
        </div>
      ) : justSaved ? (
        <div className={cx(parts.actions, "is-saved")} role="status">
          <TickIcon className="el-btn-icon" />
          Saved
        </div>
      ) : null}
    </div>
  );
}

/** "Edited · Reset" for an edited line, nothing otherwise. Style it with className. */
export function ResetLink({ lines, id, className }: { lines: BrandLines; id: string; className?: string }) {
  if (!lines.isEdited(id)) return null;
  return (
    <button type="button" className={className} title="Go back to the line read from the page" onMouseDown={(event) => event.preventDefault()} onClick={() => lines.reset(id)}>
      Edited · Reset
    </button>
  );
}

/* ───────── Reading a line ───────── */

export const sentencesOf = (text: string) =>
  text
    .split(/(?<=[.!?])\s+(?=["“A-Z0-9])/)
    .map((part) => part.trim())
    .filter(Boolean);

/** The line's first sentence, "" when there is none. */
export const firstSentence = (text: string) => (isMissing(text) ? "" : (sentencesOf(text)[0] ?? text.trim()));

/* ───────── Names and icons ───────── */

/** The lines in the order a brief reads. */
const ORDER = ["promise", "audience", "platform", "proof", "offer", "cta", "always", "never", "success"];

export const ICONS: Record<string, (props: { className?: string }) => ReactNode> = {
  audience: PeopleIcon,
  platform: BrowserIcon,
  promise: StarIcon,
  proof: EyeIcon,
  offer: CrownIcon,
  cta: MegaphoneIcon,
  always: BulbIcon,
  never: WarningIcon,
  success: TrendIcon,
};

/** The lines a concept lays out: the known ones in brief order, then any others the model has. */
export function orderedFields(lines: BrandLines, ids: string[] = ORDER): Field[] {
  const known = ids.map((id) => lines.field(id)).filter((field): field is Field => Boolean(field));
  const extra = ids === ORDER ? lines.fields.filter((field) => !ORDER.includes(field.id)) : [];
  return [...known, ...extra];
}

/* ───────── The heading: the brand in one sentence, set like the overview's ───────── */

type Tone = "lead" | "who" | "offer";
const TONE_FIELD: Record<Tone, string> = {
  lead: "promise",
  who: "audience",
  offer: "offer",
};

function headlineParts(headline: string): Array<{ text: string; tone: Tone | null }> {
  const parts: Array<{ text: string; tone: Tone | null }> = [];
  let last = 0;
  for (const match of headline.matchAll(/\{(lead|who|offer):([^}]+)\}/g)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: headline.slice(last, index), tone: null });
    parts.push({ text: match[2], tone: match[1] as Tone });
    last = index + match[0].length;
  }
  if (last < headline.length) parts.push({ text: headline.slice(last), tone: null });
  return parts;
}

/** Who it is for: a person on a lilac disc. */
function PersonDiscIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <circle cx="12" cy="9.6" r="2.7" style={{ fill: "var(--el-disc-mark, #fff)" }} />
      <path d="M7.4 16.6c.8-2 2.6-3.1 4.6-3.1s3.8 1.1 4.6 3.1" fill="none" style={{ stroke: "var(--el-disc-mark, #fff)" }} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const TONE_ICON: Record<Tone, (props: { className?: string }) => ReactNode> = {
  lead: CheckDiscIcon,
  who: PersonDiscIcon,
  offer: DotDiscIcon,
};

/**
 * "[favicon] Grammarly is an AI writing partner for people and teams, free to start." The
 * highlights take you to the line they come from (lines.open). Without a written headline, the
 * promise's first sentence follows the name.
 */
export function BrandHeading({ lines, className }: { lines: BrandLines; className?: string }) {
  const { model } = lines;
  const promise = lines.original("promise");
  const parts = model.headline ? headlineParts(model.headline) : promise ? [{ text: firstSentence(promise), tone: null }] : [];
  return (
    <h1 className={cx("el-bk-say", className)}>
      <span className="el-say-brand">
        <Favicon icon={model.icon} name={model.brandName} size={30} />
        {model.brandName}
      </span>{" "}
      {model.headline ? "is " : parts.length ? ": " : ""}
      {parts.map((part, index) => {
        if (!part.tone) return <Fragment key={index}>{index > 0 && parts[index - 1].tone ? part.text.slice(openingMarks(part.text).length) : part.text}</Fragment>;
        const tone = part.tone;
        const ToneIcon = TONE_ICON[tone];
        return (
          <span key={index} className="whitespace-nowrap">
            <span
              role="button"
              tabIndex={0}
              className={cx("el-act", `is-${tone}`, part.text.length > 30 && "is-long")}
              style={{ "--i": index } as CSSProperties}
              onClick={() => lines.open(TONE_FIELD[tone])}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  lines.open(TONE_FIELD[tone]);
                }
              }}
            >
              <ToneIcon className={cx("el-act-icon", `is-${tone}`)} />
              {part.text}
            </span>
            {openingMarks(parts[index + 1]?.text)}
          </span>
        );
      })}
    </h1>
  );
}
