import type { Metadata } from "next";

import { PrivacyPolicyView } from "@/components/legal/privacy-policy-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy policy | AlmaRise D Brand",
  description:
    "How Karmarise Global LLP collects, safeguards, and retains personal data for AlmaRise D Brand under GDPR, LOPDGDD, and India's DPDP Act.",
  route: "/privacy-policy",
  language: "en",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy-policy" },
        ]}
      />
      <PrivacyPolicyView language="en" />
    </>
  );
}
