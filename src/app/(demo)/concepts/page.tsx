import type { Metadata } from "next";
import { ConceptsView } from "@/components/concepts-view";

export const metadata: Metadata = { title: "Concepts" };

export default function Page() {
  return <ConceptsView />;
}
