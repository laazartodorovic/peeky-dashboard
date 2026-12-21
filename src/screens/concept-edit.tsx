"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ElementType } from "react";
import type { ConceptEditing } from "@/models/concept-detail";
import { cx } from "./ui";
import { glue } from "@/lib/glue";

/*
  A part of a concept you can rewrite. It reads as the page's own text; pointed at,
  a faint ground shows it can be changed; clicked (or Enter), it opens as a text box in the same
  type, the light stroke a shade darker, with Cancel and Save under it (⌘/Ctrl+Enter saves, Escape
  cancels). A part already changed offers its first words back. Nothing is saved until Save.
*/

function fit(el: HTMLTextAreaElement) {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

export function Editable({
  edit,
  path,
  label,
  as: Tag = "p",
  className,
  empty = "Nothing written",
}: {
  edit: ConceptEditing;
  path: string;
  /** What the part is, for screen readers: "Scene 2, on screen". */
  label: string;
  as?: ElementType;
  className?: string;
  /** Shown, faint, when the part is empty. */
  empty?: string;
}) {
  const value = edit.text(path);
  const [draft, setDraft] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const open = draft !== null;

  useLayoutEffect(() => {
    if (box.current) fit(box.current);
  }, [draft]);

  useEffect(() => {
    if (!open || !box.current) return;
    const el = box.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [open]);

  const changed = open && draft.trim() !== value.trim() && draft.trim() !== "";
  const save = () => {
    if (draft !== null && changed) edit.save(path, draft);
    setDraft(null);
  };

  if (!open) {
    return (
      <Tag
        className={cx("el-ed", className, !value && "is-empty")}
        role="button"
        tabIndex={0}
        aria-label={`${label}: ${value || empty}. Edit`}
        onClick={() => setDraft(value)}
        onKeyDown={(event: React.KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setDraft(value);
          }
        }}
      >
        {value ? glue(value) : empty}
      </Tag>
    );
  }

  return (
    <div className={cx("el-ed-open", className)}>
      <textarea
        ref={box}
        className="el-ed-input"
        value={draft}
        aria-label={label}
        rows={1}
        spellCheck={false}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setDraft(null);
          } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            save();
          }
        }}
      />
      <div className="el-ed-actions">
        {edit.isEdited(path) ? (
          <button
            type="button"
            className="el-ed-back"
            onClick={() => {
              edit.reset(path);
              setDraft(null);
            }}
          >
            Back to the first words
          </button>
        ) : null}
        <button type="button" className="el-btn el-btn-sm" onClick={() => setDraft(null)}>
          Cancel
        </button>
        <button type="button" className="el-btn el-btn-sm is-save" onClick={save} disabled={!changed} title="Save (⌘ Enter)">
          Save
        </button>
      </div>
    </div>
  );
}
