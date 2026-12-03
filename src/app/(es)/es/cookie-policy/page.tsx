import type { Metadata } from "next";

import { CookiePolicyView } from "@/components/legal/cookie-policy-view";

export const metadata: Metadata = {
  title: "Política de cookies | AlmaRise D Brand",
  description:
    "Información técnica sobre cookies y almacenamiento del navegador en AlmaRise D Brand conforme a la LSSI-CE, el RGPD y la normativa aplicable.",
  alternates: {
    canonical: "/es/cookie-policy",
    languages: {
      "en-GB": "/cookie-policy",
      "es-ES": "/es/cookie-policy",
    },
  },
};

export default function SpanishCookiePolicyPage() {
  return <CookiePolicyView language="es" />;
}
