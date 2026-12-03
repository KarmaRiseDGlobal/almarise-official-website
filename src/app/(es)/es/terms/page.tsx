import type { Metadata } from "next";

import { TermsView } from "@/components/legal/terms-view";

export const metadata: Metadata = {
  title: "Condiciones de uso | AlmaRise D Brand",
  description:
    "Condiciones de uso, propiedad intelectual, ámbito de prelanzamiento y legislación aplicable para AlmaRise D Brand, operada por Karmarise Global LLP.",
  alternates: {
    canonical: "/es/terms",
    languages: {
      "en-GB": "/terms",
      "es-ES": "/es/terms",
    },
  },
};

export default function SpanishTermsPage() {
  return <TermsView language="es" />;
}
