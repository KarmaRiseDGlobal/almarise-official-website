import type { Metadata } from "next";

import { PrivacyPolicyView } from "@/components/legal/privacy-policy-view";

export const metadata: Metadata = {
  title: "Privacy policy | AlmaRise D Brand",
  description:
    "How Karmarise Global LLP collects, safeguards, and retains personal data for AlmaRise D Brand under GDPR, LOPDGDD, and India's DPDP Act.",
  alternates: {
    canonical: "/privacy-policy",
    languages: {
      "en-GB": "/privacy-policy",
      "es-ES": "/es/privacy-policy",
    },
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView language="en" />;
}
