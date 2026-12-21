/**
 * A concept's edits: every part of a concept can be rewritten, one part at a time, and put back.
 * A part is named by its path: "title", "idea", "hook", "production", "copy.primary",
 * "copy.headline", "copy.cta", "scenes.<n>.shows|says|text", "dos.<n>", "donts.<n>". An edit is the
 * part's new words; with none, the concept says what was written.
 */

import type { Concept } from "@/lib/concepts";

export type ConceptEdits = Record<string, string>;

const TOP = new Set(["title", "idea", "hook", "production"]);
const COPY = new Set(["primary", "headline", "cta"]);
const SCENE = new Set(["shows", "says", "text"]);

/** What a part of a concept says, as written ("" for a part it does not have). */
export function conceptPart(concept: Concept, path: string): string {
  const [head, second, third] = path.split(".");
  if (TOP.has(head) && second === undefined) return concept[head as "title" | "idea" | "hook" | "production"];
  if (head === "copy" && COPY.has(second)) return concept.copy[second as "primary" | "headline" | "cta"];
  if (head === "scenes" && SCENE.has(third)) return concept.scenes[Number(second)]?.[third as "shows" | "says" | "text"] ?? "";
  if ((head === "dos" || head === "donts") && third === undefined) return concept[head][Number(second)] ?? "";
  return "";
}

/** True for a path that names a part a concept has. */
function isConceptPath(concept: Concept, path: string): boolean {
  const [head, second, third] = path.split(".");
  if (TOP.has(head)) return second === undefined;
  if (head === "copy") return COPY.has(second) && third === undefined;
  if (head === "scenes") return SCENE.has(third) && Number.isInteger(Number(second)) && Number(second) < concept.scenes.length;
  if (head === "dos" || head === "donts") return third === undefined && Number.isInteger(Number(second)) && Number(second) < concept[head].length;
  return false;
}

/** The concept with its edits in place. An edit to a part it does not have is left out. */
export function withEdits(concept: Concept, edits: ConceptEdits | undefined): Concept {
  if (!edits) return concept;
  const next: Concept = { ...concept, copy: { ...concept.copy }, scenes: concept.scenes.map((scene) => ({ ...scene })), dos: [...concept.dos], donts: [...concept.donts] };
  for (const [path, value] of Object.entries(edits)) {
    if (typeof value !== "string" || !isConceptPath(concept, path)) continue;
    const [head, second, third] = path.split(".");
    if (TOP.has(head)) next[head as "title" | "idea" | "hook" | "production"] = value;
    else if (head === "copy") next.copy[second as "primary" | "headline" | "cta"] = value;
    else if (head === "scenes") next.scenes[Number(second)][third as "shows" | "says" | "text"] = value;
    else if (head === "dos" || head === "donts") next[head][Number(second)] = value;
  }
  return next;
}
