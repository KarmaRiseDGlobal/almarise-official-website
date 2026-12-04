import type { Metadata } from "next";

import { SiteStructuredData } from "@/components/structured-data";
import { jost, syne } from "@/lib/fonts";
import { buildPageMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = buildPageMetadata({
  title: "AlmaRise D Brand | Moda sostenible de sari y hogar textil",
  description:
    "AlmaRise D Brand confecciona prendas únicas de sari, tejidos vegetales y decoración textil del hogar de KarmaRise D Global para España y el resto de Europa.",
  route: "/es",
  language: "es",
});

export default function SpanishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-ES"
      suppressHydrationWarning
      className={`${syne.variable} ${jost.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning>
        <SiteStructuredData language="es" />
        {children}
      </body>
    </html>
  );
}
