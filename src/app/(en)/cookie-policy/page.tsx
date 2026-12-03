import type { Metadata } from "next";

import { CookiePolicyView } from "@/components/legal/cookie-policy-view";

export const metadata: Metadata = {
  title: "Cookie policy | AlmaRise D Brand",
  description:
    "Technical storage and cookie disclosures for AlmaRise D Brand under Spain's LSSI-CE, EU GDPR, and Indian law.",
  alternates: {
    canonical: "/cookie-policy",
    languages: {
      "en-GB": "/cookie-policy",
      "es-ES": "/es/cookie-policy",
    },
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicyView language="en" />;
}
