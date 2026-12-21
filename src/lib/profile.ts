/** Whose demo this is: its designer's. The name can be changed in Settings and is kept in this browser. */

export const PROFILE = { name: "Lazar Todorovic", avatarUrl: "/avatar.jpg" } as const;

const NAME_KEY = "peeky.profile.name";
const NAME_EVENT = "peeky-profile";
export const NAME_LIMIT = 40;

/** The name saved here, or null when it was never changed. */
export function readProfileName(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(NAME_KEY)?.trim() || null;
  } catch {
    return null;
  }
}

/** Saves a name; an empty one goes back to the profile's own. */
export function writeProfileName(name: string): void {
  const next = name.trim().slice(0, NAME_LIMIT);
  try {
    if (next) window.localStorage.setItem(NAME_KEY, next);
    else window.localStorage.removeItem(NAME_KEY);
  } catch {
    // Private windows can refuse storage. The name stays as it was.
  }
  window.dispatchEvent(new Event(NAME_EVENT));
}

export function subscribeProfileName(onChange: () => void): () => void {
  window.addEventListener(NAME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(NAME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
