/**
 * Light or dark. The choice is kept in this browser and set on <html data-theme> before the page
 * paints; the styles read only that attribute. "system" follows the device.
 */

export type ThemeChoice = "light" | "dark" | "system";

export const THEME_CHOICES: ReadonlyArray<ThemeChoice> = ["light", "dark", "system"];
const THEME_STORAGE_KEY = "peeky.theme";
const THEME_EVENT = "peeky-theme";
const DEFAULT_THEME: ThemeChoice = "light";
const DEVICE_DARK = "(prefers-color-scheme: dark)";

function parseTheme(raw: string | null | undefined): ThemeChoice {
  return THEME_CHOICES.find((choice) => choice === raw) ?? DEFAULT_THEME;
}

/** What a choice looks like on a device that is, or is not, in dark mode. */
function isDarkTheme(choice: ThemeChoice, deviceDark: boolean): boolean {
  return choice === "dark" || (choice === "system" && deviceDark);
}

/* Kept for a browser that refuses storage, so the choice still holds while the page is open */
let unsaved: ThemeChoice | null = null;

export function readTheme(): ThemeChoice {
  if (typeof window === "undefined") return DEFAULT_THEME;
  if (unsaved) return unsaved;
  try {
    return parseTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

/** What the page shows now. */
export function readDark(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
}

/** Saves the choice and turns the page, in one short crossfade where the browser can do it. */
export function writeTheme(choice: ThemeChoice): void {
  const root = document.documentElement;
  const dark = isDarkTheme(choice, window.matchMedia(DEVICE_DARK).matches);
  const turn = () => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, choice);
      unsaved = null;
    } catch {
      unsaved = choice;
    }
    root.dataset.theme = dark ? "dark" : "light";
    window.dispatchEvent(new Event(THEME_EVENT));
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (dark === readDark() || still || typeof document.startViewTransition !== "function") {
    turn();
    return;
  }
  // Each element's own colour transition would lag behind the crossfade, so they pause for it.
  root.classList.add("is-theming");
  document
    .startViewTransition(turn)
    .finished.catch(() => {})
    .finally(() => root.classList.remove("is-theming"));
}

export function subscribeTheme(onChange: () => void): () => void {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Runs before paint, so a dark page never flashes white, and keeps "system" in step with the device and other tabs. */
export const THEME_BOOT_SCRIPT = `(function(){var k=${JSON.stringify(THEME_STORAGE_KEY)};var m=matchMedia(${JSON.stringify(
  DEVICE_DARK,
)});function a(){var c=null;try{c=localStorage.getItem(k)}catch(e){}document.documentElement.dataset.theme=c==="dark"||(c==="system"&&m.matches)?"dark":"light"}a();m.addEventListener("change",function(){a();dispatchEvent(new Event(${JSON.stringify(
  THEME_EVENT,
)}))});addEventListener("storage",function(e){if(e.key===k||e.key===null)a()})})();`;
