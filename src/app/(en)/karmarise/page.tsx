import type { Metadata } from "next";

import { KarmariseView } from "@/components/karmarise-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import {
  KARMARISE_PAGE_DATA,
  buildBrandSubpageMetadata,
} from "@/data/brand-pages";

export const metadata: Metadata = buildBrandSubpageMetadata({
  route: "/karmarise",
  language: "en",
  title: KARMARISE_PAGE_DATA.meta.title.en,
  description: KARMARISE_PAGE_DATA.meta.description.en,
});

export default function KarmarisePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "KarmaRise D Global", path: "/karmarise" },
        ]}
      />
      <KarmariseView language="en" />
    </>
  );
}
