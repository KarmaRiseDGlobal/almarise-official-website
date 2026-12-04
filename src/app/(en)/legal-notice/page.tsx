import type { Metadata } from "next";

import { LegalNoticeView } from "@/components/legal/legal-notice-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Legal notice | AlmaRise D Brand",
  description:
    "Corporate identification, LLPIN, GSTIN, registered office, official emails, and verified social channels for Karmarise Global LLP, operator of AlmaRise D Brand.",
  route: "/legal-notice",
  language: "en",
});

export default function LegalNoticePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Legal notice", path: "/legal-notice" },
        ]}
      />
      <LegalNoticeView language="en" />
    </>
  );
}
