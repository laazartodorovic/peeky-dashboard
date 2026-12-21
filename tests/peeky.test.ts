import { describe, expect, it } from "vitest";

import { AD_FORMATS, adFormatById } from "@/lib/ad-format-catalog";
import { BRANDS } from "@/lib/brands";
import { conceptPart, withEdits } from "@/lib/concept-edits";
import { conceptsOf } from "@/lib/concepts";
import { rateFormat, ratingRank, seenMedia } from "@/lib/format-rating";
import { glue } from "@/lib/glue";
import { liveAdLabel, reviewScore } from "@/lib/rivals";

const nothingSeen = { video: false, static: false, carousel: false, comment: false, ugc: false, partnership: false };
const everythingSeen = { video: true, static: true, carousel: true, comment: true, ugc: true, partnership: true };

describe("format ratings", () => {
  it("puts a format first only when the market already runs it", () => {
    const callout = adFormatById("static-callout-ads")!;
    expect(rateFormat(callout, everythingSeen)).toBe("S");
    expect(rateFormat(callout, nothingSeen)).toBe("B");
  });

  it("puts creator partnerships last when none were seen", () => {
    expect(rateFormat(adFormatById("partnership-ads")!, nothingSeen)).toBe("D");
  });

  it("gives all fifty formats their own place", () => {
    const ranks = AD_FORMATS.map((format) => ratingRank(format, AD_FORMATS, everythingSeen));
    expect(new Set(ranks).size).toBe(50);
    expect(Math.min(...ranks)).toBe(1);
  });
});

describe("concept edits", () => {
  const [concept] = conceptsOf(BRANDS[0]);

  it("changes one line and leaves the original alone", () => {
    const before = concept.scenes[0].says;
    const edited = withEdits(concept, { "scenes.0.says": "New line", "copy.cta": "Try it" });
    expect(conceptPart(edited, "scenes.0.says")).toBe("New line");
    expect(edited.copy.cta).toBe("Try it");
    expect(concept.scenes[0].says).toBe(before);
  });

  it("ignores an edit to a part the concept doesn't have", () => {
    expect(withEdits(concept, { "scenes.99.says": "Lost", nonsense: "Lost" })).toEqual(concept);
  });
});

describe("text", () => {
  it("reads a review score, or says there is none", () => {
    expect(reviewScore("Trustpilot shows it at 4.2 out of 5 from 779 reviews.")).toBe(4.2);
    expect(reviewScore("No reviews yet.")).toBeNull();
  });

  it("counts ads in plain words", () => {
    expect(liveAdLabel(1, false)).toBe("1 live ad");
    expect(liveAdLabel(71, true)).toBe("about 71 live ads");
  });

  it("keeps a number and what it counts on one line", () => {
    expect(glue("27 ads")).toBe("27\u00a0ads");
  });
});

it.each(BRANDS.map((brand) => [brand.domain, brand] as const))("%s has concepts and something seen in its market", (_, brand) => {
  expect(conceptsOf(brand).length).toBeGreaterThan(0);
  expect(Object.values(seenMedia(brand.fixture)).some(Boolean)).toBe(true);
});
