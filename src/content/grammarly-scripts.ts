import type { ConceptScene, ConceptWriting } from "@/lib/concepts";

/**
 * The full script for every concept grammarly-fixture.ts stores, keyed by concept id. Every line rests on
 * Grammarly's stored lines (its promise, proof, offer, CTA buttons and rules); a rival's ad line is where a
 * concept starts, never its script.
 */

const scene = (shows: string, says = "", text = ""): ConceptScene => ({ shows, says, text });

export const GRAMMARLY_SCRIPTS: Record<string, ConceptWriting> = {
  "answer-fifty-off": {
    idea: "Answer a rival's 50% off with the price itself: a real Grammarly suggestion, with arrows to what Free does and what Pro costs.",
    hook: "No Black Friday code. Free is free.",
    effort: 1,
    production: "One still: a real suggestion in an email, three arrows, set in Figma.",
    dos: ["Speak to: individuals choosing a writing tool on price.", "Why here: ProWritingAid leads with 50% off; our own price is simpler to say.", "Show a real suggestion, not a mock-up."],
    donts: ["Don't invent a discount or a deadline.", "Don't hide that Pro is $12 billed yearly."],
    scenes: [
      scene("A real email draft with a Grammarly tone suggestion open on one sentence.", "", "Free is free."),
      scene("Arrow to the suggestion.", "", "Rewrites in your tone"),
      scene("Arrow to the Grammarly button in the text box.", "", "Works in every app and tab"),
      scene("Arrow to a small price tag in the corner.", "", "Pro: $12/mo, billed yearly"),
    ],
    copy: { primary: "No code to hunt for. Grammarly is free to sign up, and Pro is $12 a month billed yearly, with full-sentence rewrites and tone.", headline: "Free to start. $12 for Pro.", cta: "Sign up" },
  },
  "tricky-client-email": {
    idea: "Show the tricky client email before and after: the draft as written, then the same email after one tone suggestion, side by side.",
    hook: "The email I almost sent my client.",
    effort: 1,
    production: "A screen recording of a real draft in Gmail, cut into before and after. 15 seconds.",
    dos: ["Speak to: people who write to clients every day.", "Why here: Microsoft Copilot runs a tricky client email; we show the rewrite on screen.", "Show a real tone suggestion."],
    donts: ["Don't show a real client's name or address.", "Don't say it writes the email for you."],
    scenes: [
      scene("A blunt client email draft in Gmail.", "This is the email I almost sent my client.", "Before"),
      scene("Grammarly's tone suggestion opens on the harshest line.", "", "Sounds harsh?"),
      scene("One click: the line rewrites, same meaning, calmer.", "Same point. Better tone.", "After"),
      scene("Both versions side by side, then the logo.", "Grammarly. It's free to sign up.", "Free to sign up"),
    ],
    copy: { primary: "Keep your point, lose the edge. Grammarly suggests the right tone in the email you're already writing. Free to sign up.", headline: "Write the tricky email once", cta: "Sign up" },
  },
  "my-boss-asked": {
    idea: "A fast Reel in four cuts: the boss's message, the rushed reply, Grammarly shortening it in the text box, the reply sent.",
    hook: "My boss asked for a quick summary.",
    effort: 1,
    production: "A phone screen recording, four cuts, one caption on each. 10 to 12 seconds, vertical.",
    dos: ["Speak to: people who write at work all day.", "Why here: QuillBot's “my boss asked” works on Reels; ours shows the fix in the text box.", "Keep every cut on a real screen."],
    donts: ["Don't reuse QuillBot's lines.", "Don't show a real company's Slack."],
    scenes: [
      scene("A Slack message from a boss asking for a quick summary.", "", "My boss asked for a quick summary"),
      scene("A long, messy reply being typed.", "", "Me, typing a novel"),
      scene("Grammarly's suggestion cuts it to three clear lines.", "", "Make it shorter?"),
      scene("The short reply sent; a thumbs-up comes back.", "", "Sent."),
    ],
    copy: { primary: "Clear, short, sent. Grammarly works right inside Slack, your email and every tab. Free to sign up.", headline: "Shorter, right in the text box", cta: "Get started" },
  },
  "avoid-ai-flags": {
    name: "Still your voice",
    idea: "Answer the worry that AI makes you sound like AI: a writer shows a paragraph before and after, and it still sounds like them.",
    hook: "Worried AI will make you sound like AI?",
    effort: 2,
    production: "A writer on camera, then their screen. 20 seconds, phone camera and a screen recording.",
    dos: ["Speak to: writers who don't want to sound generated.", "Why here: Undetectable AI sells hiding AI; we answer with keeping your own voice.", "Show them accepting one suggestion and skipping another."],
    donts: ["Don't promise to get past AI detectors.", "Don't call the writing undetectable."],
    scenes: [
      scene("A writer, to camera.", "Worried AI will make you sound like AI?"),
      scene("Their own paragraph with one Grammarly suggestion.", "Grammarly suggests. I choose what stays.", "You choose each change"),
      scene("The paragraph after: their words, clearer.", "It's still my voice. Just clearer.", "Still your voice"),
      scene("The logo.", "Free to sign up.", "Free to sign up"),
    ],
    copy: { primary: "The right tone without losing your voice. Grammarly suggests; you choose what stays. Free to sign up.", headline: "Clearer, and still you", cta: "Sign up" },
  },
  "teachers-check": {
    idea: "A teacher says what she looks for in an essay, then shows a student fixing an unclear sentence with Grammarly, in their own words.",
    hook: "Here's what I actually check in an essay.",
    effort: 2,
    production: "A real teacher at a desk, then the screen. 25 seconds.",
    dos: ["Speak to: students, and the teachers who read their work.", "Why here: GPTZero speaks to teachers about AI; we show writing a teacher can trust.", "Use a real teacher, not an actor in a costume."],
    donts: ["Don't claim Grammarly detects AI.", "Don't show a real student's name."],
    scenes: [
      scene("A teacher at a desk with a stack of essays.", "Here's what I actually check in an essay."),
      scene("An essay paragraph on screen.", "Is the point clear? Does every sentence carry it?", "Clear point. Clear sentences."),
      scene("Grammarly marks a wordy sentence; the student rewrites it.", "Grammarly flags it. The student fixes it.", "The writing stays theirs"),
      scene("The logo.", "Free to sign up.", "Free to sign up"),
    ],
    copy: { primary: "Clearer writing that stays the student's own. Grammarly flags what's unclear; the writer makes the call. Free to sign up.", headline: "What a teacher looks for", cta: "Sign up" },
  },
  "forbes-cloud-100": {
    name: "20 days back a year",
    idea: "One number per still, from what our customers report: 20 days saved a year per user, and 50% fewer hours writing and editing.",
    hook: "20 days back, every year.",
    effort: 1,
    production: "One still in brand colors, set in Figma: the number large, where it comes from small.",
    dos: ["Speak to: team leads who count hours.", "Why here: Notion leads with a famous list; our own numbers are about time saved.", "Say where the number comes from."],
    donts: ["Don't borrow Notion's Forbes claim.", "Don't round 20 days up."],
    scenes: [
      scene("A plain background in brand color.", "", "20 days back, every year"),
      scene("The number, large, in the middle.", "", "20 days saved per user, per year"),
      scene("A smaller line under it.", "", "50% fewer hours writing and editing"),
      scene("A footer with the logo and the source.", "", "What our customers report"),
    ],
    copy: { primary: "Our customers save 20 days a year per user and spend 50% fewer hours writing and editing. Free to sign up.", headline: "20 days back a year", cta: "Sign up" },
  },
  "assist-not-replace": {
    idea: "A headline ad: one sentence on what Grammarly does and what it leaves to you, over a real suggestion.",
    hook: "It suggests. You decide.",
    effort: 1,
    production: "One still: the headline set large over a cropped real suggestion.",
    dos: ["Speak to: people who want help, not a ghostwriter.", "Why here: Jenni AI says it assists rather than replaces; we say it in our own words.", "Keep it to one headline."],
    donts: ["Don't reuse Jenni AI's line.", "Don't add a second message."],
    scenes: [
      scene("A cropped real Grammarly suggestion, softly blurred."),
      scene("The headline set large across it.", "", "It suggests. You decide."),
      scene("A small line and the logo at the bottom.", "", "Your words, made clearer. Free to sign up."),
    ],
    copy: { primary: "Think big. We'll take care of the details. Grammarly suggests clearer, credible writing, and every change is yours to accept.", headline: "It suggests. You decide.", cta: "Sign up" },
  },
  "team-decides": {
    name: "Every suggestion is your team's call",
    idea: "Someone who works at Grammarly, to camera, on what stays in a team's hands, with our privacy line, for teams on Pro and Enterprise.",
    hook: "Every suggestion Grammarly makes is your team's call.",
    effort: 2,
    production: "One person who works at Grammarly, phone camera, one room. 25 seconds.",
    dos: ["Speak to: team leads choosing a tool for everyone.", "Why here: Claude sells control to teams; we pair it with our privacy line.", "Use someone who really works at Grammarly."],
    donts: ["Don't reuse Claude's line.", "Don't name a customer without permission."],
    scenes: [
      scene("The speaker at a desk, phone camera.", "Every suggestion Grammarly makes is your team's call."),
      scene("Screen: a team's shared doc with tone suggestions.", "It works in the tools your team already uses.", "Every app and tab"),
      scene("Back on the speaker.", "And we never sell or monetize your content.", "We never sell your content"),
      scene("The logo and the plans.", "Pro for teams. Enterprise through sales.", "Pro · Enterprise"),
    ],
    copy: { primary: "Clear writing across your team, in every app and tab. We never sell or monetize your content.", headline: "Your team's call, every time", cta: "Contact Sales" },
  },
  "forty-million": {
    idea: "A grid of four tiles, one fact each: 40 million people, 50,000 organizations, 4.9/5, and free to sign up.",
    hook: "40 million people write with Grammarly.",
    effort: 1,
    production: "One still, four tiles in brand colors, set in Figma.",
    dos: ["Speak to: people deciding whether to try it.", "Why here: the homepage leads with these numbers.", "One fact per tile."],
    donts: ["Don't add a number that was not stored.", "Don't put two facts in one tile."],
    scenes: [
      scene("Tile 1, top left.", "", "40 million people"),
      scene("Tile 2, top right.", "", "50,000 organizations"),
      scene("Tile 3, bottom left.", "", "4.9/5 customer satisfaction"),
      scene("Tile 4, bottom right, with the logo.", "", "Free to sign up"),
    ],
    copy: { primary: "Trusted by 50,000 organizations and 40 million people. Free to sign up.", headline: "Join 40 million people", cta: "Sign up" },
  },
  "price-after-trial": {
    idea: "Answer the fear of surprise charges by saying the price up front, before anyone starts.",
    hook: "What does it cost after the free part?",
    effort: 1,
    production: "A person to camera, then the plans on screen. 20 seconds.",
    dos: ["Speak to: people who read reviews before they pay.", "Why here: our reviews mention surprise charges; saying the price answers them.", "Show both Pro prices."],
    donts: ["Do not hide the price after a free trial. Grammarly's own reviews name surprise charges.", "Don't call Pro free."],
    scenes: [
      scene("A person, to camera.", "What does it cost after the free part? Here it is."),
      scene("The plans on screen: Free and Pro.", "Free is $0. Pro is $12 a month billed yearly, or $30 monthly.", "Free $0 · Pro $12/mo, billed yearly"),
      scene("Back on the person.", "No surprise. That's the price.", "The price, up front"),
      scene("The logo.", "Sign up free.", "Free to sign up"),
    ],
    copy: { primary: "Free is $0 with 100 AI prompts. Pro is $12 a month billed yearly, or $30 billed monthly. The price, before you start.", headline: "The price, up front", cta: "Sign up" },
  },
};
