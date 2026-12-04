import type { ReactNode } from "react";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import type { SiteLanguage } from "@/data/coming-soon";
import {
  LEGAL_DATES,
  LEGAL_NAV_LINKS,
  localizePath,
  type LegalRouteSlug,
} from "@/data/legal";

interface LegalPageShellProps {
  language: SiteLanguage;
  currentRoute: LegalRouteSlug;
  breadcrumbLabel: string;
  title: string;
  lead: string;
  children: ReactNode;
}

export function LegalPageShell({
  language,
  currentRoute,
  breadcrumbLabel,
  title,
  lead,
  children,
}: LegalPageShellProps) {
  const isEs = language === "es";

  return (
    <div className="flex min-h-screen flex-col bg-warm-ivory text-aubergine-gleam">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:bg-pickled-beet focus:px-4 focus:py-2 focus:text-sm focus:text-warm-ivory"
      >
        {isEs ? "Ir al contenido" : "Skip to content"}
      </a>

      <SiteNavbar
        language={language}
        surface="warm-ivory"
        isScrolled
        currentPath={currentRoute}
      />

      <main id="main-content" className="flex-1 pt-24 sm:pt-28">
        <section className="bg-warm-ivory pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <nav
              aria-label={isEs ? "Ruta de navegación" : "Breadcrumb"}
              className="text-xs font-medium tracking-[0.06em] uppercase"
            >
              <ol className="flex list-none flex-wrap items-center gap-2 p-0">
                <li>
                  <Link
                    href={localizePath("/", language)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-dusted-fig transition-colors hover:text-aubergine-gleam"
                  >
                    {isEs ? "Inicio" : "Home"}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-dusted-fig">
                  /
                </li>
                <li
                  aria-current="page"
                  className="inline-flex min-h-[44px] items-center text-pickled-beet"
                >
                  {breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <h1 className="mt-3 max-w-[24ch] text-balance font-display text-3xl font-semibold leading-[1.16] tracking-[-0.02em] text-aubergine-gleam sm:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
              {lead}
            </p>

            <p className="mt-4 text-pretty text-xs tabular-nums text-dusted-fig">
              {isEs
                ? `Fecha de entrada en vigor: ${LEGAL_DATES.effective.es} · Última actualización: ${LEGAL_DATES.updated.es}`
                : `Effective date: ${LEGAL_DATES.effective.en} · Last updated: ${LEGAL_DATES.updated.en}`}
            </p>

            <nav
              aria-label={isEs ? "Documentos legales" : "Legal documents"}
              className="mt-6 flex flex-wrap gap-2"
            >
              {LEGAL_NAV_LINKS.map((item) => {
                const isCurrent = item.href === currentRoute;
                return (
                  <Link
                    key={item.href}
                    href={localizePath(item.href, language)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={
                      isCurrent
                        ? "inline-flex min-h-[44px] min-w-[44px] items-center rounded-full bg-pickled-beet px-4 py-2 text-xs font-semibold text-warm-ivory"
                        : "inline-flex min-h-[44px] min-w-[44px] items-center rounded-full border border-warm-oat-line bg-soft-parchment px-4 py-2 text-xs font-medium text-aubergine-gleam transition-colors hover:border-aubergine-gleam"
                    }
                  >
                    {item.label[language]}
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>

        {children}
      </main>

      <SiteFooter language={language} currentPath={currentRoute} />
    </div>
  );
}
