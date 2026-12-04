import type { Metadata } from "next";

import { KarmariseView } from "@/components/karmarise-view";
import {
  KARMARISE_PAGE_DATA,
  buildBrandSubpageMetadata,
} from "@/data/brand-pages";

export const metadata: Metadata = buildBrandSubpageMetadata({
  route: "/karmarise",
  language: "en",
  title: KARMARISE_PAGE_DATA.meta.title.en,
  description: KARMARISE_PAGE_DATA.meta.description.en,
});

export default function KarmarisePage() {
  return <KarmariseView language="en" />;
}
