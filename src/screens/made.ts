"use client";

import { useMemo, useSyncExternalStore } from "react";

/*
  Which concepts are made: marked on a concept's own page, read by the Concepts list
  (which keeps made ones in a section of their own). Kept in this browser under the same key the
  other directions use, so a mark carries across them.
*/

const KEY = "peeky.quiet.made";
const EVENT = "peeky-quiet-made";

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, onChange);
  };
}

function parse(raw: string): Set<string> {
  try {
    const value: unknown = JSON.parse(raw);
    return new Set(Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []);
  } catch {
    return new Set();
  }
}

/** Marks a concept made, or unmarks it. */
export function toggleMade(id: string) {
  const made = parse(readRaw());
  if (made.has(id)) made.delete(id);
  else made.add(id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...made]));
  } catch {
    // Storage is blocked; the mark simply does not persist.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** The ids of the concepts marked made (none on the server and before the browser is read). */
export function useMade(): ReadonlySet<string> {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}
