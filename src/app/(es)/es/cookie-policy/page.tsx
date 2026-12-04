import type { Metadata } from "next";

import { CookiePolicyView } from "@/components/legal/cookie-policy-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Política de cookies | AlmaRise D Brand",
  description:
    "Información técnica sobre cookies y almacenamiento del navegador en AlmaRise D Brand conforme a la LSSI-CE, el RGPD y la normativa aplicable.",
  route: "/es/cookie-policy",
  language: "es",
});

export default function SpanishCookiePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/es" },
          { name: "Política de cookies", path: "/es/cookie-policy" },
        ]}
      />
      <CookiePolicyView language="es" />
    </>
  );
}
