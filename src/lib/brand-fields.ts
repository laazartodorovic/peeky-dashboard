import type { BrandFixture } from "@/lib/brands";

/** The Brand page's fields, in order. Each value is a line written from what was read about the brand. */
const FIELDS = [
  { id: "audience", label: "Audience", hint: "Who the ad is for." },
  { id: "platform", label: "Platform", hint: "Where it runs, and which channels wait until a cut wins." },
  { id: "promise", label: "Promise", hint: "The one thing every ad has to say the product does." },
  { id: "proof", label: "Proof", hint: "What has to appear on screen, and what you cannot invent." },
  { id: "offer", label: "Offer", hint: "The price, the extras, and what you do not give away." },
  { id: "cta", label: "CTA", hint: "The last line, or the link the ad sends them to." },
  { id: "always", label: "Always", hint: "What every ad does, on every concept." },
  { id: "never", label: "Never", hint: "What no ad may say or show." },
  { id: "success", label: "Success signal", hint: "What a finished cut has to show before you spend on it." },
] as const;

export const brandFields = (brand: BrandFixture["brand"]) => FIELDS.map((field) => ({ ...field, value: brand[field.id] }));
