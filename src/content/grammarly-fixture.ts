import type { RivalDetails } from "@/lib/brands";

/**
 * Grammarly, the brand the demo opens on. Only public facts belong here. Everything below was read on 2026-12-01.
 * Brand lines are from the public homepage at https://www.grammarly.com.
 * Counts with approximate: true are the ~results on that brand's own public US Meta Ad Library page
 * (active ads, all ad types), not a keyword search. Each page id is in that brand's libraryUrl.
 * Grammarly's own page (view_all_page_id=139729956046003) showed ~110 results.
 * The ad words and formats are from the first page of each library page, up to 30 ads per brand.
 * The split of Image, Video, and Carousel in each note describes that sample, not every live ad.
 * The ad frame is one ProWritingAid image ad, kept in public/ad-pictures.
 * Trustpilot scores and review counts were read at https://www.trustpilot.com/review/<domain>.
 * Review summaries paraphrase Trustpilot's own AI summary of recent reviews. Claude, GPTZero, and
 * Jenni AI had no summary, so their recent reviews were read instead. Other review sites were not read.
 * The ten names first asked for were checked the same way. Wordtune, LanguageTool, Jasper, Copy.ai,
 * and Rytr had no live US ads, and no US page was found for Hemingway. Writesonic had 14 live ads, all
 * selling AI search visibility, not writing help. Writer, Wordvice AI, Ginger, and Linguix had no live
 * US ads either. ChatGPT, Claude, Microsoft Copilot, GPTZero, Jenni AI, Undetectable AI, and Paperpal took
 * their places. Microsoft Copilot's page links to m365copilot.com.
 */

export const GRAMMARLY_FIXTURE = {
  name: "Grammarly",
  site: "https://www.grammarly.com",
  hosts: ["grammarly.com", "www.grammarly.com"],
  /** Hosts that were pasted and did not serve a page. Grammarly's did. */
  unservedHosts: [] as string[],
  pageNote: "These lines are from the public homepage at https://www.grammarly.com, read on 2026-12-01.",
  customer: "for individuals, teams, and larger organizations",
  productIcon: "https://static-web.grammarly.com/cms/master/public/favicon-32x32.png",
  sentences: [
    "Grammarly — Free AI Writing Assistance.",
    "Think big. We'll take care of the details. Work with an AI partner that helps turn your thoughts into writing that's clear, credible, and impossible to ignore.",
    "The page lists paragraph rewrites, tone suggestions, proofreading, a Humanizer agent, and an AI Detector agent.",
    "The page says Grammarly is trusted by 50,000 organizations and 40 million people.",
    "Plans are Free at $0, Pro at $12 a member a month billed yearly or $30 monthly, and Enterprise through Superhuman Go.",
    "The page says Grammarly is now a part of Superhuman, and that it does not sell or monetize user content.",
  ],
  /**
   * Brand page lines read from https://www.grammarly.com on 2026-12-01, plus Grammarly's own US Ad
   * Library page, written in the brand's own voice, as its marketer would put them in a brief.
   */
  brand: {
    audience:
      "We sell to individuals on Free, to individuals and teams on Pro, and to larger organizations on Enterprise.",
    platform:
      "We work in every app and tab, right inside the text box, like Zendesk. 27 of our 30 US Meta ads are one line in Spanish, and the English one is a video.",
    promise:
      "Think big. We'll take care of the details: an AI partner that helps turn your thoughts into writing that's clear, credible, and impossible to ignore.",
    proof:
      "Trusted by 50,000 organizations and 40 million people. Our customers save 20 days a year per user, spend 50% fewer hours writing and editing, and give us a 4.9/5 customer satisfaction rating. We never sell or monetize your content.",
    offer:
      "Free is $0 with 100 AI prompts. Pro is $12 a member a month billed yearly, or $30 billed monthly, with 2,000 AI prompts, full-sentence rewrites, and tone. Yearly billing saves up to 60%. Enterprise runs through Superhuman Go, by contacting sales.",
    cta: "Our buttons are Sign up, It's free, Sign up with Google, Get started, and Contact Sales.",
    always:
      "Say it's free to sign up, and keep the writer's own voice: we promise the right tone without losing your authentic voice.",
    never:
      "Never hide the price after a trial: our Trustpilot reviews mention surprise charges and hard cancellation.",
    success:
      "A finished ad shows a real rewrite or tone suggestion on screen, names the Free plan or the $12 Pro price, and ends on Sign up.",
  },
  /**
   * The brand in one line for the Brand page's heading, read after "Grammarly is". {tone:words}
   * marks the words to highlight: lead for what it is, who for who it is for, offer for the price.
   */
  brandHeadline: "{lead:an AI writing partner} for {who:people and teams}, {offer:free to start}.",
  liveAdsNote: "All ten brands have live US ads. Six of the ten names first asked for had none, so they are not on the list.",
  reviews: "Trustpilot was read for all ten brands and for Grammarly. Other review sites were not read.",
  overview: {
    lede: "Rivals sell 40–50% off and one niche each. Reviews praise ease and fault surprise charges.",
    whatWorks:
      "The writing tools pair a Black Friday discount with one niche: ProWritingAid 50% off for novelists, QuillBot 40% off through Dec 6, and Paperpal up to 50% off research agents. Jenni AI sells citations to academics, GPTZero sells AI detection to teachers, and Undetectable AI sells the opposite: avoid AI flags. ChatGPT and Claude run the most ads and sell images, tasks, and team plans, not writing. On Trustpilot, QuillBot and Paperpal score 4.8, and ChatGPT, Copilot, and Claude under 2.",
    forProduct:
      "27 of the 30 Grammarly ads read are one Spanish line, so English ads have room. Lead with what the homepage puts in one place, rewrites, tone, proofreading, a humanizer, and an AI detector, when each rival sells one of them. Answer 40–50% off with the Free plan and the up to 60% yearly saving. Grammarly's Trustpilot is 3 from 10,495 reviews, with surprise charges and hard cancellation named, so show the price and the cancel path in any trial ad.",
    /**
     * forProduct in one line for a page heading. {tone:words} marks the words to highlight:
     * offer for an offer to answer, fix for a complaint to fix, lead for what to lead with.
     */
    headline: "Grammarly, {offer:answer 40–50% off} with Free. {fix:Show how to cancel} in trial ads.",
    ads: [
      {
        title: "40–50% off for Black Friday",
        body: "All 27 ProWritingAid ads read offer 50% off Premium or Premium Pro, for Black Friday or Cyber Week. 11 of the 16 QuillBot ads say Premium is 40% off through Dec 6. All 7 Paperpal ads put its AI agents at 50% or 40% off for Black Friday.",
        source: "ProWritingAid US Ad Library page, with the QuillBot and Paperpal pages, read 2026-12-01",
      },
      {
        title: "One reader per brand",
        body: "All 27 ProWritingAid ads talk to people writing a book: chapters, plot holes, and flat characters. Jenni AI talks to academics, and 26 of its 30 ads name citations. GPTZero's 30 ads are one line to teachers: spot patterns and evaluate with confidence.",
        source: "ProWritingAid US Ad Library page, with the Jenni AI and GPTZero pages, read 2026-12-01",
      },
      {
        title: "Catch AI, or hide it",
        body: "All 30 Undetectable AI ads read repeat one line: avoid AI flags and make AI-written text sound natural, free to try. GPTZero sells the detector to teachers. A QuillBot video says its AI Detector is built to protect your voice at work.",
        source: "Undetectable AI US Ad Library page, with the GPTZero and QuillBot pages, read 2026-12-01",
      },
      {
        title: "The big assistants don't sell writing",
        body: "9 of the 24 ChatGPT ads read are about ChatGPT Images, and 10 sell ChatGPT Plus for tasks like booking appointments. 7 of 28 Claude ads are customer stories, from Stripe, Salesforce, Palo Alto Networks, and Pratham. Microsoft Copilot sells help in Excel and decks, and one ad offers to shape the tone of a tricky client email.",
        source: "ChatGPT US Ad Library page, with the Claude and Microsoft Copilot pages, read 2026-12-01",
      },
      {
        title: "Proof as a number",
        body: "21 of the 30 Notion ads read say 98% of Forbes Cloud 100 teams use Notion. Jenni AI's ads say it is trusted by 5, 6, or 8 million users, depending on the ad, with a database of over 250 million research papers.",
        source: "Notion US Ad Library page, and Jenni AI's, read 2026-12-01",
      },
      {
        title: "Spoken as the buyer",
        body: "QuillBot's videos speak as a user: my boss asked how my writing got so much better, and a PSA for my smart friends who also like to save. A QuillBot image quotes a 5-star Trustpilot review that calls it the greatest writing tool invented.",
        source: "QuillBot US Ad Library page, read 2026-12-01",
      },
      {
        title: "Grammarly's own ads are in Spanish",
        body: "27 of the 30 Grammarly ads read are one Spanish line, Revisión en tiempo real de todo lo que escribes, as images and videos. The English video asks: keep getting pinged? With Grammarly, you write clearer messages that cut through the clutter.",
        source:
          "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=139729956046003&search_type=page&media_type=all read 2026-12-01",
      },
    ],
    reviews: [
      {
        title: "QuillBot: easy paraphrasing for school",
        body: "Trustpilot shows QuillBot at 4.8 out of 5 from 14,869 reviews. Its summary says reviewers find it intuitive for academic writing, paraphrasing, and grammar, and that it saves time on assignments. Complaints name daily usage limits, AI detection trouble, and lost progress.",
        source: "https://www.trustpilot.com/review/quillbot.com",
      },
      {
        title: "Paperpal: research tools in one place",
        body: "Trustpilot shows Paperpal at 4.8 out of 5 from 591 reviews. Its summary says reviewers like having academic writing, research, and grammar help in one place. Some want more on the free plan, and some found its detector inconsistent.",
        source: "https://www.trustpilot.com/review/paperpal.com",
      },
      {
        title: "ProWritingAid: clear explanations",
        body: "Trustpilot shows ProWritingAid at 4.2 out of 5 from 779 reviews. Its summary praises helpful editing tools, clear explanations of grammar and style, and time saved. Some say suggestions miss the point in creative writing, and that premium features keep appearing in the free version.",
        source: "https://www.trustpilot.com/review/prowritingaid.com",
      },
      {
        title: "Jenni AI: a research mentor",
        body: "Trustpilot shows Jenni AI at 3.8 out of 5 from 169 reviews, with no summary. Recent reviews call it a 24/7 research mentor that finds literature faster and reviews a drafted paper. One says it uses too many citations and writes with too much flair.",
        source: "https://www.trustpilot.com/review/jenni.ai",
      },
      {
        title: "Undetectable AI: fast support, hard refunds",
        body: "Trustpilot shows Undetectable AI at 3.5 out of 5 from 1,025 reviews. Its summary praises a polite, responsive support team. Complaints name confusing subscription terms, free trials that led to charges, and slow refunds.",
        source: "https://www.trustpilot.com/review/undetectable.ai",
      },
      {
        title: "GPTZero: charged after a free trial",
        body: "Trustpilot shows GPTZero at 2.1 out of 5 from 149 reviews, with no summary. Recent reviews describe a charge on the first day of a free trial, an annual fee without a clear warning, and a cancellation that took a fight. One says it flags academic writing as AI.",
        source: "https://www.trustpilot.com/review/gptzero.me",
      },
      {
        title: "Notion: powerful once learned",
        body: "Trustpilot shows Notion at 2.1 out of 5 from 448 reviews. Its summary names a subscription that is hard to cancel, unexpected charges, a steep learning curve, and bugs. Some praise it for organizing notes, templates, and syncing, once they know the system.",
        source: "https://www.trustpilot.com/review/notion.so",
      },
      {
        title: "ChatGPT: helpful, often wrong",
        body: "Trustpilot shows ChatGPT at 1.6 out of 5 from 4,124 reviews. Its summary says reviewers get wrong information and constant mistakes, hit restrictive guardrails, and find the plans expensive. Some find it helpful for daily tasks and studies, with clear explanations.",
        source: "https://www.trustpilot.com/review/chatgpt.com",
      },
      {
        title: "Microsoft Copilot: forgets the context",
        body: "Trustpilot shows Microsoft Copilot at 1.5 out of 5 from 544 reviews. Its summary says it loses uploaded files, forgets instructions, loses context across chats, and gives incorrect details. Some find it useful for ideas and light tasks.",
        source: "https://www.trustpilot.com/review/copilot.microsoft.com",
      },
      {
        title: "Claude: limits and billing",
        body: "Trustpilot shows Claude at 1.5 out of 5 from 2,207 reviews, with no summary. Recent reviews describe errors and forgotten instructions on paid plans, usage limits, billing that stopped working, and an account locked after an upgrade.",
        source: "https://www.trustpilot.com/review/claude.ai",
      },
    ],
    fails: [
      {
        title: "Charges after a free trial",
        body: "GPTZero reviewers describe a charge on a free trial's first day and an annual fee without a clear warning. Undetectable AI's summary names free trials that led to charges and slow refunds, and Notion's names a subscription that is hard to cancel.",
        source:
          "https://www.trustpilot.com/review/gptzero.me https://www.trustpilot.com/review/undetectable.ai https://www.trustpilot.com/review/notion.so",
      },
      {
        title: "Wrong answers and forgotten instructions",
        body: "Trustpilot reviews of the big assistants repeat one complaint. ChatGPT gives wrong information, Microsoft Copilot loses files and context, and Claude reviewers describe forgotten instructions on paid plans.",
        source:
          "https://www.trustpilot.com/review/chatgpt.com https://www.trustpilot.com/review/copilot.microsoft.com https://www.trustpilot.com/review/claude.ai",
      },
      {
        title: "Limits on the free plan",
        body: "QuillBot's summary names daily usage limits on core features. Paperpal's says the free version is very limited, and ProWritingAid's says premium features keep appearing in the free version.",
        source:
          "https://www.trustpilot.com/review/quillbot.com https://www.trustpilot.com/review/paperpal.com https://www.trustpilot.com/review/prowritingaid.com",
      },
      {
        title: "Detectors that flag real writing",
        body: "A GPTZero reviewer says it flags writing that meets academic standards as AI. QuillBot's summary names trouble with AI content detection, and Paperpal's names a detector that behaves inconsistently.",
        source:
          "https://www.trustpilot.com/review/gptzero.me https://www.trustpilot.com/review/quillbot.com https://www.trustpilot.com/review/paperpal.com",
      },
    ],
    offer: [
      {
        title: "40–50% off against a free plan",
        body: "ProWritingAid offers 50% off, QuillBot 40% off through Dec 6, and Paperpal up to 50% off. Grammarly's page shows a Free plan, and Pro at $12 a member a month billed yearly or $30 monthly, saving up to 60%. No Black Friday price was on the Grammarly homepage.",
        source: "ProWritingAid, QuillBot, and Paperpal US Ad Library pages; grammarly.com, stored 2026-12-01",
      },
      {
        title: "Free trials that turn into charges",
        body: "GPTZero and Undetectable AI reviewers describe free trials that became charges. Grammarly's own Trustpilot summary names unexpected charges and hard cancellation, from 10,495 reviews at 3 out of 5.",
        source:
          "https://www.trustpilot.com/review/gptzero.me https://www.trustpilot.com/review/undetectable.ai https://www.trustpilot.com/review/www.grammarly.com",
      },
      {
        title: "One tool against one job each",
        body: "Each writing rival sells one job: GPTZero detects AI, Undetectable AI hides it, Jenni AI cites, and ProWritingAid edits fiction. Grammarly's homepage lists rewrites, tone, proofreading, a Humanizer agent, and an AI Detector agent in one place.",
        source: "Grammarly homepage and rival ads, stored 2026-12-01",
      },
    ],
  },
  scans: [
    {
      name: "QuillBot",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Carousel", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "16 ads were read: 11 videos, 4 carousels, and 1 image. 11 of the 16 say Premium is 40% off through Dec 6.",
    },
    {
      name: "ProWritingAid",
      analyzed: true,
      image: "stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "27 ads were read: 26 images and 1 video. One image was stored. All 27 offer 50% off and speak to people writing a book.",
    },
    {
      name: "ChatGPT",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "24 ads were read: 22 carousels and 2 videos. Ads under creator names also run on ChatGPT's page.",
    },
    {
      name: "Claude",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "28 ads were read: 25 carousels and 3 videos. Ads under creator names also run on Claude's page.",
    },
    {
      name: "Microsoft Copilot",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "28 ads were read, all carousels. 6 of the 28 offer a free trial. Ads under creator names also run on that page.",
    },
    {
      name: "Notion",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel", "Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 carousels, 5 videos, and 4 images. 21 of the 30 cite 98% of Forbes Cloud 100 teams.",
    },
    {
      name: "Jenni AI",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read, all carousels. 26 of the 30 name citations.",
    },
    {
      name: "Paperpal",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "7 ads were read: 6 images and 1 video. All 7 offer 40% or 50% off for Black Friday.",
    },
    {
      name: "GPTZero",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 22 images and 8 videos, all with one line to teachers.",
    },
    {
      name: "Undetectable AI",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Image", "Carousel"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 videos, 8 images, and 1 carousel, all with one line: avoid AI flags.",
    },
  ],
  adFrame: {
    label: "ProWritingAid",
    imageUrl: "/ad-pictures/prowritingaid.jpg",
  },
  /** Media properties across the 250 rival ads read, most common first: 131 carousels, 67 images, 52 videos. */
  formats: [
    { rank: 1, name: "Carousel" },
    { rank: 2, name: "Image" },
    { rank: 3, name: "Video" },
  ],
  /** Image and carousel ad words, copied exactly from each US Ad Library page on 2026-12-01. */
  briefs: [
    {
      name: "ProWritingAid",
      text: "Something feels off, but you can’t see what? ProWritingAid shows you what’s holding each passage back, and why, so you can fix it yourself. Get 50% off this Black Friday: ✔️ 25+ line-editing reports ✔️ A daily Chapter Critique ✔️ Pacing and overused word checks ✔️ Unlimited Rephrases …and more.",
    },
    {
      name: "Microsoft Copilot",
      text: "Tricky client email? Copilot can help you shape the tone, so you can make your point professionally and send with confidence.",
    },
    {
      name: "Notion",
      text: "The AI workspace enterprise teams already trust. See why 98% of Forbes Cloud 100 teams use Notion.",
    },
    {
      name: "Jenni AI",
      text: "Jenni AI is your trustworthy tool designed to assist students and academics not replace them. Features include: ✍️Auto-Citation 💬Chat to your research 🌍Multilingual support in 30+ languages Save time and join over 5 million users writing smarter not harder with Jenni.ai",
    },
    {
      name: "Claude",
      text: "Claude helps draft, check, and finish reports, replies, and plans, while your team decides what goes out.",
    },
    {
      name: "Paperpal",
      text: "Build your dream research team with Paperpal's AI agents - now 50% off this Black Friday.",
    },
  ],
  /** Video ad words, copied exactly from each US Ad Library page on 2026-12-01. */
  scripts: [
    {
      name: "QuillBot",
      text: "My boss asked how my writing got so much better. Here's my secret: Quillbot Premium, 40% off through Dec 6.",
    },
    {
      name: "Undetectable AI",
      text: "Avoid AI flags. Make AI-written text sound natural with Undetectable AI. Try it for free.",
    },
    {
      name: "GPTZero",
      text: "GPTZero helps teachers spot patterns, evaluate with confidence, and make informed next steps.",
    },
    {
      name: "ChatGPT",
      text: "Snap a photo of a label and ask ChatGPT to help you understand the ingredients.",
    },
  ],
  /**
   * Ten concepts for Grammarly. Each hook is a stored line found by `find` in briefs, scripts,
   * the homepage sentences, or the overview cards. `library` names the rival the line came from.
   */
  concepts: [
    { id: "answer-fifty-off", title: "Answer 50% off", formatId: "static-callout-ads", from: "brief", find: "Get 50% off this Black Friday", library: "ProWritingAid" },
    { id: "tricky-client-email", title: "The tricky client email", formatId: "before-after", from: "brief", find: "Tricky client email", library: "Microsoft Copilot" },
    { id: "my-boss-asked", title: "My boss asked", formatId: "tt-reels-format", from: "script", find: "My boss asked", library: "QuillBot" },
    { id: "avoid-ai-flags", title: "Avoid AI flags, in your own voice", formatId: "objection-handling", from: "script", find: "Avoid AI flags", library: "Undetectable AI" },
    { id: "teachers-check", title: "What a teacher checks", formatId: "authority-angle", from: "script", find: "helps teachers", library: "GPTZero" },
    { id: "forbes-cloud-100", title: "98% of a famous list", formatId: "statistics", from: "brief", find: "Forbes Cloud 100", library: "Notion" },
    { id: "assist-not-replace", title: "Assist, not replace", formatId: "headline-ads", from: "brief", find: "not replace them", library: "Jenni AI" },
    { id: "team-decides", title: "Your team decides what goes out", formatId: "founders-content", from: "brief", find: "your team decides what goes out", library: "Claude" },
    { id: "forty-million", title: "40 million people", formatId: "grid-statics", from: "sentence", find: "40 million people", library: null },
    { id: "price-after-trial", title: "Show the price after the trial", formatId: "objection-handling", from: "card", find: "free trial's first day", library: null, dont: "Do not hide the price after a free trial. Grammarly's own reviews name surprise charges." },
  ] as Array<{
    id: string;
    title: string;
    formatId: string;
    from: "brief" | "script" | "sentence" | "card";
    find: string;
    library: string | null;
    dont?: string;
  }>,
  competitors: [
    {
      name: "QuillBot",
      reason: "AI writing tools to paraphrase, check grammar, analyze tone, and improve fluency.",
      domain: "quillbot.com",
      icon: "https://quillbot.com/rebrand/favicon-32x32.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=1533787643335583&search_type=page&media_type=all",
      adCount: 16,
      approximate: true,
      details: {
        buyer: "Students and working writers who want their writing to sound better. Its videos speak as a user whose boss noticed.",
        page: "QuillBot's own page. Its videos are shot as a user talking, not as the brand.",
        how: "Paste text and QuillBot paraphrases it, checks the grammar, and shifts the tone. Premium unlocks the full tools.",
        link: "quillbot.com, to Premium at 40% off through Dec 6",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "ProWritingAid",
      reason: "A toolkit to improve prose and finish a draft, sold to people writing a book.",
      domain: "prowritingaid.com",
      icon: "https://prowritingaid.com/favicon.ico?v=2",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=354326994641543&search_type=page&media_type=all",
      adCount: 27,
      approximate: true,
      details: {
        buyer: "People writing a book: novelists fighting plot holes, flat characters, and slow pacing.",
        page: "ProWritingAid's own page.",
        how: "It runs 25+ line-editing reports on a draft, with a daily Chapter Critique, pacing and overused-word checks, and Rephrases.",
        link: "prowritingaid.com, to Premium at 50% off for Black Friday",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "ChatGPT",
      reason: "OpenAI's assistant to answer questions, write, create images, complete work, and code.",
      domain: "chatgpt.com",
      icon: "https://chatgpt.com/unauth-mweb/images/favicon-48x48.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=616148004918000&search_type=page&media_type=all",
      adCount: 380,
      approximate: true,
      details: {
        buyer: "Everyday users with a task to hand off: making an image, booking an appointment, reading a label.",
        page: "OpenAI's ChatGPT page, which also runs ads under creator names.",
        how: "Ask in a chat and ChatGPT answers, writes, makes images, or does the task. Plus adds more of it.",
        link: "chatgpt.com and the ChatGPT app",
        creators: [{ name: "Sample creator", detail: "Creator ads on ChatGPT's page" }],
      } satisfies RivalDetails,
    },
    {
      name: "Claude",
      reason: "Anthropic's AI assistant to hand off tasks, write, analyze, and code.",
      domain: "claude.ai",
      icon: "https://claude.com/icon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=989603317562933&search_type=page&media_type=all",
      adCount: 180,
      approximate: true,
      details: {
        buyer: "Teams and businesses. 7 of its 28 ads are customer stories from Stripe, Salesforce, Palo Alto Networks, and Pratham.",
        page: "Anthropic's Claude page, which also runs ads under creator names.",
        how: "Hand Claude a task and it drafts, checks, and finishes reports, replies, and plans, while your team decides what goes out.",
        link: "claude.ai, to its team plans",
        creators: [{ name: "Sample creator", detail: "Creator ads on Claude's page" }],
      } satisfies RivalDetails,
    },
    {
      name: "Microsoft Copilot",
      reason: "Microsoft's AI to create, brainstorm, learn, and solve problems, with Copilot in apps like Excel.",
      domain: "copilot.microsoft.com",
      icon: "https://res.cdn.office.net/officehub/images/content/images/unauth-copilotcom/favicon-copilot-brand-refresh-23392c1f66.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=115557231802005&search_type=page&media_type=all",
      adCount: 43,
      approximate: true,
      details: {
        buyer: "People at work in Microsoft apps: Excel sheets, decks, and the tricky client email.",
        page: "Microsoft Copilot's page, which also runs ads under creator names.",
        how: "Copilot works inside apps like Excel and Outlook: it drafts, shapes the tone, and builds decks. 6 of its 28 ads offer a free trial.",
        link: "m365copilot.com",
        creators: [{ name: "Sample creator", detail: "Creator ads on Copilot's page" }],
      } satisfies RivalDetails,
    },
    {
      name: "Notion",
      reason: "A shared workspace for teams and AI agents, with Notion AI built into its docs.",
      domain: "notion.com",
      icon: "https://www.notion.com/front-static/logo-ios.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=825120160874613&search_type=page&media_type=all",
      adCount: 47,
      approximate: true,
      details: {
        buyer: "Enterprise teams. 21 of its 30 ads say 98% of Forbes Cloud 100 teams use Notion.",
        page: "Notion's own page.",
        how: "One shared workspace for docs, wikis, and projects, with Notion AI and agents built in.",
        link: "notion.com, to its enterprise workspace",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Jenni AI",
      reason: "AI research and academic writing assistant for essays, papers, and citations.",
      domain: "jenni.ai",
      icon: "https://sz8yfrw1thah1c6r.public.blob.vercel-storage.com/media/ERRvDx9910nJtxJpyTOUQlmdTY.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=122125014313430&search_type=page&media_type=all",
      adCount: 32,
      approximate: true,
      details: {
        buyer: "Students and academics writing essays and papers who need citations.",
        page: "Jenni AI's own page.",
        how: "It writes alongside you, cites from over 250 million research papers, and lets you chat with your sources in 30+ languages.",
        link: "jenni.ai, free to start",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Paperpal",
      reason: "AI academic writing tool with a grammar checker, paraphraser, and citation generator.",
      domain: "paperpal.com",
      icon: "https://cdn.paperpal.com/assets/images/logo/favicon-32x32.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=113721650755888&search_type=page&media_type=all",
      adCount: 7,
      approximate: true,
      details: {
        buyer: "Researchers and academic writers getting a paper ready.",
        page: "Paperpal's own page.",
        how: "AI agents for research and academic writing, with a grammar checker, a paraphraser, and a citation generator.",
        link: "paperpal.com, to its agents at 50% off for Black Friday",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "GPTZero",
      reason: "Free AI detector that scores text sentence by sentence.",
      domain: "gptzero.me",
      icon: "https://gptzero.me/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=115905301386621&search_type=page&media_type=all",
      adCount: 120,
      approximate: true,
      details: {
        buyer: "Teachers checking student work for AI writing.",
        page: "GPTZero's own page.",
        how: "Paste text and GPTZero scores it sentence by sentence for AI writing.",
        link: "gptzero.me, to the free detector",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Undetectable AI",
      reason: "Rewrites AI-generated text to read like human writing.",
      domain: "undetectable.ai",
      icon: "https://undetectable.ai/apple-touch-icon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=137953576074601&search_type=page&media_type=all",
      adCount: 35,
      approximate: true,
      details: {
        buyer: "Students and writers whose AI-written text gets flagged.",
        page: "Undetectable AI's own page.",
        how: "Paste AI-written text and it rewrites it to read as human, so detectors don't flag it.",
        link: "undetectable.ai, free to try",
        creators: [],
      } satisfies RivalDetails,
    },
  ],
};
