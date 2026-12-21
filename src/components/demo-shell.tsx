"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useBrand } from "@/components/use-brand";
import type { ShellModel } from "@/models/overview";
import { PeekyShell } from "@/screens/shell";
import { BRANDS, openBrand } from "@/lib/brands";
import { PROFILE } from "@/lib/profile";
import { rivalHref } from "@/lib/rival-href";

const SECTIONS = [
  { id: "overview", label: "Overview", href: "/overview" },
  { id: "brand", label: "Brand", href: "/brand" },
  { id: "formats", label: "Formats", href: "/formats" },
  { id: "concepts", label: "Concepts", href: "/concepts" },
] as const;

/** The frame round every page of the demo: the sidebar with the brand, its sections and its rivals. */
export function DemoShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const brand = useBrand();
  const model: ShellModel = {
    homeHref: "/",
    brand: brand
      ? {
          label: brand.fixture.name,
          icon: { src: brand.fixture.productIcon },
          detail: brand.domain,
          others: BRANDS.filter((other) => other !== brand).map((other) => ({
            label: other.fixture.name,
            icon: { src: other.fixture.productIcon },
            detail: other.domain,
            open: () => openBrand(other.domain),
          })),
        }
      : null,
    sections: SECTIONS.map((section) => ({ ...section, current: pathname === section.href || pathname.startsWith(`${section.href}/`) })),
    competitors: (brand?.fixture.competitors ?? []).map((rival) => ({
      name: rival.name,
      href: rivalHref(rival.name),
      current: pathname === rivalHref(rival.name),
      icon: { domain: rival.domain, src: rival.icon },
    })),
    profile: PROFILE,
  };
  return (
    <div className="dir-scope min-h-dvh">
      <PeekyShell model={model}>
        <div data-testid="product-panel" className="w-full min-w-0">
          {children}
        </div>
      </PeekyShell>
    </div>
  );
}
