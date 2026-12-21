/*
  Words that read as one are kept on one line: a month and its day ("Dec 6"), a number and what it
  counts ("27 ads", "40 million"), a range ("40–50%"), a number with a hyphen ("5-star", "GLP-1"), a lone
  "a" with the word after it, and a tick or emoji typed right against a word ("✔A daily"). Only for what is shown: a field being edited, a copied script and
  anything compared keep their plain text.
*/
const NBSP = "\u00a0";
/** Takes no room and shows nothing: the line may not break on either side of it. */
const JOINER = "\u2060";

const MONTH_DAY = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December) (?=\d)/g;
const COUNTED = /(\d[KkMm%+]?) (?=(?:ads?|cuts?|stars?|reviews?|seconds?|minutes?|hours?|days?|weeks?|months?|years?|people|teams?|million|billion)\b)/g;
const RANGE = /(\d%?)([–-])(?=\$?\d)/g;
const HYPHENED = /(\d)-(?=[A-Za-z])|([A-Za-z])-(?=\d)/g;
const MARKED = /(\p{Extended_Pictographic}\uFE0F?)(?=\p{L}|\d)/gu;
const LONE_A = /(^|[\s“"(])([Aa]) (?=\S)/g;

export function glue(text: string): string {
  return text
    .replace(MONTH_DAY, `$1${NBSP}`)
    .replace(COUNTED, `$1${NBSP}`)
    .replace(RANGE, `$1$2${JOINER}`)
    .replace(HYPHENED, `$1$2-${JOINER}`)
    .replace(MARKED, `$1${JOINER}`)
    .replace(LONE_A, `$1$2${NBSP}`);
}

/** The comma or full stop a text opens with: it belongs to the highlight before it. */
export function openingMarks(text: string | undefined): string {
  return /^[,.;:!?]+/.exec(text ?? "")?.[0] ?? "";
}
