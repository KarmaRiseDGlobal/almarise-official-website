import type { Metadata } from "next";

import { TermsView } from "@/components/legal/terms-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Condiciones de uso | AlmaRise D Brand",
  description:
    "Condiciones de uso, propiedad intelectual, ámbito de prelanzamiento y legislación aplicable para AlmaRise D Brand, operada por Karmarise Global LLP.",
  route: "/es/terms",
  language: "es",
});

export default function SpanishTermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/es" },
          { name: "Condiciones de uso", path: "/es/terms" },
        ]}
      />
      <TermsView language="es" />
    </>
  );
}
