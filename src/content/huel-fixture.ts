import type { BrandFixture, RivalDetails } from "@/lib/brands";

/**
 * Huel, one of the demo's brands.
 * Only the supplied public facts belong here. Everything below was read on 2026-12-08.
 * Brand lines are from the public homepage at https://huel.com, which serves the US store (its header
 * reads US). https://us.huel.com did not serve a page.
 * Counts with approximate: true are the ~results on that brand's own public US Meta Ad Library page
 * (active ads, all ad types), not a keyword search. Each page id is in that brand's libraryUrl.
 * Huel's own page (view_all_page_id=2281559212068421) showed ~490 results. Its second page, 282592881929497,
 * showed none.
 * The ad words and formats are from the first page of each library page, up to 30 ads per brand.
 * The split of Image, Video, and Carousel in each note describes that sample, not every live ad.
 * Dynamic (DCO), catalog (DPA), and mixed-media ads are named as such and not counted as a format.
 * The ad frame is one Factor image ad, kept in public/ad-pictures.
 * Trustpilot scores and review counts were read at https://www.trustpilot.com/review/<domain>.
 * Review summaries paraphrase Trustpilot's own AI summary of recent reviews. Orgain, Premier Protein,
 * and Liquid I.V. had no summary, so their recent reviews were read instead. OWYN (liveowyn.com) and
 * Kate Farms had no Trustpilot reviews, and owyn.com had no page. Ensure's page (ensure.com) holds
 * reviews of esure, a UK car insurer, not Ensure's shakes. Other review sites were not read.
 * The eleven names first asked for were checked the same way. Soylent's page (569943206370780) had no
 * live US ads, and no US Ad Library page was found for Ample. Vital Proteins had one live ad, a catalog
 * ad, and Bloom Nutrition one, a carousel for energy drinks at Meta Cafe. Kate Farms, Ensure, and Daily
 * Harvest took their places. OWYN's site is liveowyn.com; owyn.com did not serve a page.
 * Long ad words in briefs and scripts are copied from the start of the ad, cut at the end of a sentence.
 */

export const HUEL_FIXTURE = {
  name: "Huel",
  site: "https://huel.com",
  hosts: ["huel.com", "www.huel.com"],
  /** Hosts that were pasted and did not serve a page. Huel's did. */
  unservedHosts: [] as string[],
  pageNote: "These lines are from the public homepage at https://huel.com, read on 2026-12-08.",
  customer: "for people who want to lose weight, get more protein, eat healthy, or eat on the go",
  productIcon: "https://cdn.huel.io/favicons/favicon-32x32.png",
  sentences: [
    "Huel — Food to fuel your goals. Complete nutrition that supports your body, your goals, and your life.",
    "The page lists 100% complete nutrition, meals ready in 15 seconds, meals from $2.35, no unnecessary ingredients and no GMO, a taste guarantee, and no prep, cooking, or mess.",
    "It says each meal has 27 essential vitamins and minerals and up to 40g of protein, from oats, pea protein, flaxseed, coconut, and MCTs, backed by 100+ peer-reviewed studies.",
    "Bestsellers are Black Edition powder from $47.50 ($2.79 a meal, 40g protein), Black Edition Ready-to-drink from $58, Hot & Savory Meal Packs from $29.15, and Daily Greens from $47.50.",
    "The page offers free shipping over $65, subscribe and save 25%, give 25% get 25%, HSA/FSA eligibility, a free t-shirt worth $25 for new subscribers, and a 30-day taste guarantee.",
    "Josh Peck, Alex Rodriguez, and Idris Elba are quoted on the page, Black Edition Ready-to-drink is now at Walmart nationwide, and all Huel products are 100% vegan.",
  ],
  /**
   * Brand page lines read from https://huel.com on 2026-12-08, plus Huel's own US Ad Library page,
   * written in the brand's own voice, as its marketer would put them in a brief.
   */
  brand: {
    audience:
      "We sell to people who want to lose weight, get more protein, eat healthy, or eat on the go. Our own ads also speak to busy parents and to people on GLP-1s: when your appetite disappears, nutrition still matters.",
    platform:
      "We sell at huel.com and in stores: Black Edition Ready-to-drink is now at Walmart, nationwide. Our 30 US Meta ads read are 19 videos and 11 dynamic ads, with lines like “This Is A Meal. Not A Protein Shake.”, “Some food is social. Some food is functional.”, and “Eat once. Cover everything.”",
    promise:
      "Food to fuel your goals: complete nutrition that supports your body, your goals, and your life. Meals ready in 15 seconds. No prep. No cooking. No mess.",
    proof:
      "27 essential vitamins and minerals, up to 40g of protein per meal, and real ingredients: oats, pea protein, flaxseed, coconut, and MCTs, backed by 100+ peer-reviewed studies. In an independent perception study of 100 healthy adults, most who added Huel for 6 weeks said they felt healthier and snacked less. Our Trustpilot is 4.2 from 30,490 reviews.",
    offer:
      "Meals from $2.35. Black Edition is from $47.50, or $2.79 a meal. Subscribe and save 25%, free shipping over $65, give 25% get 25%, a free t-shirt worth $25 for new subscribers, and 15% off a first order of $50 or more for signing up by email. HSA/FSA eligible, with a 30-day taste guarantee.",
    cta: "Our buttons are Shop All, Shop now, View product, and Find your nearest store. Every one of our 30 ads read ends on Shop now.",
    always:
      "Say it's a meal, not a protein shake, and that Huel was never meant to replace real food: it's for the meals away from the kitchen. Name the protein and the price per meal. Supplements exist to fill nutritional gaps; the goal is food that doesn't create them in the first place.",
    never:
      "Never promise a delivery date or an unchanged recipe: our Trustpilot summary names shipping delays and recipe updates that let people down.",
    success:
      "A finished ad shows a real Huel meal made in seconds, names the protein and the price per meal, and ends on Shop now.",
  },
  /**
   * The brand in one line for the Brand page's heading, read after "Huel is". {tone:words}
   * marks the words to highlight: lead for what it is, who for who it is for, offer for the price.
   */
  brandHeadline: "{lead:a complete meal in 15 seconds} for {who:people with goals}, {offer:from $2.35 a meal}.",
  liveAdsNote:
    "All ten brands have live US ads. Soylent and Ample had none, and Vital Proteins and Bloom Nutrition had one each, so Kate Farms, Ensure, and Daily Harvest took their places.",
  reviews:
    "Trustpilot was read for all ten brands and for Huel. OWYN and Kate Farms had no reviews there, and Ensure's page holds reviews of an insurer. Other review sites were not read.",
  overview: {
    lede: "Rivals sell grams of protein, 50% off, and help on GLP-1s. Reviews praise taste and ease and fault shipping and subscriptions.",
    whatWorks:
      "Factor puts 50% off and up to 50g of protein in almost every ad. Premier Protein, Ensure, OWYN, and Orgain lead with grams of protein, new flavors, and stores. AG1 sells AG1 Pro as back after selling out, with gifts on a first subscription. Kate Farms, Daily Harvest, Factor, and Ka'Chava speak to people on GLP-1s, and creators carry Liquid I.V., Ensure, and Kate Farms. On Trustpilot, AG1 scores 4.4, Ka'Chava 4.1, and Factor 3.5 from 100,456 reviews.",
    forProduct:
      "Huel's own ads already say it's a meal, not a protein shake, for the meals away from the kitchen. Answer Factor's 50% off with the price per meal: from $2.35, Black Edition at $2.79, subscribe and save 25%. Answer the protein race with 40g plus 27 vitamins and minerals in one meal. Huel's Trustpilot is 4.2 from 30,490 reviews, with shipping delays and recipe updates named, so lead with the 30-day taste guarantee and never promise a delivery date.",
    /**
     * forProduct in one line for a page heading. {tone:words} marks the words to highlight:
     * offer for an offer to answer, fix for a complaint to fix, lead for what to lead with.
     */
    headline: "Huel, {offer:answer 50% off} with $2.35 a meal. {lead:Sell the meal}, not the shake.",
    ads: [
      {
        title: "Speaking to people on GLP-1s",
        body: "5 of the 30 Kate Farms ads read speak to people on a GLP-1, and 3 of them say Kate Farms was made for life on a GLP-1. 2 of the 13 Daily Harvest ads sell GLP-1 Support smoothies, perfectly portioned for smaller appetites. Factor and Ka'Chava run one GLP-1 ad each.",
        source: "Kate Farms US Ad Library page, with the Daily Harvest, Factor, and Ka'Chava pages, read 2026-12-08",
      },
      {
        title: "50% off and 50g of protein",
        body: "29 of the 30 Factor ads read offer 50% off, and 17 add free breakfast, which the homepage says runs for a year. 15 of the 30 promise up to 50g of protein a meal, and 12 say it's ready in 2 minutes. All 30 end on Get offer.",
        source: "Factor US Ad Library page, read 2026-12-08",
      },
      {
        title: "Grams of protein as the headline",
        body: "Premier Protein's ads lead with a number: 42g in Premier Protein Ultimate in 6 of 30, and 30g with no added sugar in 10. 9 of the 28 Ensure ads read are creator videos for Max Protein at Costco, with 30g of protein and HMB. OWYN's new Fruity Cereal shake has 32g of plant protein.",
        source: "Premier Protein US Ad Library page, with the Ensure and OWYN pages, read 2026-12-08",
      },
      {
        title: "Back after selling out, with gifts",
        body: "14 of the 30 AG1 ads read are one video: AG1 Pro sold out after launch, and it's back, for now. 7 add free gifts to a first subscription, such as a canvas tote, a YETI shaker, or travel packs. 3 name Lewis Hamilton, who relies on AG1 Energy+.",
        source: "AG1 US Ad Library page, read 2026-12-08",
      },
      {
        title: "Gut add-ons and unflavored powder",
        body: "14 of the 30 Ka'Chava ads read sell gut support, mostly a Digestive Boost add-on with prebiotics, probiotics, and postbiotics. 6 introduce Unflavored & Unsweetened Ka'Chava. 7 of the 30 Orgain ads sell a new Unflavored Whey, made to blend in, not stand out.",
        source: "Ka'Chava US Ad Library page, and Orgain's, read 2026-12-08",
      },
      {
        title: "Creators and dietitians do the talking",
        body: "12 of the 30 Liquid I.V. ads read are paid partner videos, 4 of them from dietitians with a label checklist. 8 of 30 Orgain ads and 8 of 30 Kate Farms ads are creator videos, some from busy parents. Of OWYN's 30, 10 ask for a comment, a guess, or a giveaway entry.",
        source: "Liquid I.V. US Ad Library page, with the Orgain, Kate Farms, and OWYN pages, read 2026-12-08",
      },
      {
        title: "Huel's own ads: a meal, not a shake",
        body: "Of the 30 Huel ads read, 19 are videos and 11 dynamic ads, all ending on Shop now. 10 are titled For Your Inconvenient Meals and 9 This Is A Meal. Not A Protein Shake. 9 report what people said after adding Huel to their routine, and 3 speak to people on GLP-1s.",
        source:
          "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=2281559212068421&search_type=page&media_type=all read 2026-12-08",
      },
    ],
    reviews: [
      {
        title: "AG1: quality, with slow deliveries",
        body: "Trustpilot shows AG1 at 4.4 out of 5 from 3,277 reviews. Its summary praises the quality, daily convenience, and a boost in energy. Complaints name deliveries that take longer than expected, unwanted subscription shipments, and unclear stock on the website.",
        source: "https://www.trustpilot.com/review/drinkag1.com",
      },
      {
        title: "Ka'Chava: taste, and surprise renewals",
        body: "Trustpilot shows Ka'Chava at 4.1 out of 5 from 400 reviews. Its summary praises the taste, the nutrition, and a quick breakfast that fits busy routines. Complaints name slow shipping, subscription renewals without clear notice, and automatic orders that are hard to manage.",
        source: "https://www.trustpilot.com/review/kachava.com",
      },
      {
        title: "Daily Harvest: easy, unless it arrives thawed",
        body: "Trustpilot shows Daily Harvest at 4.0 out of 5 from 1,447 reviews. Its summary praises the variety of smoothies and meals and the organic ingredients. Complaints name late shipments, food arriving thawed or damaged, and support that is hard to reach.",
        source: "https://www.trustpilot.com/review/daily-harvest.com",
      },
      {
        title: "Premier Protein: convenient, a bit sickly",
        body: "Trustpilot shows Premier Protein at 3.9 out of 5 from 3 reviews, with no summary. One calls the shakes an excellent keto tool, one likes the bars' protein for the calories, and one found a shake from Walmart convenient but a little sickly.",
        source: "https://www.trustpilot.com/review/www.premierprotein.com",
      },
      {
        title: "Factor: variety, at a price",
        body: "Trustpilot shows Factor at 3.5 out of 5 from 100,456 reviews. Its summary praises the variety, the convenience, and filling portions. Complaints name high prices, charges for extra items, late or damaged deliveries, dishes that taste bland or too spicy, and a confusing website.",
        source: "https://www.trustpilot.com/review/factor75.com",
      },
      {
        title: "Orgain: chalky, and a short fill",
        body: "Trustpilot shows Orgain at 3.3 out of 5 from 4 reviews, with no summary. A recent review of a powder bought at Costco calls it chalky whatever it's mixed with. Another found the container only three-quarters full.",
        source: "https://www.trustpilot.com/review/www.orgain.com",
      },
      {
        title: "Liquid I.V.: flavors, and the taste",
        body: "Trustpilot shows Liquid I.V. at 2.8 out of 5 from 23 reviews, with no summary, and 65% are 1-star. Recent reviews praise the flavors. Others say it doesn't mix well, that one flavor tastes like salty bath water, and that support never answered about a discount code.",
        source: "https://www.trustpilot.com/review/liquid-iv.com",
      },
      {
        title: "Ensure: the page reviews an insurer",
        body: "Trustpilot's ensure.com page shows 1.7 out of 5 from 20 reviews, with no summary. The recent reviews read are about esure, a UK car insurer, not Ensure's shakes, so no Ensure product reviews were found there.",
        source: "https://www.trustpilot.com/review/ensure.com",
      },
      {
        title: "OWYN and Kate Farms: no reviews",
        body: "Trustpilot has no reviews for liveowyn.com or katefarms.com, and no page for owyn.com. Their reviews were not read anywhere else.",
        source: "https://www.trustpilot.com/review/liveowyn.com https://www.trustpilot.com/review/katefarms.com",
      },
      {
        title: "Huel: keeps people full, with delays",
        body: "Trustpilot shows Huel at 4.2 out of 5 from 30,490 reviews. Its summary praises the flavors, meals that keep people full through busy workdays, flexible subscriptions, and fast delivery. Complaints name delayed orders, some flavors, and recipe updates that disappointed.",
        source: "https://www.trustpilot.com/review/huel.com",
      },
    ],
    fails: [
      {
        title: "Late, thawed, or damaged deliveries",
        body: "Ka'Chava's and AG1's summaries name slow deliveries. Daily Harvest's names food arriving thawed or damaged, and Factor's names late deliveries and damaged packaging. Huel's own summary names shipping delays too.",
        source:
          "https://www.trustpilot.com/review/kachava.com https://www.trustpilot.com/review/drinkag1.com https://www.trustpilot.com/review/daily-harvest.com https://www.trustpilot.com/review/factor75.com",
      },
      {
        title: "Subscriptions that ship or renew unasked",
        body: "Ka'Chava's summary names renewals without clear advance notice and automatic orders that are hard to manage online. AG1's names unwanted subscription shipments and stock that is hard to see on the website.",
        source: "https://www.trustpilot.com/review/kachava.com https://www.trustpilot.com/review/drinkag1.com",
      },
      {
        title: "Taste and texture",
        body: "An Orgain reviewer calls its powder chalky, a Liquid I.V. reviewer compares a flavor to salty bath water, and a Premier Protein reviewer found a shake a little sickly. Huel's own summary says some flavors and recipe updates let people down.",
        source:
          "https://www.trustpilot.com/review/www.orgain.com https://www.trustpilot.com/review/liquid-iv.com https://www.trustpilot.com/review/www.premierprotein.com https://www.trustpilot.com/review/huel.com",
      },
      {
        title: "Paying more for less",
        body: "Factor's summary names high prices and expensive charges for extra items. An Orgain reviewer found the container only three-quarters full and called it shrinkflation, and a Liquid I.V. reviewer never got an answer about a discount code that didn't work.",
        source:
          "https://www.trustpilot.com/review/factor75.com https://www.trustpilot.com/review/www.orgain.com https://www.trustpilot.com/review/liquid-iv.com",
      },
    ],
    offer: [
      {
        title: "50% off against $2.35 a meal",
        body: "Factor offers 50% off in 29 of its 30 ads read. Huel's homepage shows meals from $2.35, Black Edition at $2.79 a meal, subscribe and save 25%, and free shipping over $65, and its own ads say under $3 per meal. The only percentage off a first order on the homepage is 15% for an email sign-up.",
        source: "Factor US Ad Library page; huel.com and Huel's US Ad Library page, read 2026-12-08",
      },
      {
        title: "Gifts with a first subscription",
        body: "AG1 adds a tote, a YETI shaker, or travel packs to a first subscription in 7 of 30 ads. Liquid I.V. gives a free mug or bundle with holiday packs in 4, and Ka'Chava 40% off a first Digestive Boost in 2. Huel's homepage gives new subscribers a free t-shirt worth $25.",
        source: "AG1, Liquid I.V., and Ka'Chava US Ad Library pages; huel.com, read 2026-12-08",
      },
      {
        title: "HSA/FSA money and Walmart shelves",
        body: "6 of the 13 Daily Harvest ads read are about HSA/FSA savings, and Ka'Chava's homepage says it is HSA/FSA eligible through Truemed. 17 of the 28 Ensure ads offer Walmart Cash. Huel's homepage says it is HSA/FSA eligible and that Black Edition Ready-to-drink is now at Walmart.",
        source: "Daily Harvest and Ensure US Ad Library pages; kachava.com and huel.com, read 2026-12-08",
      },
    ],
  },
  scans: [
    {
      name: "Ka'Chava",
      analyzed: true,
      image: "not stored",
      formats: ["Image", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 23 dynamic, 4 images, 2 videos, and 1 mixed. 14 of the 30 sell gut support, mostly the Digestive Boost add-on.",
    },
    {
      name: "AG1",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 videos, 7 dynamic, 1 image, and 1 catalog ad. 14 of the 30 say AG1 Pro sold out after launch and is back.",
    },
    {
      name: "Factor",
      analyzed: true,
      image: "stored",
      formats: ["Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 14 dynamic, 11 videos, and 5 images. One image was stored. 29 of the 30 offer 50% off, and all 30 end on Get offer.",
    },
    {
      name: "Premier Protein",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel", "Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 22 dynamic, 7 carousels, and 1 video. 11 of the 30 sell Sparkling Protein Soda with 15g of protein.",
    },
    {
      name: "Orgain",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 12 videos, 11 dynamic, 4 images, and 3 catalog ads. 8 are creator videos marked as paid partnerships.",
    },
    {
      name: "OWYN",
      analyzed: true,
      image: "not stored",
      formats: ["Carousel", "Video", "Image"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 17 carousels, 11 videos, and 2 images, mostly new flavors, quizzes, and giveaways. 23 end on See details.",
    },
    {
      name: "Kate Farms",
      analyzed: true,
      image: "not stored",
      formats: ["Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 14 videos, 13 dynamic, and 3 catalog ads. 9 sell Kids Nutrition to parents of picky eaters, and 5 speak to people on a GLP-1.",
    },
    {
      name: "Ensure",
      analyzed: true,
      image: "not stored",
      formats: ["Video", "Carousel"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "28 ads were read: 17 dynamic, 10 videos, and 1 carousel. All 17 dynamic ads offer Walmart Cash on Max Protein, and 9 videos are creator posts from Costco.",
    },
    {
      name: "Daily Harvest",
      analyzed: true,
      image: "not stored",
      formats: ["Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "13 ads were read, all the page showed: 7 videos and 6 dynamic. 6 are about HSA/FSA savings, and 2 sell GLP-1 Support smoothies.",
    },
    {
      name: "Liquid I.V.",
      analyzed: true,
      image: "not stored",
      formats: ["Video"],
      words: "stored",
      callToAction: "not read",
      link: "not read",
      creator: "not read",
      pageName: "company page",
      note: "30 ads were read: 21 videos and 9 dynamic. 12 of the videos are from paid partners, 4 of them dietitians.",
    },
  ],
  adFrame: {
    label: "Factor",
    imageUrl: "/ad-pictures/factor.jpg",
  },
  /**
   * Media properties across the 281 rival ads read, most common first: 110 videos, 25 carousels, 16 images.
   * The other 130 were 122 dynamic, 7 catalog, and 1 mixed-media ad, which this order does not count.
   */
  formats: [
    { rank: 1, name: "Video" },
    { rank: 2, name: "Carousel" },
    { rank: 3, name: "Image" },
  ],
  /** Image, carousel, and dynamic ad words, copied exactly from each US Ad Library page on 2026-12-08. */
  briefs: [
    {
      name: "Factor",
      text: "No more stressing about protein. Factor’s High-Protein meals pack up to 50g and make it effortless.",
    },
    {
      name: "Ka'Chava",
      text: "You deserve more than protein. Ka'Chava is packed with protein + fiber + omegas + vitamins + minerals + so much more for complete nutrition 💪 Just 2 scoops + water. Mix, sip & go! Designed to help support: ✔️Your brain ✔️Your muscles ✔️Your heart ✔️Your gut ✔️Your skin ✔️Your hair ✔️Your whole health",
    },
    {
      name: "Orgain",
      text: "Made to blend in, not stand out. Orgain's new Unflavored Whey packs 25g of complete protein into every serving and mixes seamlessly into your favorite recipes.",
    },
    {
      name: "OWYN",
      text: "Naughty or nice? We’re putting your protein and fiber knowledge to the test! 🙌 Swipe to see which nutrition myths made the naughty list this year. Let us know your score. ⬇️",
    },
    {
      name: "Premier Protein",
      text: "Crack, fizz, ahhhh! That feeling when your favorite fizz has 15g of refreshing protein 🫧",
    },
    {
      name: "Ensure",
      text: "Get $14.98 in Walmart Cash when you buy two 4 packs of Ensure® Max Protein 42g.",
    },
  ],
  /** Video ad words, copied exactly from each US Ad Library page on 2026-12-08. */
  scripts: [
    {
      name: "AG1",
      text: "How many supplements are in your cabinet right now? AG1 Next Gen puts your daily nutrition foundation into one scoop, so you can stop juggling bottles. Energy, gut, and immune health support in a single daily habit, backed by four clinical trials.",
    },
    {
      name: "Kate Farms",
      text: "Not just protein - nutrition that works with your body and your life, every single day.",
    },
    {
      name: "Liquid I.V.",
      text: "Always make sure to read product labels to see if a hydration drink really contains what they claim! @liquidiv Hydration Multiplier® Sugar-Free has zero artificial sweeteners, zero sugar, and clinically tested ingredients. Upgrade your hydration. #LiquidIVPartner",
    },
    {
      name: "Daily Harvest",
      text: "Our GLP-1 Support smoothies are perfectly portioned for smaller appetites, so you can still hit your daily nutrition goals.",
    },
  ],
  /**
   * Ten concepts for Huel. Each hook is a stored line found by `find` in briefs, scripts,
   * the homepage sentences, or the overview cards. `library` names the rival the line came from.
   */
  concepts: [
    { id: "huel-no-more-stressing", title: "40g without the stress", formatId: "static-callout-ads", from: "brief", find: "No more stressing about protein", library: "Factor" },
    { id: "huel-more-than-protein", title: "More than protein", formatId: "educational-infographic", from: "brief", find: "You deserve more than protein", library: "Ka'Chava" },
    { id: "huel-made-to-blend-in", title: "Made to blend in", formatId: "headline-ads", from: "brief", find: "Made to blend in, not stand out", library: "Orgain" },
    { id: "huel-nutrition-myths", title: "Meal myths, swiped", formatId: "carousel", from: "brief", find: "nutrition myths", library: "OWYN" },
    { id: "huel-supplement-cabinet", title: "The supplement cabinet", formatId: "before-after", from: "script", find: "How many supplements are in your cabinet", library: "AG1" },
    { id: "huel-not-just-protein", title: "Not just protein", formatId: "tt-reels-format", from: "script", find: "Not just protein", library: "Kate Farms" },
    { id: "huel-read-the-label", title: "Read the label", formatId: "authority-angle", from: "script", find: "read product labels", library: "Liquid I.V." },
    { id: "huel-smaller-appetites", title: "Portioned for smaller appetites", formatId: "regular-ugc", from: "script", find: "perfectly portioned for smaller appetites", library: "Daily Harvest" },
    { id: "huel-two-thirty-five", title: "A complete meal from $2.35", formatId: "grid-statics", from: "sentence", find: "meals from $2.35", library: null },
    { id: "huel-taste-guarantee", title: "Love it or your money back", formatId: "objection-handling", from: "card", find: "Huel's own summary names shipping delays", library: null, dont: "Do not promise a delivery date. Huel's own reviews name shipping delays." },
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
      name: "Ka'Chava",
      reason: "An all-in-one daily shake with protein, fiber, greens, superfoods, vitamins, minerals, omega 3s, and probiotics.",
      domain: "kachava.com",
      icon: "https://www.kachava.com/icons/favicon-32x32.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=471271729627109&search_type=page&media_type=all",
      adCount: 71,
      approximate: true,
      details: {
        buyer: "Busy people who want one complete shake for breakfast, and people minding their gut.",
        page: "Ka'Chava's own page.",
        how: "Two scoops and water make a shake with protein, fiber, greens, vitamins, and probiotics, with a Digestive Boost add-on.",
        link: "kachava.com, with 40% off a first Digestive Boost",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "AG1",
      reason: "A daily core supplement blend to support energy, immunity, and digestion in one daily scoop.",
      domain: "drinkag1.com",
      icon: "https://drinkag1.com/icon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=183869772601&search_type=page&media_type=all",
      adCount: 1400,
      approximate: true,
      details: {
        buyer: "People juggling supplements who want one daily habit.",
        page: "AG1's own page. 3 ads name Lewis Hamilton, who relies on AG1 Energy+.",
        how: "One daily scoop of AG1 Next Gen covers energy, gut, and immune support, backed by four clinical trials.",
        link: "drinkag1.com, to a first subscription with free gifts",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Factor",
      reason: "Chef-made, dietitian-designed meals delivered fresh and ready in 2 minutes, with 100+ weekly options.",
      domain: "factor75.com",
      icon: "https://www.factor75.com/assets/factor/favicon/favicon.ico",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=235804823214117&search_type=page&media_type=all",
      adCount: 380,
      approximate: true,
      details: {
        buyer: "People who want high-protein meals without cooking, some of them on a GLP-1.",
        page: "Factor's own page.",
        how: "Chef-made meals delivered fresh and ready in 2 minutes, from 100+ weekly options with up to 50g of protein.",
        link: "factor75.com, to 50% off with free breakfast",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Premier Protein",
      reason: "Protein shakes and powders, now with a Sparkling Protein Soda with 15 grams of protein.",
      domain: "premierprotein.com",
      icon: "https://www.premierprotein.com/favicon-32x32.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=78022578902&search_type=page&media_type=all",
      adCount: 77,
      approximate: true,
      details: {
        buyer: "Shoppers who count grams of protein: 42g in Ultimate, 30g with no added sugar.",
        page: "Premier Protein's own page.",
        how: "Ready-to-drink shakes, powders, and a Sparkling Protein Soda with 15g of protein, sold in stores.",
        link: "premierprotein.com",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Orgain",
      reason: "Organic protein powders, shakes, and bars, including an organic nutrition shake sold as a meal replacement.",
      domain: "orgain.com",
      icon: "https://orgain.com/cdn/shop/files/2024-logo-hex268703_O_only_1024x1024_4bcd8473-9b17-4adc-b704-452698b068b1.png?v=1731613857&width=32",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=209440690461&search_type=page&media_type=all",
      adCount: 76,
      approximate: true,
      details: {
        buyer: "Busy parents and home cooks who add protein to what they already make.",
        page: "Orgain's page, with 8 creator videos marked as paid partnerships.",
        how: "Organic protein powders, shakes, and bars. The new Unflavored Whey blends into recipes with 25g a serving.",
        link: "orgain.com",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "OWYN",
      reason: "Vegan, plant-based protein shakes and powders, tested for the top 9 allergens.",
      domain: "liveowyn.com",
      icon: "https://liveowyn.com/cdn/shop/files/favicon_32x32.png?v=1613550636",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=593488424182088&search_type=page&media_type=all",
      adCount: 33,
      approximate: true,
      details: {
        buyer: "Plant-based and allergy-minded shoppers.",
        page: "OWYN's own page.",
        how: "Vegan protein shakes and powders tested for the top 9 allergens, now in Fruity Cereal with 32g of plant protein.",
        link: "liveowyn.com, from a See details button",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Kate Farms",
      reason: "Plant-based, USDA organic nutrition shakes for everyday adults, kids, and medical needs.",
      domain: "katefarms.com",
      icon: "https://cdn.shopify.com/s/files/1/0205/6802/files/BR-Favicon-New.png?v=1691068189",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=168668013256413&search_type=page&media_type=all",
      adCount: 30,
      approximate: true,
      details: {
        buyer: "Parents of picky eaters, and adults on a GLP-1.",
        page: "Kate Farms' page, with creator videos from busy parents.",
        how: "Plant-based, USDA organic nutrition shakes for adults, kids, and medical needs.",
        link: "katefarms.com, to Kids Nutrition",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Ensure",
      reason: "Abbott's nutrition shakes for adults, sold for strength and energy.",
      domain: "ensure.com",
      icon: "https://www.ensure.com/etc.clientlibs/abbott-platform/clientlibs/favicons/clientlib-favicon-ensurecom/resources/icon-192x192.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=273416969520137&search_type=page&media_type=all",
      adCount: 28,
      approximate: true,
      details: {
        buyer: "Adults who want strength and energy, shopping at Walmart and Costco.",
        page: "Ensure's page, with 9 creator videos filmed at Costco.",
        how: "Abbott's Max Protein shakes, with 30g or 42g of protein and HMB.",
        link: "Walmart, for $14.98 in Walmart Cash",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Daily Harvest",
      reason: "Frozen organic smoothies, oat bowls, and harvest bowls, with a GLP-1 Support range.",
      domain: "daily-harvest.com",
      icon: "https://daily-harvest.com/cdn/shop/files/DH_Logo_Icon_Square_fa353b3c-5497-490e-953a-a1e06f1d24fe.svg?crop=center&height=48&v=1706035470&width=48",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=716746171680003&search_type=page&media_type=all",
      adCount: 13,
      approximate: true,
      details: {
        buyer: "Health-minded shoppers with HSA/FSA money, and people on a GLP-1.",
        page: "Daily Harvest's own page.",
        how: "Frozen organic smoothies and bowls delivered, with a GLP-1 Support range portioned for smaller appetites.",
        link: "daily-harvest.com, to HSA/FSA savings",
        creators: [],
      } satisfies RivalDetails,
    },
    {
      name: "Liquid I.V.",
      reason: "Electrolyte drink mixes: Hydration Multiplier, sugar-free, energy, and immune support.",
      domain: "liquid-iv.com",
      icon: "https://storefront-direct-upload.s3.amazonaws.com/658b69ad-86e3-42c2-ac71-ec4df3b0529c/favicon.png",
      libraryUrl:
        "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=609555915738248&search_type=page&media_type=all",
      adCount: 110,
      approximate: true,
      details: {
        buyer: "People who read labels and want hydration without sugar.",
        page: "Liquid I.V.'s page, with 12 paid partner videos, 4 of them from dietitians.",
        how: "Electrolyte drink mixes stirred into water, from Hydration Multiplier to sugar-free, energy, and immune.",
        link: "liquid-iv.com, to holiday packs",
        creators: [],
      } satisfies RivalDetails,
    },
  ],
} satisfies BrandFixture;
