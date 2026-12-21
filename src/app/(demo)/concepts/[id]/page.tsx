import type { Metadata } from "next";
import { ConceptView } from "@/components/concept-view";
import { BRANDS } from "@/lib/brands";
import { conceptsOf } from "@/lib/concepts";

type Props = { params: Promise<{ id: string }> };

const CONCEPTS = BRANDS.flatMap(conceptsOf);

export const generateStaticParams = () => CONCEPTS.map((concept) => ({ id: concept.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: CONCEPTS.find((concept) => concept.id === id)?.title ?? "Concepts" };
}

export default async function Page({ params }: Props) {
  return <ConceptView id={(await params).id} />;
}
