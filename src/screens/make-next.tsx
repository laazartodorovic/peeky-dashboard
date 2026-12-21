"use client";

import Link from "next/link";
import type { OverviewModel } from "@/models/overview";
import { formatKind, type FormatKind } from "@/lib/ad-format-catalog";
import { PictureIcon, VideoIcon } from "./icons";
import { Img, Section } from "./parts";
import { glue } from "@/lib/glue";

/*
  Make next: one white box per concept, its square picture on the left with the
  kind of ad (static, video or either) on dark frosted discs in its top corner, and the title and
  up to three lines of hook beside it. The Concepts page uses the same card (MakeCard).
*/

const KIND_WORDS: Record<FormatKind, string> = { static: "static", video: "video", both: "static or video" };

export function kindOf(name: string): FormatKind {
  return formatKind(name) ?? (/video|ugc|reel|clip/i.test(name) ? "video" : "static");
}

/** The kind of ad, in its picture's top left corner: each kind on its own dark frosted disc. */
export function KindDiscs({ kind }: { kind: FormatKind }) {
  return (
    <span className="mn-pic mn-pic-frost" aria-hidden="true">
      {kind !== "video" ? (
        <span className="mn-pic-disc">
          <PictureIcon className="mn-pic-icon" />
        </span>
      ) : null}
      {kind !== "static" ? (
        <span className="mn-pic-disc">
          <VideoIcon className="mn-pic-icon" />
        </span>
      ) : null}
    </span>
  );
}

/** One concept as a white box: the picture with its kind on it, the title and the hook. */
export function MakeCard({
  href,
  title,
  text,
  imageUrl,
  kind,
  formatName,
}: {
  href: string;
  title: string;
  text: string | null;
  imageUrl: string | null;
  kind: FormatKind | null;
  formatName?: string;
}) {
  return (
    <Link href={href} className="el-make-row mn-row">
      <span className="mn-thumb">
        <Img src={imageUrl} className="el-make-thumb" />
        {kind ? <KindDiscs kind={kind} /> : null}
      </span>
      <span className="el-make-text">
        <span className="el-make-head">
          <span className="el-make-title">{glue(title)}</span>
        </span>
        {kind ? (
          <span className="sr-only">
            {formatName ? `${formatName.replace(/\s+ads?$/i, "")}, ` : ""}
            {KIND_WORDS[kind]}
          </span>
        ) : null}
        {text ? <span className="el-make-desc">{glue(text)}</span> : null}
      </span>
    </Link>
  );
}

export function MakeNext({ model }: { model: OverviewModel }) {
  if (!model.concepts.length) return null;
  return (
    <Section
      id="el-next"
      title="Make next"
      className="mn"
      action={
        <Link href="/concepts" className="el-btn el-btn-sm">
          All concepts
        </Link>
      }
    >
      <ul className="el-make el-make-cards">
        {model.concepts.map((concept) => (
          <li key={concept.id}>
            <MakeCard
              href={concept.href}
              title={concept.title}
              text={concept.text}
              imageUrl={concept.imageUrl}
              kind={concept.formatName ? kindOf(concept.formatName) : null}
              formatName={concept.formatName}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
