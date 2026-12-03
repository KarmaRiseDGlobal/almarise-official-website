import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "AlmaRise D Brand | Próximamente",
  description:
    "AlmaRise D Brand es la marca propia de moda sostenible y hogar de KarmaRise D Global para clientas y comercios en España y el resto de Europa.",
  alternates: {
    canonical: "/es",
    languages: {
      "en-GB": "/",
      "es-ES": "/es",
    },
  },
};

export default function SpanishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-ES"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
