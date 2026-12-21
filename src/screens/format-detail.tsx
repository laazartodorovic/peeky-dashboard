/*
  What the format page (format-board.tsx) needs beyond the detail kit.
*/

/** The why, short: its first sentence, without a "so this can wait" the verb already says, lower-cased after the colon. */
export function shortWhy(why: string): string {
  const first = (why.match(/^[^.!?]+[.!?]?/)?.[0] ?? why).replace(/,\s*so this can wait\.?$/i, ".").trim();
  const lowered = /^[A-Z][a-z]+\b(?![.'’])/.test(first) ? first.charAt(0).toLowerCase() + first.slice(1) : first;
  return /[.!?]$/.test(lowered) ? lowered : `${lowered}.`;
}
