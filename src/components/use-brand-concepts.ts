"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Brand } from "@/lib/brands";
import { conceptPart, withEdits, type ConceptEdits } from "@/lib/concept-edits";
import { conceptsOf, type Concept } from "@/lib/concepts";

/*
  A brand's concepts as every page reads them, each with its edits in place. The edits are kept in
  this browser per brand, like the brand lines' edits.
*/

const EVENT = "peeky-concepts";

type Edits = Record<string, ConceptEdits>;

function readRaw(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): Edits {
  try {
    return (JSON.parse(raw) as { edits?: Edits }).edits ?? {};
  } catch {
    return {};
  }
}

function write(key: string, edits: Edits) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ edits }));
  } catch {
    // Storage is blocked, so the edit is not kept.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

type BrandConcepts = {
  concepts: Concept[];
  isEdited: (id: string, path: string) => boolean;
  save: (id: string, path: string, value: string) => void;
  /** Back to the words as written. */
  reset: (id: string, path: string) => void;
};

export function useBrandConcepts(brand: Brand): BrandConcepts {
  const key = `peeky.concepts:${brand.domain}`;
  const raw = useSyncExternalStore(subscribe, () => readRaw(key), () => "");
  const edits = useMemo(() => parse(raw), [raw]);
  const written = useMemo(() => conceptsOf(brand), [brand]);
  const concepts = useMemo(() => written.map((concept) => withEdits(concept, edits[concept.id])), [written, edits]);

  const change = (id: string, path: string, value: string | null) => {
    const current = parse(readRaw(key));
    const parts = { ...current[id] };
    const original = written.find((concept) => concept.id === id);
    if (value === null || (original && conceptPart(original, path).trim() === value.trim())) delete parts[path];
    else parts[path] = value.trim();
    write(key, { ...current, [id]: parts });
  };

  return {
    concepts,
    isEdited: (id, path) => path in (edits[id] ?? {}),
    save: change,
    reset: (id, path) => change(id, path, null),
  };
}

/** New concepts are written by a model the demo does not have, so asking for one says that. */
export function useNewConcept(): { run: () => void; writing: boolean; failure: string | null } {
  const [asked, setAsked] = useState(false);
  return { run: () => setAsked(true), writing: false, failure: asked ? "This is a demo. New concepts can’t be written." : null };
}
