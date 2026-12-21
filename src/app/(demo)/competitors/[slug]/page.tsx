import type { Metadata } from "next";
import { CompetitorView } from "@/components/competitor-view";
import { BRANDS } from "@/lib/brands";
import { rivalSlug } from "@/lib/rival-href";

type Props = { params: Promise<{ slug: string }> };

const RIVALS = BRANDS.flatMap((brand) => brand.fixture.competitors);

export const generateStaticParams = () => RIVALS.map((rival) => ({ slug: rivalSlug(rival.name) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: RIVALS.find((rival) => rivalSlug(rival.name) === slug)?.name ?? "Competitors" };
}

export default async function Page({ params }: Props) {
  return <CompetitorView slug={(await params).slug} />;
}
