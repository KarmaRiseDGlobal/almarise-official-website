import type { Metadata } from "next";

import { AboutView } from "@/components/about-view";
import { ABOUT_PAGE_DATA, buildBrandSubpageMetadata } from "@/data/brand-pages";

export const metadata: Metadata = buildBrandSubpageMetadata({
  route: "/about",
  language: "es",
  title: ABOUT_PAGE_DATA.meta.title.es,
  description: ABOUT_PAGE_DATA.meta.description.es,
});

export default function SpanishAboutPage() {
  return <AboutView language="es" />;
}
