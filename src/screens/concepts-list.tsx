"use client";

import type { ReactNode } from "react";
import { Check, ChevronDown } from "./filled-icons";
import type { ConceptItem } from "@/models/overview";
import { formatKind, kindOfPlatforms, type FormatKind } from "@/lib/ad-format-catalog";
import { Popover, cx } from "./ui";
import { PictureIcon, VideoIcon } from "./icons";
import { MakeCard } from "./make-next";
import "./concepts-list.css";

/*
  The concepts on the Concepts page: each the overview's Make next card (MakeCard in
  make-next.tsx), one under another. The list can be grouped (by kind, effort or format) and sorted
  (suggested, easiest or hardest first, by name) with two grey pill menus, like the Formats page's
  filters.
*/

/* ───────── What a concept is ───────── */

/** The places and kinds a concept names, one per label. */
const platformParts = (item: ConceptItem) =>
  (item.platforms ?? "")
    .split(/\s*·\s*/)
    .map((text) => text.trim())
    .filter(Boolean);

/** Static, video or either: the concept's own kinds, else its format's. */
const kindOf = (item: ConceptItem): FormatKind => kindOfPlatforms(platformParts(item)) ?? formatKind(item.formatId) ?? "static";
const KIND_WORDS: Record<FormatKind, string> = { static: "Static", video: "Video", both: "Static or video" };
const formatWords = (item: ConceptItem) => item.formatName.replace(/\s+ads?$/i, "");

/** The kind as icons: a picture, a play button, or both. */
export function KindIcons({ kind }: { kind: FormatKind }) {
  return (
    <span className={cx("el-cl-kind", `is-${kind}`)} title={KIND_WORDS[kind]}>
      {kind !== "video" ? <PictureIcon className="el-cl-kind-icon" /> : null}
      {kind !== "static" ? <VideoIcon className="el-cl-kind-icon" /> : null}
      <span className="sr-only">{KIND_WORDS[kind]}</span>
    </span>
  );
}

/** How much work, as three bars of rising height, as many filled as the effort. */
export function EffortBars({ level, className }: { level: 1 | 2 | 3; className?: string }) {
  return (
    <svg viewBox="0 0 14 14" className={cx("el-cc-fact-icon el-cc-effort", `is-${level}`, className)} aria-hidden="true">
      {[5, 8, 11].map((height, at) => (
        <rect key={height} x={1 + at * 4.5} y={13 - height} width="3" height={height} rx="1" className={at < level ? "is-on" : undefined} />
      ))}
    </svg>
  );
}

/* The funnel's three stages, as its mark draws them: the catalog's "Retarget" and "Sales window" are the bottom */
const FUNNEL_STAGES = [
  { test: /top/i, word: "top", alone: "top of funnel", reach: (brand: string) => `people new to ${brand}` },
  { test: /mid/i, word: "mid", alone: "middle of funnel", reach: () => "people comparing options" },
  { test: /retarget|sales|bottom/i, word: "bottom", alone: "bottom of funnel", reach: () => "people about to buy" },
];
const andList = (words: string[]) => (words.length < 2 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`);
const stagesOf = (funnel: string | string[]) => {
  const raw = Array.isArray(funnel) ? funnel.join(" ") : funnel;
  return FUNNEL_STAGES.filter((stage) => stage.test.test(raw));
};

/** The funnel in plain words, the same on every page: "Top of funnel", "Top and mid funnel". */
export function funnelPhrase(funnel: string | string[]): string | null {
  const stages = stagesOf(funnel);
  const words =
    stages.length === 1
      ? stages[0].alone
      : stages.length === FUNNEL_STAGES.length
        ? "full funnel"
        : stages.length
          ? `${andList(stages.map((stage) => stage.word))} funnel`
          : andList(Array.isArray(funnel) ? funnel : [funnel]).trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : null;
}

/** Who the funnel reaches, in one sentence: "Reaches people new to Grammarly and people comparing options." */
export function funnelReach(funnel: string | string[], brand: string): string | null {
  const stages = stagesOf(funnel);
  return stages.length ? `Reaches ${andList(stages.map((stage) => stage.reach(brand)))}.` : null;
}

/** The funnel as three narrowing bars, the stages a concept serves filled. */
export function FunnelMark({ funnel }: { funnel: string }) {
  const stages = FUNNEL_STAGES.map((stage) => stage.test.test(funnel));
  const bars: Array<[number, number]> = [
    [1, 12],
    [3, 8],
    [5, 4],
  ];
  return (
    <svg viewBox="0 0 14 14" className="el-cc-fact-icon el-cc-funnel" aria-hidden="true">
      {bars.map(([x, width], at) => (
        <rect key={x} x={x} y={1.5 + at * 4} width={width} height="3" rx="1" className={stages[at] ? "is-on" : undefined} />
      ))}
    </svg>
  );
}

/* ───────── The list ───────── */

/* ───────── Group and sort ───────── */

export type ConceptGroup = "none" | "kind" | "effort" | "format";
export type ConceptSort = "suggested" | "easiest" | "hardest" | "name";

export const GROUPS: ReadonlyArray<{ id: ConceptGroup; label: string }> = [
  { id: "none", label: "No groups" },
  { id: "kind", label: "By static or video" },
  { id: "effort", label: "By effort" },
  { id: "format", label: "By format" },
];
export const SORTS: ReadonlyArray<{ id: ConceptSort; label: string }> = [
  { id: "suggested", label: "Suggested" },
  { id: "easiest", label: "Easiest first" },
  { id: "hardest", label: "Hardest first" },
  { id: "name", label: "By name" },
];

/** The concepts in the order picked; "suggested" keeps the order they came in (the scan's, best first). */
function sorted(items: ConceptItem[], sort: ConceptSort): ConceptItem[] {
  const effort = (item: ConceptItem) => item.effort ?? 4;
  if (sort === "easiest") return [...items].sort((a, b) => effort(a) - effort(b));
  if (sort === "hardest") return [...items].sort((a, b) => (b.effort ?? 0) - (a.effort ?? 0));
  if (sort === "name") return [...items].sort((a, b) => a.title.localeCompare(b.title));
  return items;
}

type Bucket = { key: string; name: string; mark: ReactNode; items: ConceptItem[] };

const KIND_ORDER: FormatKind[] = ["video", "static", "both"];
const EFFORT_NAMES: Record<string, string> = { "1": "Easy to make", "2": "Takes some production", "3": "A full production", none: "Effort not named" };

/** The concepts in buckets for the picked grouping, each bucket in the picked order. */
function bucketsOf(items: ConceptItem[], group: ConceptGroup): Bucket[] {
  if (group === "kind") {
    return KIND_ORDER.map((kind) => ({ key: kind, name: KIND_WORDS[kind], mark: <KindIcons kind={kind} />, items: items.filter((item) => kindOf(item) === kind) }));
  }
  if (group === "effort") {
    return (["1", "2", "3", "none"] as const).map((key) => ({
      key,
      name: EFFORT_NAMES[key],
      mark: key === "none" ? null : <EffortBars level={Number(key) as 1 | 2 | 3} className="el-cl-group-bars" />,
      items: items.filter((item) => String(item.effort ?? "none") === key),
    }));
  }
  if (group === "format") {
    const ids = [...new Set(items.map((item) => item.formatId))];
    return ids.map((id) => {
      const rows = items.filter((item) => item.formatId === id);
      return { key: id, name: formatWords(rows[0]), mark: <KindIcons kind={kindOf(rows[0])} />, items: rows };
    });
  }
  return [{ key: "all", name: "", mark: null, items }];
}

/** The concepts as the overview's Make next cards (make-next.tsx), in groups when one is picked. */
export function ConceptRows({ items, group, sort }: { items: ConceptItem[]; group: ConceptGroup; sort: ConceptSort }) {
  const buckets = bucketsOf(sorted(items, sort), group).filter((bucket) => bucket.items.length);
  const list = (rows: ConceptItem[]) => (
    <ul className="el-make el-make-cards el-cl-cards">
      {rows.map((item) => (
        <li key={item.id}>
          <MakeCard href={item.href} title={item.title} text={item.hook} imageUrl={item.image} kind={kindOf(item)} formatName={item.formatName} />
        </li>
      ))}
    </ul>
  );
  if (group === "none") return list(buckets[0]?.items ?? []);
  return (
    <div className="el-cl-groups">
      {buckets.map((bucket) => (
        <div key={bucket.key} className="el-cl-group" role="group" aria-label={bucket.name}>
          <p className="el-cl-group-head">
            {bucket.mark}
            {bucket.name}
            <span className="el-count">{bucket.items.length}</span>
          </p>
          {list(bucket.items)}
        </div>
      ))}
    </div>
  );
}

/** A grey pill that opens a menu of choices, black once it is set away from its first choice, like the Formats page's filters. */
export function ChoiceMenu<T extends string>({ name, value, options, onChange }: { name: string; value: T; options: ReadonlyArray<{ id: T; label: string }>; onChange: (value: T) => void }) {
  const picked = options.find((option) => option.id === value) ?? options[0];
  const set = picked.id !== options[0].id;
  return (
    <Popover
      label={`${name}: ${picked.label}`}
      align="left"
      triggerClass={cx("el-fm-chip el-fm-filter", set && "is-on")}
      trigger={
        <>
          <span className="truncate">{set ? picked.label : name}</span>
          <ChevronDown aria-hidden="true" className="el-fm-filter-caret" strokeWidth={2} />
        </>
      }
    >
      {(close) => (
        <>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className="el-pop-item"
              aria-pressed={value === option.id}
              onClick={() => {
                onChange(option.id);
                close();
              }}
            >
              <span className="min-w-0 flex-1 truncate text-left">{option.label}</span>
              {value === option.id ? <Check aria-hidden="true" className="el-pop-check" strokeWidth={2} /> : null}
            </button>
          ))}
        </>
      )}
    </Popover>
  );
}
