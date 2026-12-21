"use client";

import { useBrand } from "@/components/use-brand";
import { PeekyBrand } from "@/screens/brand";
import { brandFields } from "@/lib/brand-fields";

export function BrandView() {
  const brand = useBrand();
  if (!brand) return null;
  const { fixture, domain } = brand;
  return (
    <PeekyBrand
      model={{
        brandName: fixture.name,
        host: domain,
        icon: { src: fixture.productIcon },
        headline: fixture.brandHeadline,
        fields: brandFields(fixture.brand),
      }}
    />
  );
}
