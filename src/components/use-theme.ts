"use client";

import { useSyncExternalStore } from "react";
import { readDark, readTheme, subscribeTheme, type ThemeChoice } from "@/lib/theme";

/** The saved choice: light, dark or the device's. The server renders light. */
export function useThemeChoice(): ThemeChoice {
  return useSyncExternalStore(subscribeTheme, readTheme, () => "light");
}

/** True while the page is dark, for colours worked out in code. */
export function useDark(): boolean {
  return useSyncExternalStore(subscribeTheme, readDark, () => false);
}
