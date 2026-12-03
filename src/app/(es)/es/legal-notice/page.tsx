import type { Metadata } from "next";

import { LegalNoticeView } from "@/components/legal/legal-notice-view";

export const metadata: Metadata = {
  title: "Aviso legal | AlmaRise D Brand",
  description:
    "Identificación societaria, LLPIN, GSTIN, domicilio social, correos oficiales y canales sociales verificados de Karmarise Global LLP, titular de AlmaRise D Brand.",
  alternates: {
    canonical: "/es/legal-notice",
    languages: {
      "en-GB": "/legal-notice",
      "es-ES": "/es/legal-notice",
    },
  },
};

export default function SpanishLegalNoticePage() {
  return <LegalNoticeView language="es" />;
}
