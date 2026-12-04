import type { Metadata } from "next";

import { ComingSoonView } from "@/components/coming-soon-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AlmaRise D Brand | Sustainable saree fashion & home decor",
  description:
    "AlmaRise D Brand crafts one-of-a-kind saree garments, plant-based textiles, and natural home decor by KarmaRise D Global for Spain and the rest of Europe.",
  route: "/",
  language: "en",
});

export default function HomePage() {
  return <ComingSoonView language="en" />;
}
