import type { Metadata } from "next";

import { KarmariseView } from "@/components/karmarise-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import {
  KARMARISE_PAGE_DATA,
  buildBrandSubpageMetadata,
} from "@/data/brand-pages";

export const metadata: Metadata = buildBrandSubpageMetadata({
  route: "/karmarise",
  language: "es",
  title: KARMARISE_PAGE_DATA.meta.title.es,
  description: KARMARISE_PAGE_DATA.meta.description.es,
});

export default function SpanishKarmarisePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/es" },
          { name: "KarmaRise D Global", path: "/es/karmarise" },
        ]}
      />
      <KarmariseView language="es" />
    </>
  );
}
