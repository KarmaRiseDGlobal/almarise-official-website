import type { Metadata } from "next";

import { TermsView } from "@/components/legal/terms-view";

export const metadata: Metadata = {
  title: "Website terms | AlmaRise D Brand",
  description:
    "Website terms, brand ownership, preview scope, and governing law for AlmaRise D Brand, operated by Karmarise Global LLP.",
  alternates: {
    canonical: "/terms",
    languages: {
      "en-GB": "/terms",
      "es-ES": "/es/terms",
    },
  },
};

export default function TermsPage() {
  return <TermsView language="en" />;
}
