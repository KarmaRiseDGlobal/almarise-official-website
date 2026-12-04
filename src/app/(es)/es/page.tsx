import type { Metadata } from "next";

import { ComingSoonView } from "@/components/coming-soon-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AlmaRise D Brand | Moda sostenible de sari y hogar textil",
  description:
    "AlmaRise D Brand confecciona prendas únicas de sari, tejidos vegetales y decoración textil del hogar de KarmaRise D Global para España y el resto de Europa.",
  route: "/es",
  language: "es",
});

export default function SpanishHomePage() {
  return <ComingSoonView language="es" />;
}
