"use client";

import { useSyncExternalStore } from "react";
import { readBrand, type Brand } from "@/lib/brands";

/* Opening another brand loads the page again, so the brand never changes under an open page */
const subscribe = () => () => {};

/** The brand the demo is on. Null on the server and until this browser's storage is read. */
export function useBrand(): Brand | null {
  return useSyncExternalStore(subscribe, readBrand, () => null);
}
