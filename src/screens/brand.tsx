"use client";

import type { BrandModel } from "@/models/overview";
import { useBrandLines } from "./brand-concepts/shared";
import { BrandOpenBoard } from "./brand-concepts/open-board";

/*
  Brand: the open board (brand-concepts/open-board.tsx). The lines, their edits (kept
  per brand in this browser) and the text box a line is typed into are in brand-concepts/shared.tsx;
  the stickers are in brand-concepts/elements.tsx and the lines' list in brand-concepts/layouts.tsx.
*/

export function PeekyBrand({ model }: { model: BrandModel }) {
  const lines = useBrandLines(model);
  return (
    <div className="el-page el-br is-show" data-version="open">
      <BrandOpenBoard lines={lines} />
    </div>
  );
}
