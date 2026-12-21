/**
 * A finding's paragraph, taken apart for the finding modal: who each part is about, what it says and, when
 * the part counts ads, how many of how many. The words stay the stored ones: a part only loses the name it
 * opens with, since the name stands over it. A sentence that cannot be taken apart cleanly stays whole.
 */

export type PointShare = { count: number; of: number };
export type PointLine = { text: string; share: PointShare | null };
/** One group: the names it is about (none for a line about nobody in particular) and its lines in order. */
export type PointGroup = { who: string[]; lines: PointLine[] };
type ReviewLine = { tone: "like" | "dislike" | "plain"; text: string };

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The short forms the reports use: "Mango" for Mango Languages, "Copilot" for Microsoft Copilot. */
function formsOf(name: string): string[] {
  const short = name.replace(/^Microsoft /, "").replace(/ Languages$/, "");
  return short === name ? [name] : [name, short];
}

type Names = { pattern: string; nameOf: (form: string) => string };

function namesFor(names: readonly string[]): Names {
  const forms = names.filter(Boolean).flatMap((name) => formsOf(name).map((form) => ({ form, name })));
  forms.sort((one, other) => other.form.length - one.form.length);
  return {
    pattern: `(?:${forms.map(({ form }) => escape(form)).join("|")})(?![\\w-])`,
    nameOf: (form) => forms.find((item) => item.form === form)?.name ?? form,
  };
}

/** Sentences; a name with a full stop in it ("Liquid I.V.") does not end one. */
function sentencesIn(text: string, names: readonly string[] = []): string[] {
  const dotted = names.filter((name) => name.includes("."));
  const held = dotted.reduce((said, name) => said.replaceAll(`${name} `, `${name.replaceAll(".", "\u0001")} `), text);
  const cut = held
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.replaceAll("\u0001", ".").trim())
    .filter(Boolean);
  const whole: string[] = [];
  for (const sentence of cut) {
    const last = whole.at(-1);
    const words = sentence.split(/\s+/);
    /* The tail of an ad's title ("This Is A Meal. Not A Protein Shake.") and the answer to a quoted question stay with it */
    const tail = words.length > 1 && words.every((word) => /^[A-Z]/.test(word));
    const answer = last !== undefined && /:\s[^:]*\?$/.test(last) && !/^(?:\d|All\b)/.test(sentence);
    if (last !== undefined && (tail || answer)) whole[whole.length - 1] = `${last} ${sentence}`;
    else whole.push(sentence);
  }
  return whole;
}

/** "All 27", "11 of the 16", "7 of 28", "7", "A", "An" or "Of the 30" before a name. */
const LEAD = String.raw`(?:(?:[Aa]ll |\d+ of (?:the |its )?|Of the )?\d+ |[Aa]n? )`;

/** A sentence cut where the next part opens with another name: "X offers 50%, Y 40%, and Z up to 50%." */
function partsOf(sentence: string, names: Names): string[] {
  const opens = new RegExp(`^${LEAD}?${names.pattern}`);
  const parts = sentence.split(new RegExp(`(?:,|;)\\s+(?:and\\s+)?(?=${LEAD}?${names.pattern})`));
  if (parts.length === 1) return parts;
  /* "Each writing rival sells one job: GPTZero detects AI, …": what stands before the colon opens the list */
  const colon = parts[0].search(new RegExp(`:\\s+(?=${names.pattern})`));
  if (colon > 0 && !opens.test(parts[0])) parts.splice(0, 1, parts[0].slice(0, colon + 1), parts[0].slice(colon + 1).trim());
  const listed = parts[0].endsWith(":") ? parts.slice(1) : parts;
  /* Every part needs its own name in front and its own words after it; otherwise it is one list of names */
  const alone = new RegExp(`^${names.pattern}(?: and ${names.pattern})?[.,]?$`);
  if (!listed.every((part) => opens.test(part) && !alone.test(part))) return [sentence];
  return parts;
}

const shareIn = (text: string): PointShare | null => {
  const all = text.match(/\b[Aa]ll (\d+)\b/);
  const some = text.match(/\b(\d+) of (?:the |its )?(\d+)\b/);
  const of = text.match(/\bOf [^,]{0,24}?\b(\d+)(?: [^,]+)?, (\d+)\b/);
  const found = some && (!all || (some.index ?? 0) < (all.index ?? 0)) ? { count: Number(some[1]), of: Number(some[2]) } : all ? { count: Number(all[1]), of: Number(all[1]) } : of ? { count: Number(of[2]), of: Number(of[1]) } : null;
  return found && found.of >= 2 && found.count <= found.of && /\b(ads?|videos?)\b|^Of /.test(text) ? found : null;
};

/** What stays a possession once the name is gone: "QuillBot's videos" is "Its videos". */
const OWNED = /^(?:own|new|summary|page|pages|homepage|videos?|ads|AI|creator|Trustpilot|Super|\d)/;

/** The part without the name it opens with. `noun` is what the names before it owned: after "X's summary names…", "Y's names…" is Y's summary too. */
function withoutName(part: string, names: Names, noun: string | null): { who: string[]; text: string; several?: boolean } {
  const both = part.match(new RegExp(`^(${names.pattern})['’]s and (${names.pattern})['’]s\\s+`));
  if (both) return { who: [names.nameOf(both[1]), names.nameOf(both[2])], text: `Their ${part.slice(both[0].length)}` };
  const counted = part.match(new RegExp(`^${LEAD}(${names.pattern}) ads and ${LEAD}(${names.pattern}) ads `));
  if (counted) return { who: [names.nameOf(counted[1]), names.nameOf(counted[2])], text: part };
  const pair = part.match(new RegExp(`^(${names.pattern}) and (${names.pattern})(?!['’])\\s+(?=[a-z])`));
  if (pair) return { who: [names.nameOf(pair[1]), names.nameOf(pair[2])], text: capitalize(part.slice(pair[0].length)) };
  const found = part.match(new RegExp(`^(${LEAD}?)(${names.pattern})(['’]s)?\\s+`));
  if (!found) {
    const named = new Set([...part.matchAll(new RegExp(`(?<![\\w])(${names.pattern})`, "g"))].map((match) => names.nameOf(match[1])));
    return { who: named.size === 1 ? [...named] : [], several: named.size > 1, text: capitalize(part) };
  }
  const who = [names.nameOf(found[2])];
  const rest = part.slice(found[0].length);
  /* "Duolingo is free", "X or Y…": the sentence needs its name */
  if (/^(?:and|or|is|are|was|has)\b/.test(rest)) return { who, text: capitalize(part) };
  if (found[3] && !found[1]) {
    if (OWNED.test(rest)) return { who, text: `Its ${rest}` };
    if (noun && /^(?:names|says|praises)\b/.test(rest)) return { who, text: `Its ${noun} ${rest}` };
  }
  return { who, text: capitalize(`${found[1].replace(/^([Aa])n? $/, (_all, a: string) => (/^[aeiou]/i.test(rest) ? `${a}n ` : `${a} `))}${rest}`) };
}

const ended = (text: string) => (/[.!?:]$/.test(text) ? text : `${text}.`);

/** "7 add free gifts" or "15 of the 30 promise…" after "14 of the 30 ads…": more of the same ads, so the same total. */
function goingOn(text: string, group: PointGroup): PointShare | null {
  const of = group.lines.find((line) => line.share)?.share?.of;
  const count = text.match(/^(?:All )?(\d+)(?: of the (\d+))? [a-z]/);
  if (!of || !count || Number(count[1]) > of || (count[2] && Number(count[2]) !== of)) return null;
  return { count: Number(count[1]), of };
}

/** The finding as groups, one per rival in the order they come up. */
export function findingPoints(body: string, names: readonly string[]): PointGroup[] {
  if (!names.filter(Boolean).length) return sentencesIn(body).map((text) => ({ who: [], lines: [{ text, share: shareIn(text) }] }));
  const known = namesFor(names);
  const groups: PointGroup[] = [];
  let noun: string | null = null;
  for (const sentence of sentencesIn(body, names)) {
    for (const part of partsOf(sentence, known)) {
      const { who, text, several } = withoutName(part, known, noun);
      if (/['’]s (?:own )?(?:Trustpilot )?summar(?:y|ies)\b/.test(part)) noun = "summary";
      const line: PointLine = { text: ended(text), share: who.length > 1 ? null : shareIn(text) };
      const last = groups.at(-1);
      /* A sentence about several rivals at once stands alone; one that names nobody goes on about the one before it;
         the same name again joins its group */
      const same = several ? undefined : who.length ? groups.find((group) => group.who.join() === who.join()) : last?.who.length === 1 && !part.endsWith(":") ? last : undefined;
      if (same) same.lines.push({ ...line, share: line.share ?? goingOn(line.text, same) });
      else groups.push({ who, lines: [line] });
    }
  }
  return groups;
}

const PRAISE = /\bprais|\bexcellent|\breviewers like\b|\blikes\b|\benjoy|\bmentor\b|\bhelped\b/i;
const FAULT =
  /complain|charge|cancel|fight|wrong|mistake|\blose|loses|\blost|forget|forgot|\bbugs?\b|limit|inconsistent|\bmiss|confusing|\bslow|hard[ -]to|unexpected|expensive|error|locked|flags|too (?:many|fast|much)|without (?:a clear|notice|clear)|struggl|renew|unanswered|stopped|disliked|chalky|sickly|salty|doesn't|only three|want more|increase|unfair|late\b|delay|thawed|damaged/i;
const GOOD = /intuitive|helpful|useful|effective|relaxed|engaging|\beasy|saves? time|find it|learning through/i;

/** What a stored review says, line by line, without the line that only states the score. */
export function reviewLines(body: string, names: readonly string[]): ReviewLine[] {
  return sentencesIn(body, names)
    .filter((sentence) => !/\bout of 5\b/.test(sentence))
    .map((sentence) => {
      const tone = PRAISE.test(sentence) ? "like" : FAULT.test(sentence) ? "dislike" : GOOD.test(sentence) ? "like" : "plain";
      return { tone, text: capitalize(sentence.replace(/^Its summary says (?=reviewers)/, "")) };
    });
}

/** The score a review opens on and how many reviews it comes from. */
export function reviewScoreIn(body: string): { score: number; count: string | null } | null {
  const found = body.match(/(\d(?:\.\d+)?) out of 5(?: from ([\d,.]+K?) reviews)?/);
  return found ? { score: Number(found[1]), count: found[2] ?? null } : null;
}

/** True when the page holds reviews of somebody else ("about esure, a UK car insurer, not Ensure's shakes"), so its score is not this rival's. */
export function reviewsOfAnother(body: string, name: string): boolean {
  return new RegExp(`\\bnot ${escape(name)}['’]s\\b`).test(body);
}

const SAME = /\bsay the same\b/;

/**
 * What a finding says about one rival: its own lines, and which other rivals the finding names. A line it shares with
 * another keeps the whole sentence with both names in it, and one that only points back ("say the same") brings the
 * sentence it points to. With no line of its own, the finding stays as it was written.
 */
export function pointsAbout(body: string, name: string, names: readonly string[]): { lines: PointLine[]; others: string[] } {
  const groups = findingPoints(body, names);
  const mine = groups.filter((group) => group.who.includes(name));
  if (!mine.length) return { lines: [{ text: body, share: null }], others: [] };
  const sentences = sentencesIn(body, names);
  const lines = mine.flatMap((group) => {
    if (group.who.length === 1) {
      return group.lines.map((line) => {
        const at = SAME.test(line.text) ? sentences.findIndex((sentence) => SAME.test(sentence)) : -1;
        if (at >= 0) {
          /* What they say is in the same sentence when it names another rival, else in the one before */
          const whole = names.some((other) => other !== name && sentences[at].includes(other));
          return { ...line, text: whole || at === 0 ? sentences[at] : `${sentences[at - 1]} ${sentences[at]}` };
        }
        return { ...line, text: line.text.replace(/^Its summary names\b/, "Its reviews name").replace(/^Its summary says\b/, "Its reviews say") };
      });
    }
    const shared = sentences.find((sentence) => group.who.every((who) => sentence.includes(who)));
    return shared ? [{ text: shared, share: null }] : group.lines;
  });
  const others = [...new Set(groups.flatMap((group) => group.who))].filter((who) => who !== name);
  return { lines, others };
}
