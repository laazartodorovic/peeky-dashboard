import type { Metadata } from "next";
import { FormatsView } from "@/components/formats-view";

export const metadata: Metadata = { title: "Formats" };

export default function Page() {
  return <FormatsView />;
}
