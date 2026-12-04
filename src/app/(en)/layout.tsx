import type { Metadata } from "next";

import { SiteStructuredData } from "@/components/structured-data";
import { jost, syne } from "@/lib/fonts";
import { buildPageMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = buildPageMetadata({
  title: "AlmaRise D Brand | Sustainable saree fashion & home decor",
  description:
    "AlmaRise D Brand crafts one-of-a-kind saree garments, plant-based textiles, and natural home decor by KarmaRise D Global for Spain and the rest of Europe.",
  route: "/",
  language: "en",
});

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${syne.variable} ${jost.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning>
        <SiteStructuredData language="en" />
        {children}
      </body>
    </html>
  );
}
