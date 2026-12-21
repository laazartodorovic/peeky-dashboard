import type { Metadata } from "next";
import { FormatView } from "@/components/format-view";
import { AD_FORMATS, adFormatById } from "@/lib/ad-format-catalog";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => AD_FORMATS.map((format) => ({ id: format.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: adFormatById((await params).id)?.name ?? "Formats" };
}

export default async function Page({ params }: Props) {
  return <FormatView id={(await params).id} />;
}
