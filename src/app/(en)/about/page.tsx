import type { Metadata } from "next";

import { AboutView } from "@/components/about-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { ABOUT_PAGE_DATA, buildBrandSubpageMetadata } from "@/data/brand-pages";

export const metadata: Metadata = buildBrandSubpageMetadata({
  route: "/about",
  language: "en",
  title: ABOUT_PAGE_DATA.meta.title.en,
  description: ABOUT_PAGE_DATA.meta.description.en,
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <AboutView language="en" />
    </>
  );
}
