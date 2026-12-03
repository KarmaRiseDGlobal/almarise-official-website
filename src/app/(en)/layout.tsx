import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "AlmaRise D Brand | Coming soon",
  description:
    "AlmaRise D Brand is the sustainable fashion and home decor label by KarmaRise D Global for B2C wardrobes and B2B retail boutiques across Spain and the rest of Europe.",
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
      "es-ES": "/es",
    },
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
