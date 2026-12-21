"use client";

import { useState } from "react";
import { useThemeChoice } from "@/components/use-theme";
import { useProfileName } from "@/components/use-profile-name";
import { NAME_LIMIT, writeProfileName } from "@/lib/profile";
import { THEME_CHOICES, writeTheme, type ThemeChoice } from "@/lib/theme";
import { TickIcon } from "./icons";
import { Section } from "./parts";
import { cx } from "./ui";

/*
  Settings: the profile (the picture and a name that changes in the sidebar as it
  is typed), then the theme as three small drawings of Peeky, light, dark, and one split between
  the two that follows the device.
*/

const THEMES: Record<ThemeChoice, { name: string; says: string }> = {
  light: { name: "Light", says: "Always light" },
  dark: { name: "Dark", says: "Always dark" },
  system: { name: "System", says: "Matches your device" },
};

/** Peeky, drawn small: the sidebar, a title, the competitors' meter over its rows. Its colours come from .is-light or .is-dark. */
function MiniPeeky({ tone }: { tone: "light" | "dark" }) {
  return (
    <svg viewBox="0 0 180 120" preserveAspectRatio="xMidYMid slice" className={cx("el-st-mini", `is-${tone}`)} aria-hidden="true" focusable="false">
      <rect className="is-page" width="180" height="120" />
      <rect className="is-ink" x="14" y="14" width="18" height="5" rx="2.5" />
      <rect className="is-fill" x="11" y="27" width="34" height="10" rx="5" />
      {[44, 53, 62, 71].map((y, at) => (
        <rect key={y} className={at ? "is-line" : "is-ink"} x="14" y={y} width={[20, 14, 18, 22][at]} height="3.5" rx="1.75" />
      ))}
      <circle className="is-line" cx="17" cy="105" r="3.5" />
      <rect className="is-line" x="24" y="103.25" width="18" height="3.5" rx="1.75" />
      <rect className="is-ink" x="62" y="17" width="66" height="5" rx="2.5" />
      <rect className="is-ink" x="62" y="26" width="42" height="5" rx="2.5" />
      <rect className="is-box" x="62" y="42" width="104" height="92" rx="8" />
      {[
        { x: 70, w: 34 },
        { x: 105.5, w: 20 },
        { x: 127, w: 14 },
        { x: 142.5, w: 8 },
        { x: 152, w: 6 },
      ].map(({ x, w }, at) => (
        <rect key={x} className={`is-c${at}`} x={x} y="51" width={w} height="10" rx="2.5" />
      ))}
      {[71, 83, 95, 107].map((y, at) => (
        <g key={y}>
          <circle className="is-line" cx="73" cy={y + 1.75} r="2.5" />
          <rect className="is-line" x="80" y={y} width={[30, 22, 27, 18][at]} height="3.5" rx="1.75" />
          <rect className="is-fill" x="144" y={y - 1.5} width="14" height="6.5" rx="3.25" />
        </g>
      ))}
    </svg>
  );
}

function ThemePicker() {
  const choice = useThemeChoice();
  return (
    <div className="el-st-themes" role="radiogroup" aria-label="Appearance">
      {THEME_CHOICES.map((id) => (
        <label key={id} className={cx("el-st-theme", choice === id && "is-on")}>
          <input type="radio" name="theme" value={id} checked={choice === id} onChange={() => writeTheme(id)} className="sr-only" />
          <span className="el-st-pic">
            {id === "system" ? (
              <>
                <MiniPeeky tone="light" />
                <MiniPeeky tone="dark" />
              </>
            ) : (
              <MiniPeeky tone={id} />
            )}
          </span>
          <span className="el-st-theme-text">
            <span className="el-st-theme-name">{THEMES[id].name}</span>
            <span className="el-st-theme-says">{THEMES[id].says}</span>
          </span>
          <span className="el-st-tick" aria-hidden="true">
            <TickIcon />
          </span>
        </label>
      ))}
    </div>
  );
}

export function SettingsPage({ name: own, avatarUrl }: { name: string; avatarUrl: string | null }) {
  const name = useProfileName(own);
  /* What is in the field while it is being typed; left empty, it goes back to the profile's own name */
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="el-page el-st" data-testid="settings">
      <h1 className="el-st-title">Settings</h1>

      <Section id="el-st-profile" title="Profile">
        <div className="el-box el-st-profile">
          <span className="el-avatar el-st-avatar" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {avatarUrl ? <img src={avatarUrl} alt="" referrerPolicy="no-referrer" /> : name.charAt(0).toUpperCase()}
          </span>
          <div className="el-st-name">
            <label htmlFor="el-st-name" className="el-st-label">
              Name
            </label>
            <input
              id="el-st-name"
              type="text"
              autoComplete="name"
              maxLength={NAME_LIMIT}
              value={draft ?? name}
              onChange={(event) => {
                setDraft(event.target.value);
                if (event.target.value.trim()) writeProfileName(event.target.value);
              }}
              onBlur={() => {
                if (draft !== null && !draft.trim()) writeProfileName("");
                setDraft(null);
              }}
              className="el-st-input"
            />
          </div>
        </div>
      </Section>

      <Section id="el-st-appearance" title="Appearance">
        <ThemePicker />
      </Section>
    </div>
  );
}
