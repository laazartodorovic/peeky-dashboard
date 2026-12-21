"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Check, ChevronDown } from "./filled-icons";
import { StarIcon } from "./icons";
import type { FormatFunnel, FormatPlatform, FormatTier } from "@/lib/ad-format-catalog";
import type { FormatItem, FormatsModel } from "@/models/overview";
import { Favicon, Popover, cx } from "./ui";
import { CheckDiscIcon, DotDiscIcon } from "@/screens/glyphs";
import { FormatsTier } from "./formats-thumbs";

/*
  Formats. The heading is set like the overview's and says what formats are: the
  brand's favicon and name, then "these are the kinds of ad to make, ranked by what your market
  runs", the two highlights leading to the list and to its top tier. Then the formats under one row
  of three filters of the same kind, Tier, Platform and Funnel: grey pills that open a menu, black
  once set, each option with how many formats it leaves. Then the formats, tier by tier, each a 9:16
  tile the ad fills, with whether it is a static, a video or either in its corner and its name when
  pointed at (formats-thumbs.tsx). The ranking's states sit under the head.
*/

const tierWords = (label: string) => label.replace(/^[A-Z/]+\s*[·:-]?\s*/, "");
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function Menu<T extends string>({
  label,
  value,
  options,
  onChange,
  marker,
  count,
}: {
  label: string;
  value: T | "all";
  options: ReadonlyArray<{ id: T; label: string }>;
  onChange: (value: T | "all") => void;
  /** Drawn before an option's name, like a tier's dot. */
  marker?: (id: T) => ReactNode;
  /** How many formats an option would show, beside its name. */
  count?: (id: T | "all") => number;
}) {
  const picked = options.find((option) => option.id === value);
  return (
    <Popover
      label={`${label}: ${picked ? picked.label : "All"}`}
      align="left"
      triggerClass={cx("el-fm-chip el-fm-filter", picked && "is-on")}
      trigger={
        <>
          {picked ? (
            <>
              {marker?.(picked.id)}
              <span className="truncate">{picked.label}</span>
            </>
          ) : (
            label
          )}
          <ChevronDown aria-hidden="true" className="el-fm-filter-caret" strokeWidth={2} />
        </>
      }
    >
      {(close) => (
        <>
          {[{ id: "all" as const, label: `Every ${label.toLowerCase()}` }, ...options].map((option) => {
            const n = count?.(option.id as T | "all");
            if (n === 0 && option.id !== "all") return null;
            return (
              <button
                key={option.id}
                type="button"
                className="el-pop-item"
                aria-pressed={value === option.id}
                onClick={() => {
                  onChange(option.id as T | "all");
                  close();
                }}
              >
                {option.id !== "all" ? marker?.(option.id as T) : null}
                <span className="min-w-0 flex-1 truncate text-left">{option.label}</span>
                {n !== undefined ? <span className="el-fm-pop-count">{n}</span> : null}
                {value === option.id ? <Check aria-hidden="true" className="el-pop-check" strokeWidth={2} /> : null}
              </button>
            );
          })}
        </>
      )}
    </Popover>
  );
}

export function PeekyFormats({ model }: { model: FormatsModel }) {
  const [platform, setPlatform] = useState<FormatPlatform | "all">("all");
  const [funnel, setFunnel] = useState<FormatFunnel | "all">("all");
  const [tier, setTier] = useState<FormatTier | "all">("all");

  const total = model.formats.length;
  const matching = model.formats.filter(
    (format) => (platform === "all" || format.platforms.includes(platform)) && (funnel === "all" || format.funnels.includes(funnel)),
  );
  const top = model.tiers[0];
  const countOf = (id: FormatTier) => matching.filter((format) => format.tier === id).length;
  const inTier = (format: FormatItem) => tier === "all" || format.tier === tier;
  const inPlatform = (format: FormatItem) => platform === "all" || format.platforms.includes(platform);
  const inFunnel = (format: FormatItem) => funnel === "all" || format.funnels.includes(funnel);
  const tierCount = (id: FormatTier | "all") => (id === "all" ? matching.length : countOf(id));
  const platformCount = (id: FormatPlatform | "all") =>
    model.formats.filter((format) => inTier(format) && inFunnel(format) && (id === "all" || format.platforms.includes(id))).length;
  const funnelCount = (id: FormatFunnel | "all") =>
    model.formats.filter((format) => inTier(format) && inPlatform(format) && (id === "all" || format.funnels.includes(id))).length;
  const tierOptions = model.tiers.map((item) => ({ id: item.id, label: sentence(tierWords(item.label)) }));
  const tierDot = (id: FormatTier) =>
    id === top?.id ? <StarIcon className="el-fm-star" /> : <span className={cx("el-legend-dot", `is-tier-${id}`)} aria-hidden="true" />;
  const shown = matching.filter((format) => tier === "all" || format.tier === tier);
  const groups = model.tiers.map((item) => ({ ...item, rows: shown.filter((format) => format.tier === item.id) })).filter((group) => group.rows.length);
  const filtered = platform !== "all" || funnel !== "all" || tier !== "all";
  const clear = () => {
    setPlatform("all");
    setFunnel("all");
    setTier("all");
  };
  return (
    <div className="el-page el-formats-page">
      <header className="el-todo-say el-fm-head" aria-label="What formats are">
        <h1 className="el-say">
          <span className="el-say-brand">
            <Favicon icon={model.icon ?? {}} name={model.brandName} size={30} />
            {model.brandName},
          </span>{" "}
          these are{" "}
          <a href="#el-formats" className="el-act is-lead" style={{ "--i": 0 } as CSSProperties}>
            <CheckDiscIcon className="el-act-icon is-lead" />
            the kinds of ad
          </a>{" "}
          to make, ranked by{" "}
          <span className="whitespace-nowrap">
            <a href={top ? `#tier-${top.id}` : "#el-formats"} className="el-act is-offer" style={{ "--i": 1 } as CSSProperties}>
              <DotDiscIcon className="el-act-icon is-offer" />
              what your market runs
            </a>
            .
          </span>
        </h1>
      </header>

      <section id="el-formats" className="el-sec el-formats el-fm" aria-label="Formats">
        {total ? (
          <>
            <div className="el-fm-filters" role="group" aria-label="Filters">
              <Menu label="Tier" value={tier} options={tierOptions} onChange={setTier} marker={tierDot} count={tierCount} />
              <Menu label="Platform" value={platform} options={model.platforms} onChange={setPlatform} count={platformCount} />
              <Menu label="Funnel" value={funnel} options={model.funnels} onChange={setFunnel} count={funnelCount} />
              {filtered ? (
                <button type="button" className="el-fm-clear" onClick={clear}>
                  Clear
                </button>
              ) : null}
            </div>
            {groups.length ? (
              <div className="el-fm-groups">
                {groups.map((group) => (
                  <FormatsTier key={group.id} group={group} topId={top?.id} folding={tier === "all"} />
                ))}
              </div>
            ) : (
              <div className="el-empty-box">
                <p>No formats match. Try another tier, platform or funnel.</p>
                {filtered ? (
                  <button type="button" className="el-btn el-btn-sm" onClick={clear}>
                    Show all formats
                  </button>
                ) : null}
              </div>
            )}
          </>
        ) : (
          <div className="el-empty-box">
            <p>No formats for {model.brandName} yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
