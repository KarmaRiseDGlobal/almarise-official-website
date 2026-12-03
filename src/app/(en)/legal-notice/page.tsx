import type { Metadata } from "next";

import { LegalNoticeView } from "@/components/legal/legal-notice-view";

export const metadata: Metadata = {
  title: "Legal notice | AlmaRise D Brand",
  description:
    "Corporate identification, LLPIN, GSTIN, registered office, official emails, and verified social channels for Karmarise Global LLP, operator of AlmaRise D Brand.",
  alternates: {
    canonical: "/legal-notice",
    languages: {
      "en-GB": "/legal-notice",
      "es-ES": "/es/legal-notice",
    },
  },
};

export default function LegalNoticePage() {
  return <LegalNoticeView language="en" />;
}
