"use client";

import { useSyncExternalStore } from "react";
import { readProfileName, subscribeProfileName } from "@/lib/profile";

/** The name saved in Settings, else the profile's own. */
export function useProfileName(own: string): string {
  return useSyncExternalStore(subscribeProfileName, readProfileName, () => null) ?? own;
}
