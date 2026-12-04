import type { Metadata } from "next";
import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { jost, syne } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | AlmaRise D Brand",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${syne.variable} ${jost.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-svh flex-col bg-warm-ivory text-aubergine-gleam"
      >
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16 sm:px-10">
          <Link
            href="/"
            aria-label="AlmaRise D Brand home"
            className="inline-flex min-h-[44px] w-fit items-center"
          >
            <BrandLogo
              tone="aubergine"
              priority
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <h1 className="mt-10 font-display text-3xl font-semibold leading-[1.16] tracking-[-0.02em] text-balance text-aubergine-gleam sm:text-5xl">
            Page not found.
          </h1>

          <p className="mt-5 max-w-[52ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
            The link you followed may have moved or no longer exists. Choose
            your language below to return to AlmaRise D Brand.
          </p>

          <p className="mt-3 max-w-[52ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
            <span lang="es-ES">
              Puede que este enlace haya cambiado o ya no exista. Elige tu
              idioma para volver a AlmaRise D Brand.
            </span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-pickled-beet px-6 text-sm font-medium text-warm-ivory transition-colors duration-200 hover:bg-pressed-beet"
            >
              Return to English home
            </Link>
            <Link
              href="/es"
              hrefLang="es-ES"
              lang="es-ES"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-raw-hemp bg-soft-parchment px-6 text-sm font-medium text-aubergine-gleam transition-colors duration-200 hover:border-aubergine-gleam hover:bg-white-asparagus/65"
            >
              Ir al inicio en español
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
