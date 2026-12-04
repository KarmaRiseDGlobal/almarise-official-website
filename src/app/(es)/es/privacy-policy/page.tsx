import type { Metadata } from "next";

import { PrivacyPolicyView } from "@/components/legal/privacy-policy-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Política de privacidad | AlmaRise D Brand",
  description:
    "Cómo Karmarise Global LLP recoge, protege y conserva los datos personales en AlmaRise D Brand conforme al RGPD, la LOPDGDD y la DPDP Act de la India.",
  route: "/es/privacy-policy",
  language: "es",
});

export default function SpanishPrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/es" },
          { name: "Política de privacidad", path: "/es/privacy-policy" },
        ]}
      />
      <PrivacyPolicyView language="es" />
    </>
  );
}
