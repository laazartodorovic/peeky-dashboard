import type { BrandFixture, RivalDetails } from "@/lib/brands";

/**
 * Duolingo, one of the demo's brands. Only the supplied public facts belong here. Everything below was read on 2026-12-08.
 * Homepage lines are from the public homepage at https://www.duolingo.com. The brand's proof and offer also
 * use https://www.duolingo.com/super (plans, the free week, learner counts) and https://www.duolingo.com/efficacy.
 * Neither page showed a price for Super.
 * Counts with approximate: true are the ~results on that brand's own public US Meta Ad Library page
 * (active ads, all ad types), not a keyword search. Each page id is in that brand's libraryUrl.
 * Duolingo's own page (view_all_page_id=141935472517297) showed ~42 results.
 * The ad words and formats are from the first page of each library page, up to 30 ads per brand.
 * Dynamic ads are counted by the media they carry (image or video), and Preply's catalog ads as carousels.
 * The split of Image, Video, and Carousel in each note describes that sample, not every live ad.
 * The ad frame is one Migaku image ad, kept in public/ad-pictures.
 * Trustpilot scores and review counts were read at https://www.trustpilot.com/review/<domain>.
 * Review summaries paraphrase Trustpilot's own AI summary of recent reviews. Rosetta Stone, Migaku, and
 * Berlitz had no summary, so their recent reviews were read instead. Mango Languages had no reviews at all.
 * Other review sites were not read.
 * The fourteen names first asked for were checked the same way. Babbel had no live US ads on any of its
 * three pages, and Memrise, Mondly, Lingoda, and Promova had none on theirs. A US keyword search showed no
 * ads from Busuu or italki, and no US page was found for Speak. Rosetta Stone, Pimsleur, Preply, Praktika,
 * LanguaTalk, and Migaku had live ads. Talkpal, Lingopie, Mango Languages, and Berlitz took the other
 * places. Berlitz's page is named Berlitz US.
 */

export const DUOLINGO_FIXTURE = {
  name: "Duolingo",
  site: "https://www.duolingo.com",
  hosts: ["duolingo.com", "www.duolingo.com"],
  /** Hosts that were pasted and did not serve a page. Duolingo's did. */
  unservedHosts: [] as string[],
  pageNote: "These lines are from the public homepage at https://www.duolingo.com, read on 2026-12-08.",
  customer: "for anyone learning a language, chess, or math, with products for schools and businesses",
  productIcon: "https://d35aaqx5ub95lt.cloudfront.net/images/duolingo-touch-icon2.png",
  sentences: [
    "Duolingo — The world’s most popular way to learn.",
    "The most fun way to learn languages, chess, and more! free. fun. effective.",
    "Learning with Duolingo is fun, and research shows that it works! With quick, bite-sized lessons, you’ll earn points and unlock new levels while gaining real-world communication skills.",
    "The page lists 40 language courses, from Spanish and Japanese to Navajo, High Valyrian, and Klingon, plus chess and math.",
    "The page says lessons use research-backed teaching methods, game-like features, reminders from Duo the owl, and AI that sets the level and pace.",
    "The page offers to try 1 week free, and sells the Duolingo English Test as convenient, fast, and affordable.",
  ],
  /**
   * Brand page lines read from https://www.duolingo.com, /super, and /efficacy on 2026-12-08, plus
   * Duolingo's own US Ad Library page, written in the brand's own voice, as its marketer would put them in a brief.
   */
  brand: {
    audience:
      "We teach anyone who wants to learn a language, chess, or math, at their own level and pace. Learners use Duolingo free, Super, or Super Family for up to 6 accounts, and we also run Duolingo for Schools, Duolingo for Business, and the Duolingo English Test.",
    platform:
      "We live on the phone, with iPhone and Android apps for breaks and commutes. All 30 of our US Meta ads read use Install now and link to Google Play: 24 videos and 6 images.",
    promise:
      "The most fun way to learn languages, chess, and more: free, fun, effective. With quick, bite-sized lessons, you earn points and unlock new levels while gaining real-world communication skills.",
    proof:
      "Research shows that it works: you can learn 5 university semesters' worth of French or Spanish in 5 sections of Duolingo, and our learners scored higher on language tests in 2024 than in 2023 or 2020. We have 100+ language courses and 500m+ total learners worldwide, and we're the #1 downloaded education app.",
    offer:
      "Duolingo is free. Super Duolingo starts with 1 week free, no commitment, cancel anytime: unlimited mistakes, no ads, and personalized practice. Super Family covers up to 6 Super accounts. We remind you on day 5 and charge on day 7; cancel anytime 24 hours before. Our pages show no price.",
    cta: "Our buttons are Get started, I already have an account, Try 1 week free, Start my 1 week free, Certify your English, and Install now in our ads.",
    always:
      "Say it's free, keep it fun, and let Duo the owl keep the habit going: quick, bite-sized lessons, game-like features, and friendly reminders.",
    never:
      "Never hide when the free week turns into a charge: our Trustpilot reviews name unexpected subscription charges, billing problems, and no responsive support.",
    success:
      "A finished ad shows a real Duolingo lesson on a phone, says it's free or 1 week free of Super, and ends on Install now or Get started.",
  },
  /**
   * The brand in one line for the Brand page's heading, read after "Duolingo is". {tone:words}
   * marks the words to highlight: lead for what it is, who for who it is for, offer for the price.
   */
  brandHeadline: "{lead:bite-sized, game-like language lessons} for {who:anyone, anywhere}, {offer:free to start}.",
  liveAdsNote:
    "All ten brands have live US ads. Babbel, Busuu, italki, Speak, Memrise, Mondly, Lingoda, and Promova had none found, so Talkpal, Lingopie, Mango Languages, and Berlitz took their places.",
  reviews: "Trustpilot was read for all ten brands and for Duolingo. Mango Languages had no reviews there. Other review sites were not read.",
  overview: {
    lede: "Rivals sell speaking without fear: AI tutors, real tutors, and TV shows. Reviews praise speaking practice and fault surprise renewals.",
    whatWorks:
      "Most rivals sell speaking out loud. 22 of the 30 Talkpal ads promise practice without fear or judgment, every LanguaTalk ad says you freeze up when it's time to speak, and Praktika runs ~3,000 ads for AI tutors. Preply sells a real tutor, and Migaku and Lingopie sell learning from shows, with a free trial. Rosetta Stone and Mango aim at typical apps and streaks. On Trustpilot, Lingopie, Talkpal, Preply, and Pimsleur score 4.4 to 4.6, and Rosetta Stone 1.9.",
    forProduct:
      "13 of the 30 Duolingo ads read are one video line, Learn a Language Without Ads, and 9 push the Pokémon collab or its rewards. Rivals now name streaks and typical apps, so answer with speaking and proof: research shows it works, 5 university semesters' worth of French or Spanish in 5 sections. Duolingo's Trustpilot is 1.5 from 8,332 reviews, with unexpected charges named, so say on which day the free week charges in every trial ad.",
    /**
     * forProduct in one line for a page heading. {tone:words} marks the words to highlight:
     * offer for an offer to answer, fix for a complaint to fix, lead for what to lead with.
     */
    headline: "Duolingo, {lead:show the speaking}, not the streak. {fix:Say when the trial charges}.",
    ads: [
      {
        title: "Speak without fear",
        body: "12 of the 30 Talkpal ads read ask: nervous to speak a new language? 22 of the 30 promise practice with AI without fear or judgment. All 14 LanguaTalk ads say you know hundreds of Spanish words but freeze up when it's time to speak, and 2 of the 5 Mango ads say the same.",
        source: "Talkpal US Ad Library page, with the LanguaTalk and Mango Languages pages, read 2026-12-08",
      },
      {
        title: "AI tutors, by the thousand",
        body: "Praktika's page shows ~3,000 live US ads. All 30 read are videos, 29 name AI tutors, and the 19 in English promise gamified lessons and no boring grammar drills. The other 11 are in Spanish, Portuguese, German, Polish, or Korean. 16 of the 30 Talkpal ads name 80+ languages.",
        source: "Praktika US Ad Library page, with the Talkpal page, read 2026-12-08",
      },
      {
        title: "A real person across the table",
        body: "Preply's page shows ~740 live US ads, and all 30 read use Book now. 8 of the 30 name a real Preply tutor or a real person, 4 are titled Progress takes two, and 5 creator videos offer 50% off a first class. All 8 Berlitz ads offer a free Business English or Business Spanish class.",
        source: "Preply US Ad Library page, with the Berlitz US page, read 2026-12-08",
      },
      {
        title: "Learn from the shows you watch",
        body: "11 of the 30 Migaku ads read name Netflix, 6 say stop forgetting a word you've heard 40 times, and 18 offer 10 days free. 19 of the 30 Lingopie ads sell learning from TV shows, and 8 are creator posts that ask viewers to comment for a link.",
        source: "Migaku US Ad Library page, with the Lingopie page, read 2026-12-08",
      },
      {
        title: "Typical apps, named",
        body: "21 of the 30 Rosetta Stone ads say go beyond typical apps with Rosetta Stone Sapphire. 2 of the 5 Mango ads say a long streak doesn't mean you can actually speak the language. All 14 LanguaTalk ads quote a learner who tried Babbel and Duolingo and finds Langua far more useful.",
        source: "Rosetta Stone US Ad Library page, with the Mango Languages and LanguaTalk pages, read 2026-12-08",
      },
      {
        title: "Free first, then a deal",
        body: "19 of the 30 Pimsleur ads read say try it for free, 23 use a Get offer button, and 8 pitch discounts for service members, first responders, students, or eligible users. 6 of the 30 Lingopie ads offer 55% or 58% off, and 7 Migaku ads say free 10-day trial, no credit card.",
        source: "Pimsleur US Ad Library page, with the Lingopie and Migaku pages, read 2026-12-08",
      },
      {
        title: "Duolingo's own ads: no ads, and Pokémon",
        body: "13 of the 30 Duolingo ads read are one video line, Learn a Language Without Ads, titled The World's #1 Learning App. 9 push the Pokémon collab or its limited-time rewards, and 4 say speak. All 30 use Install now and link to Google Play.",
        source:
          "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=141935472517297&search_type=page&media_type=all read 2026-12-08",
      },
    ],
    reviews: [
      {
        title: "Lingopie: learning that feels like TV",
        body: "Trustpilot shows Lingopie at 4.6 out of 5 from 3,946 reviews. Its summary says reviewers find learning through movies and shows engaging, with dual subtitles, audio speed controls, and quizzes. Complaints name annual plans renewed without notice, hard-to-confirm cancellations, and a smaller library than expected.",
        source: "https://www.trustpilot.com/review/lingopie.com",
      },
      {
        title: "Talkpal: relaxed speaking practice",
        body: "Trustpilot shows Talkpal at 4.5 out of 5 from 2,770 reviews. Its summary says reviewers find it a relaxed place to practice any time, with live grammar corrections that build speaking confidence. Some say the AI struggles to recognize spoken input, and a few hit missing audio.",
        source: "https://www.trustpilot.com/review/talkpal.ai",
      },
      {
        title: "Preply: tutors who adapt",
        body: "Trustpilot shows Preply at 4.4 out of 5 from 26,832 reviews. Its summary praises an easy platform, flexible scheduling, tutors who adapt to each learner, and responsive support. Complaints name sudden subscription price increases, unfair charges, and slow replies at times.",
        source: "https://www.trustpilot.com/review/preply.com",
      },
      {
        title: "Pimsleur: audio that gets you speaking",
        body: "Trustpilot shows Pimsleur at 4.4 out of 5 from 263 reviews. Its summary says reviewers find it effective for speaking and pronunciation, with audio lessons that fit walks, drives, and workouts. Some name auto-renewals and charges after they tried to cancel a membership or free trial.",
        source: "https://www.trustpilot.com/review/pimsleur.com",
      },
      {
        title: "Praktika: engaging avatars, fast pace",
        body: "Trustpilot shows Praktika at 4.0 out of 5 from 2,626 reviews. Its summary says reviewers enjoy the AI avatars and well-organized lessons with real-life scenarios. Some find the conversation pace too fast for beginners, and some name microphone and voice recognition failures.",
        source: "https://www.trustpilot.com/review/praktika.ai",
      },
      {
        title: "LanguaTalk: voices that sound real",
        body: "Trustpilot shows LanguaTalk at 4.0 out of 5 from 117 reviews. Its summary praises realistic AI voices, custom vocabularies, and detailed corrections. Complaints name a microphone that misses voice input and some lag.",
        source: "https://www.trustpilot.com/review/languatalk.com",
      },
      {
        title: "Migaku: loved, then unanswered",
        body: "Trustpilot shows Migaku at 3.5 out of 5 from 6 reviews, with no summary. A recent review praises learning Vietnamese from YouTube with flashcards. One says the app stopped working right after a lifetime purchase and refund requests went unanswered, and another says support stopped responding.",
        source: "https://www.trustpilot.com/review/migaku.com",
      },
      {
        title: "Berlitz: friendly teachers, hard sells",
        body: "Trustpilot shows Berlitz at 2.8 out of 5 from 687 reviews, with no summary. Recent reviews praise friendly instructors. One describes a $1,500 private course taught from a textbook and a charge after cancelling more than 24 hours ahead, and another disliked a different teacher each lesson.",
        source: "https://www.trustpilot.com/review/berlitz.com",
      },
      {
        title: "Rosetta Stone: lifetime buyers let down",
        body: "Trustpilot shows Rosetta Stone at 1.9 out of 5 from 6,978 reviews, with no summary. Recent reviews describe a school subscription that renewed without notice and was not refunded, lifetime buyers pushed to the new Sapphire app, and a lifetime account that would not open. One says the speaking practice helped order food in Spanish.",
        source: "https://www.trustpilot.com/review/rosettastone.com",
      },
      {
        title: "Mango Languages: no reviews yet",
        body: "Trustpilot shows no reviews for mangolanguages.com, and its page asks visitors to be the first to review. Nothing was found to paraphrase.",
        source: "https://www.trustpilot.com/review/mangolanguages.com",
      },
    ],
    fails: [
      {
        title: "Renewals nobody saw coming",
        body: "Pimsleur's summary names auto-renewals and charges after cancelling. Lingopie's names annual plans charged without notice, and Preply's sudden price increases. A Rosetta Stone reviewer found a school subscription renewed without any email.",
        source:
          "https://www.trustpilot.com/review/pimsleur.com https://www.trustpilot.com/review/lingopie.com https://www.trustpilot.com/review/rosettastone.com",
      },
      {
        title: "The app can't hear you",
        body: "Praktika's summary names microphone failures and voice recognition trouble. LanguaTalk's names a microphone that misses voice input, and Talkpal's an AI that struggles to recognize spoken input.",
        source:
          "https://www.trustpilot.com/review/praktika.ai https://www.trustpilot.com/review/languatalk.com https://www.trustpilot.com/review/talkpal.ai",
      },
      {
        title: "Lifetime plans that stop",
        body: "Rosetta Stone reviewers describe a lifetime account that would not open and a Classic app left behind for a new subscription. A Migaku reviewer says the app crashed right after a lifetime purchase, and a refund request went unanswered.",
        source: "https://www.trustpilot.com/review/rosettastone.com https://www.trustpilot.com/review/migaku.com",
      },
      {
        title: "Lessons that miss the learner",
        body: "Praktika's summary says the pace can feel too fast for beginners. A Berlitz reviewer describes private lessons read from a textbook. Duolingo's own summary calls the app overly childish, with intrusive minigames and too little practical conversation for adults.",
        source:
          "https://www.trustpilot.com/review/praktika.ai https://www.trustpilot.com/review/berlitz.com https://www.trustpilot.com/review/duolingo.com",
      },
    ],
    offer: [
      {
        title: "Free trials against a free app",
        body: "18 of the 30 Migaku ads offer 10 days free, 19 of the 30 Pimsleur ads say try it for free, and all 8 Berlitz ads offer a free class. Duolingo is free, and Super is 1 week free with no commitment, cancel anytime. No price was on the homepage or the Super page.",
        source: "Migaku, Pimsleur, and Berlitz US Ad Library pages; duolingo.com and duolingo.com/super, read 2026-12-08",
      },
      {
        title: "Discounts and lifetime deals",
        body: "Pimsleur's homepage says save up to 40% off lifetime subscriptions, and 4 of its ads say pay once and learn forever. Lingopie runs 55% and 58% off, and Preply's creator videos 50% off a first class. Duolingo's pages showed no discount; Super Family covers up to 6 accounts.",
        source: "pimsleur.com; Pimsleur, Lingopie, and Preply US Ad Library pages; duolingo.com/super, read 2026-12-08",
      },
      {
        title: "Say when the trial charges",
        body: "Duolingo's Super page says it reminds you on day 5 and charges on day 7, and you can cancel anytime 24 hours before. Its Trustpilot is 1.5 out of 5 from 8,332 reviews, and the summary names unexpected subscription charges, billing problems, and no responsive support.",
        source: "https://www.duolingo.com/super https://www.trustpilot.com/review/duolingo.com",
      },
    ],
  },
  scans: [
    {
      name: "Rosetta Stone",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read, all dynamic: 20 images and 10 videos. 21 of the 30 say go beyond typical apps with Rosetta Stone Sapphire, and 8 videos say its tools may be too immersive.",
    },
    {
      name: "Pimsleur",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 images and 9 videos. 19 of the 30 say try it for free, and 8 pitch discounts for service members, first responders, students, or eligible users.",
    },
    {
      name: "Preply",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Carousel", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 12 videos, 10 catalog carousels, and 8 images. 8 of the 30 name a real tutor or a real person. Creator videos also run on Preply's page.",
    },
    {
      name: "Praktika",
      analyzed: true,
      image: "not stored",
      formats: ["Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read, all videos. 29 name AI tutors, and 11 are in Spanish, Portuguese, German, Polish, or Korean.",
    },
    {
      name: "Talkpal",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 images and 9 videos. 22 of the 30 promise practice without fear or judgment.",
    },
    {
      name: "Migaku",
      analyzed: true,
      image: "stored",
      formats: ["Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 22 videos and 8 images. One image was stored. 18 of the 30 offer 10 days free, and 17 are about Japanese.",
    },
    {
      name: "Lingopie",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 19 images and 11 videos. 19 of the 30 sell learning from TV shows, and 8 are creator posts that ask for a comment.",
    },
    {
      name: "LanguaTalk",
      analyzed: true,
      image: "not stored",
      formats: ["Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "14 ads were read, all videos, 12 of them dynamic. All 14 carry one line: you freeze up when it's time to actually speak.",
    },
    {
      name: "Mango Languages",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Carousel"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "5 ads were read: 4 videos and 1 carousel. 2 of the 5 say a long streak doesn't mean you can actually speak the language.",
    },
    {
      name: "Berlitz",
      analyzed: true,
      image: "not stored",
      formats: ["Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "8 ads were read, all dynamic images, each offering a free Business English or Business Spanish class.",
    },
  ],
  adFrame: {
    label: "Migaku",
    imageUrl: "/ad-pictures/migaku.jpg",
  },
  /** Media properties across the 237 rival ads read, most common first: 121 videos, 105 images, 11 carousels. */
  formats: [
    { rank: 1, name: "Video" },
    { rank: 2, name: "Image" },
    { rank: 3, name: "Carousel" },
  ],
  /** Image and carousel ad words, copied exactly from each US Ad Library page on 2026-12-08. */
  briefs: [
    {
      name: "Talkpal",
      text: "😰 Nervous to speak a new language? ✅ Practice safely with AI – no judgment! 🎉 Fun, personalized lessons for all levels Ready to break the barrier and start speaking today! 👉 Download Talkpal now!",
    },
    {
      name: "Rosetta Stone",
      text: "⭐ Want to level up your language learning? ⭐ Go beyond typical apps with Rosetta Stone Sapphire! Our tried and true immersion method PLUS incredible new tools to personalize what you study.",
    },
    {
      name: "Migaku",
      text: "Stop forgetting the same word you've heard 40 times. Use the one tool that turns the shows you already watch into a language you actually keep, instead of hoping to magically absorb it. 🎁 10 days completely free.",
    },
    {
      name: "Pimsleur",
      text: "Use your commute time wisely & learn a new skill!",
    },
    {
      name: "Preply",
      text: "99% of English learners say their lessons were personalized.* *From a Preply study.",
    },
    {
      name: "Lingopie",
      text: "Stuck in a learning rut? 🤔 Let's break the ice! 😊 Discover how Lingopie makes language learning fun again. Click to start your streak today!",
    },
    {
      name: "Berlitz",
      text: "Your next big deal may depend on how you say it. Try a free Business English class.",
    },
  ],
  /** Video ad words, copied exactly from each US Ad Library page on 2026-12-08. */
  scripts: [
    {
      name: "LanguaTalk",
      text: "You know hundreds of Spanish words. But when it's time to actually speak, you freeze up. Langua fixes this. Practice conversations without pressure, and get instant feedback on your mistakes - from AI that sounds completely human.",
    },
    {
      name: "Mango Languages",
      text: "A long streak doesn’t mean you can actually speak the language. If you’ve been learning for months but still freeze when it’s time to actually talk, Mango helps you practice real conversations with native-speaker audio and lessons built by language experts.",
    },
    {
      name: "Praktika",
      text: "💬 Learn English, German, Japanese, Spanish, Italian, French and Portuguese with AI Tutors. 🎯 Practice conversations, get instant corrections, and build real fluency. 📱 On your schedule, at your pace — anywhere, anytime. ✅ Perfect for beginners & intermediate learners ✅ Gamified lessons + native-style conversations ✅ No boring grammar drills!",
    },
    {
      name: "Pimsleur",
      text: "Pimsleur helps you speak a language not just memorize it!",
    },
  ],
  /**
   * Ten concepts for Duolingo. Each hook is a stored line found by `find` in briefs, scripts,
   * the homepage sentences, or the overview cards. `library` names the rival the line came from.
   */
  concepts: [
    { id: "duo-nervous-to-speak", title: "Nervous to speak", formatId: "regular-ugc", from: "brief", find: "Nervous to speak a new language?", library: "Talkpal" },
    { id: "duo-freeze-up", title: "When it's time to speak", formatId: "street-interviews", from: "script", find: "you freeze up", library: "LanguaTalk" },
    { id: "duo-long-streak", title: "A long streak", formatId: "challenging-beliefs", from: "script", find: "A long streak", library: "Mango Languages" },
    { id: "duo-beyond-typical", title: "Beyond a typical app", formatId: "educational-infographic", from: "brief", find: "Go beyond typical apps", library: "Rosetta Stone" },
    { id: "duo-no-boring-drills", title: "No boring drills", formatId: "tt-reels-format", from: "script", find: "No boring grammar drills!", library: "Praktika" },
    { id: "duo-commute", title: "Your commute, a lesson", formatId: "static-callout-ads", from: "brief", find: "Use your commute time wisely", library: "Pimsleur" },
    { id: "duo-forty-times", title: "The word you keep forgetting", formatId: "before-after", from: "brief", find: "heard 40 times", library: "Migaku" },
    { id: "duo-personalized-study", title: "A number from a study", formatId: "statistics", from: "brief", find: "99% of English learners", library: "Preply" },
    { id: "duo-klingon", title: "From Spanish to Klingon", formatId: "carousel", from: "sentence", find: "High Valyrian, and Klingon", library: null },
    { id: "duo-trial-charge", title: "Say when the trial charges", formatId: "easy-3-step", from: "card", find: "unexpected subscription charges", library: null, dont: "Do not hide when the free week turns into a charge. Duolingo's own reviews name unexpected subscription charges." },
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
      name: "Rosetta Stone",
      reason: "Immersive language lessons, now Rosetta Stone Sapphire, with TruAccent, Chat Missions, and flashcards.",
      domain: "rosettastone.com",
      icon: "https://www.rosettastone.com/rsassets/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=85439812053&search_type=page&media_type=all",
      adCount: 120,
      approximate: true,
      details: {
        buyer: "Learners who have outgrown typical apps and want immersion.",
        page: "Rosetta Stone's own page.",
        how: "Sapphire teaches by immersion, with TruAccent speech feedback, Chat Missions, and flashcards.",
        link: "rosettastone.com, to Rosetta Stone Sapphire",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Pimsleur",
      reason: "Audio-based lessons to get conversational in 30 minutes a day, on the go.",
      domain: "pimsleur.com",
      icon: "https://www.pimsleur.com/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=118136133748&search_type=page&media_type=all",
      adCount: 190,
      approximate: true,
      details: {
        buyer: "Busy adults who learn on a commute or a walk, with discounts for service members, first responders, and students.",
        page: "Pimsleur's own page.",
        how: "30-minute audio lessons that get you speaking out loud, on the go.",
        link: "pimsleur.com, to a free trial",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Preply",
      reason: "Online language lessons with a tutor who tailors each lesson, from 100,000+ tutors.",
      domain: "preply.com",
      icon: "https://static.preply.com/ds/icons/rebrand-23-v0/icon-180.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=716282765153594&search_type=page&media_type=all",
      adCount: 740,
      approximate: true,
      details: {
        buyer: "Adults who want a real tutor, many of them learning English.",
        page: "Preply's page, which also runs creator videos.",
        how: "Pick from 100,000+ tutors and book one-to-one online lessons shaped to you.",
        link: "preply.com, to book a lesson",
        creators: [{ name: "Sample creator", detail: "Creator video on Preply's page, one of 5 with 50% off a first class" }],
      } satisfies RivalDetails,
    },
    {
      name: "Praktika",
      reason: "An app to learn and speak new languages with AI tutors.",
      domain: "praktika.ai",
      icon: "https://praktika.ai/apple-touch-icon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=104781132385804&search_type=page&media_type=all",
      adCount: 3000,
      approximate: true,
      details: {
        buyer: "Beginner and intermediate learners who want to speak. 11 of its 30 ads are in Spanish, Portuguese, German, Polish, or Korean.",
        page: "Praktika's own page.",
        how: "Talk with AI tutor avatars in gamified lessons that correct you as you speak.",
        link: "The Praktika app",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Talkpal",
      reason: "An AI language coach to practice speaking, listening, writing, and pronunciation in 130+ languages.",
      domain: "talkpal.ai",
      icon: "https://talkpal.ai/wp-content/uploads/2024/03/cropped-Talkpal-Logo-Favicon-Blue-No-Background-192x192.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=101193406404851&search_type=page&media_type=all",
      adCount: 37,
      approximate: true,
      details: {
        buyer: "Learners who are nervous to speak a new language.",
        page: "Talkpal's own page.",
        how: "An AI coach for speaking practice in 80+ languages, correcting grammar as you talk.",
        link: "The Talkpal app",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Migaku",
      reason: "A Chrome extension and app that turn shows and websites into language lessons and flashcards.",
      domain: "migaku.com",
      icon: "https://migaku.com/apple-touch-icon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=217473671454626&search_type=page&media_type=all",
      adCount: 600,
      approximate: true,
      details: {
        buyer: "Learners who watch shows on Netflix and YouTube, most of them learning Japanese.",
        page: "Migaku's own page.",
        how: "A browser extension and app turn shows and websites into lessons and flashcards.",
        link: "migaku.com, to 10 days free with no card",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Lingopie",
      reason: "Learn a language by watching TV shows and movies, with clickable subtitles.",
      domain: "lingopie.com",
      icon: "https://lingopie.com/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=291801284792585&search_type=page&media_type=all",
      adCount: 61,
      approximate: true,
      details: {
        buyer: "Learners who would rather watch TV than study.",
        page: "Lingopie's page, with 8 creator posts that ask viewers to comment for a link.",
        how: "Watch shows and movies with clickable dual subtitles, speed controls, and quizzes.",
        link: "lingopie.com, at 55% or 58% off",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "LanguaTalk",
      reason: "Langua, an AI for speaking practice with human-like voices, plus expert online tutors.",
      domain: "languatalk.com",
      icon: "https://languatalk.com/assets/logo/favicon-24a73c384f8f2a60860e34a57bdd00efa064451397b9b25f9849a58a545f56a9.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=110096541167731&search_type=page&media_type=all",
      adCount: 14,
      approximate: true,
      details: {
        buyer: "Learners who know the words but freeze up when it's time to speak, Babbel and Duolingo users included.",
        page: "LanguaTalk's own page.",
        how: "Langua, an AI with human-sounding voices, for conversation practice with instant corrections, plus expert tutors.",
        link: "languatalk.com, to Langua",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Mango Languages",
      reason: "Courses in 70+ languages written by linguists and voiced by native speakers, with live lessons.",
      domain: "mangolanguages.com",
      icon: "https://www.mangolanguages.com/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=36058568335&search_type=page&media_type=all",
      adCount: 5,
      approximate: true,
      details: {
        buyer: "Learners with a long streak who still can't hold a conversation.",
        page: "Mango Languages' own page.",
        how: "Courses in 70+ languages written by linguists and voiced by native speakers, with live lessons.",
        link: "mangolanguages.com",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Berlitz",
      reason: "Online language classes for individuals, corporations, and government, with the Berlitz Method.",
      domain: "berlitz.com",
      icon: "https://www.berlitz.com/icons/icon-72x72.png?v=a494f796489cbe6fdab2e5c1e0ba3743",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=83628376650&search_type=page&media_type=all",
      adCount: 8,
      approximate: true,
      details: {
        buyer: "Professionals who need Business English or Business Spanish.",
        page: "Berlitz US, Berlitz's own US page.",
        how: "Online classes with a live teacher, taught by the Berlitz Method, for people, companies, and government.",
        link: "berlitz.com, to a free business class",
        creators: [],
      } satisfies RivalDetails,
    },
  ],
} satisfies BrandFixture;
