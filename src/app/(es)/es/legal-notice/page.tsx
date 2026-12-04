import type { Metadata } from "next";

import { LegalNoticeView } from "@/components/legal/legal-notice-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aviso legal | AlmaRise D Brand",
  description:
    "Identificación societaria, LLPIN, GSTIN, domicilio social, correos oficiales y canales sociales verificados de Karmarise Global LLP, titular de AlmaRise D Brand.",
  route: "/es/legal-notice",
  language: "es",
});

export default function SpanishLegalNoticePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/es" },
          { name: "Aviso legal", path: "/es/legal-notice" },
        ]}
      />
      <LegalNoticeView language="es" />
    </>
  );
}
