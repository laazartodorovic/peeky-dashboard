"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "./filled-icons";
import type { ConceptDetailModel } from "@/models/concept-detail";

/*
  Concept. A concept is one idea for an ad in one format, and its script is part of
  it, so it is one page with no tabs. Everything sits on the column's one left edge:
  - the back pill, and the Ad Library on the right when it starts from a rival's ad;
  - the title block: the format pill, the title, the rival ad it starts from;
  - the stage: the brand's own ad as it would sit in a feed, its primary text above its first frame
    (drawn from its own words, never another brand's picture) and its headline and button under
    it, on a dotted canvas;
  - three fact cards: where it runs (each place by its logo), the funnel, how hard it is to make;
  - The idea; the Script, the hook across the top and every scene under it, what is on screen,
    what is said and the words written on it; the Ad copy, the primary text, the headline and the
    button; Make it, how to make it and a box each of what to do and what to avoid, the format
    under them; the other concepts in this format, with Another concept; where it starts.
  Every line can be rewritten where it stands (concept-edit.tsx). Sections sit 56px apart, each
  title 14px above its boxes, as on the overview. "Mark as made" sits at the top right: a made
  concept leaves the Concepts list for its Made section (made.ts).
*/

/** The whole concept as plain text, for the clipboard: the idea, the script, the ad's copy. */
export function conceptText(model: ConceptDetailModel): string {
  const lines = [model.title, "", model.idea, "", `Hook: ${model.hook}`, ""];
  model.scenes.forEach((scene, index) => {
    lines.push(`${index + 1}. ${scene.shows}`);
    if (scene.says) lines.push(`   Said: ${scene.says}`);
    if (scene.text) lines.push(`   On screen: ${scene.text}`);
  });
  lines.push("", `Primary text: ${model.copy.primary}`, `Headline: ${model.copy.headline}`, `Button: ${model.copy.cta}`);
  return lines.join("\n");
}

export function CopyConcept({ model }: { model: ConceptDetailModel }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      className="el-btn el-btn-sm el-cd-copy"
      onClick={() => {
        void navigator.clipboard
          ?.writeText(conceptText(model))
          .then(() => setCopied(true))
          .catch(() => setCopied(false));
      }}
    >
      {copied ? <Check aria-hidden="true" className="el-btn-icon" strokeWidth={2} /> : <Copy aria-hidden="true" className="el-btn-icon" strokeWidth={1.75} />}
      {copied ? "Copied" : "Copy script"}
    </button>
  );
}

