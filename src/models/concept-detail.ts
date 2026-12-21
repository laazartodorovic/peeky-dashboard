import type { IconRef } from "@/models/overview";

/**
 * The concept page. A concept is one idea for an ad in one format (the ad's
 * shape; a format can have any number of concepts), and it always carries its full script: its
 * scenes, the ad's own copy, and how to make it. One page, no tabs: the script is the concept.
 * Every part can be edited; `edit` reads and saves a part by its path ("idea", "hook",
 * "scenes.0.shows", "copy.primary", "dos.1", ...). Nothing
 * here is invented.
 */

export type ConceptEditing = {
  /** What a part says now: its edit, else as written. */
  text: (path: string) => string;
  isEdited: (path: string) => boolean;
  save: (path: string, value: string) => void;
  /** Back to the words as written. */
  reset: (path: string) => void;
};

export type ConceptDetailModel = {
  /** The concept's id, as the Concepts list knows it (for marking it made). */
  id: string;
  hrefs: { list: string; format: string };
  /** The brand whose ad this is, for the ad as it would sit in a feed. */
  brand: { name: string; icon: IconRef };
  title: string;
  /** The ad format the concept is made in. */
  format: { id: string; name: string; href: string; image: string | null };
  /** The format's example. */
  image: string | null;
  /** The concept in a sentence or two: what the ad shows, and how. */
  idea: string;
  /** The first thing seen or heard. */
  hook: string;
  /** The rival ad it starts from, when one was stored. */
  source: { name: string; icon: IconRef; href: string; library: string } | null;
  /** That ad's own line, as stored. */
  startsFrom: string | null;
  /** How hard it is to make: "Easy to make". */
  effort: string;
  platforms: string[];
  funnel: string[];
  production: string;
  dos: string[];
  donts: string[];
  /** The script: each scene, what is on screen, what is said, the words written on it. */
  scenes: Array<{ shows: string; says: string; text: string }>;
  /** The ad's own copy around it. */
  copy: { primary: string; headline: string; cta: string };
  /** The other concepts in the same format. */
  siblings: Array<{ id: string; title: string; href: string }>;
  /** Another concept in this format. The demo cannot write one, and `failure` says so. */
  another: { run: () => void; writing: boolean; failure: string | null };
  edit: ConceptEditing;
  /** Ads to look at for this concept. */
  examples: Array<{ name: string; icon: IconRef | null; text: string; image: string | null; href: string | null; linkLabel: string }>;
};
