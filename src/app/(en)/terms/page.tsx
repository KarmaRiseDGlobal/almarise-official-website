import type { Metadata } from "next";

import { TermsView } from "@/components/legal/terms-view";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Website terms | AlmaRise D Brand",
  description:
    "Website terms, brand ownership, preview scope, and governing law for AlmaRise D Brand, operated by Karmarise Global LLP.",
  route: "/terms",
  language: "en",
});

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Website terms", path: "/terms" },
        ]}
      />
      <TermsView language="en" />
    </>
  );
}
