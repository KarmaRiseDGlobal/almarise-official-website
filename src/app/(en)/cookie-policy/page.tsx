import type { Metadata } from "next";

import { CookiePolicyView } from "@/components/legal/cookie-policy-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie policy | AlmaRise D Brand",
  description:
    "Technical storage and cookie disclosures for AlmaRise D Brand under Spain's LSSI-CE, EU GDPR, and Indian law.",
  route: "/cookie-policy",
  language: "en",
});

export default function CookiePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Cookie policy", path: "/cookie-policy" },
        ]}
      />
      <CookiePolicyView language="en" />
    </>
  );
}
