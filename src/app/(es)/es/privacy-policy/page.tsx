import type { Metadata } from "next";

import { PrivacyPolicyView } from "@/components/legal/privacy-policy-view";

export const metadata: Metadata = {
  title: "Política de privacidad | AlmaRise D Brand",
  description:
    "Cómo Karmarise Global LLP recoge, protege y conserva los datos personales en AlmaRise D Brand conforme al RGPD, la LOPDGDD y la DPDP Act de la India.",
  alternates: {
    canonical: "/es/privacy-policy",
    languages: {
      "en-GB": "/privacy-policy",
      "es-ES": "/es/privacy-policy",
    },
  },
};

export default function SpanishPrivacyPolicyPage() {
  return <PrivacyPolicyView language="es" />;
}
