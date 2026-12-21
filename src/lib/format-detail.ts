import { FORMAT_FUNNELS, FORMAT_PLATFORMS, type AdFormat } from "@/lib/ad-format-catalog";
import type { BrandFixture } from "@/lib/brands";
import { isStaticProperty, isVideoProperty } from "@/lib/format-rating";
import { formatAdvice } from "@/lib/format-summaries";

type FormatExample = {
  label: string;
  text: string | null;
  imageUrl: string | null;
};

/** Stored ads whose media (video or static) matches this catalog format. */
export function storedFormatExamples({ adFrame, scripts }: BrandFixture, format: AdFormat): { note: string; examples: FormatExample[] } {
  if (!isVideoProperty(format) && !isStaticProperty(format)) {
    return { note: "This format's properties are in the catalog. No stored ad used those properties.", examples: [] };
  }
  return {
    note: "Video and static are properties of this format. The stored ads are shown when that property matches.",
    examples: [
      ...(isStaticProperty(format) ? [{ label: adFrame.label, text: null, imageUrl: adFrame.imageUrl }] : []),
      ...(isVideoProperty(format) ? scripts.map((line) => ({ label: line.name, text: line.text, imageUrl: null })) : []),
    ],
  };
}

export function funnelLabels(format: AdFormat): string {
  const labels = format.funnels.map((id) => FORMAT_FUNNELS.find((item) => item.id === id)?.label ?? id);
  return labels.join(" · ") || "A funnel was not stored on this format.";
}

export function catalogPlatforms(format: AdFormat): string {
  const labels = format.platforms.map((id) => FORMAT_PLATFORMS.find((item) => item.id === id)?.label ?? id);
  return labels.join(" · ");
}

/** What to do, and what not to, when making this format. */
export const formatCopy = (format: AdFormat): { dos: string; donts: string } => ({
  dos: formatAdvice(format.id)?.do ?? `Shoot ${format.name} the way the example does: same framing, same pace.`,
  donts: formatAdvice(format.id)?.dont ?? `Make it look like an ad; it should look like the example.`,
});
