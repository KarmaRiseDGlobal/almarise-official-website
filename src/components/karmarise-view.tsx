import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import { KARMARISE_PAGE_DATA } from "@/data/brand-pages";
import type { SiteLanguage } from "@/data/coming-soon";
import { LEGAL_ENTITY, localizePath } from "@/data/legal";

export function KarmariseView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";
  const copy = KARMARISE_PAGE_DATA;
  const earlyListHref = isEs ? "/es#early-list" : "/#early-list";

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
        currentPath="/karmarise"
      />

      <main id="main-content" className="flex-1 pt-24 sm:pt-28">
        {/* 1. Opening editorial split on warm-ivory */}
        <section
          aria-labelledby="karmarise-hero-heading"
          data-nav-surface="warm-ivory"
          className="bg-warm-ivory pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pb-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <nav
              aria-label={isEs ? "Ruta de navegación" : "Breadcrumb"}
              className="text-sm font-medium"
            >
              <ol className="flex list-none flex-wrap items-center gap-2 p-0">
                <li>
                  <Link
                    href={localizePath("/", language)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-muted-plum transition-colors hover:text-aubergine-gleam"
                  >
                    {copy.breadcrumb.home[language]}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-muted-plum/70">
                  /
                </li>
                <li
                  aria-current="page"
                  className="inline-flex min-h-[44px] items-center text-pickled-beet"
                >
                  {copy.breadcrumb.current[language]}
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h1
                  id="karmarise-hero-heading"
                  className="max-w-[20ch] text-balance font-display text-3xl font-semibold leading-[1.16] tracking-[-0.02em] text-aubergine-gleam sm:text-5xl"
                >
                  {copy.hero.heading[language]}
                </h1>

                <div className="mt-5 grid gap-4">
                  {copy.hero.paragraphs[language].map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`max-w-[54ch] text-pretty leading-relaxed text-muted-plum ${
                        index === 0 ? "text-base sm:text-lg" : "text-base"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden bg-soft-parchment">
                  <Image
                    src={copy.hero.photo.src}
                    alt={copy.hero.photo.alt[language]}
                    width={copy.hero.photo.width}
                    height={copy.hero.photo.height}
                    preload
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className="block h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Four manufacturing categories across India on soft-parchment */}
        <section
          aria-labelledby="karmarise-categories-heading"
          data-nav-surface="soft-parchment"
          className="bg-soft-parchment py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2
              id="karmarise-categories-heading"
              className="max-w-[22ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
            >
              {copy.categories.heading[language]}
            </h2>

            <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
              {copy.categories.lead[language]}
            </p>

            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
              {copy.categories.items.map((item) => (
                <article
                  key={item.id}
                  className="grid content-start gap-2.5 border-t border-warm-oat-line pt-6"
                >
                  <h3 className="text-balance font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-aubergine-gleam sm:text-2xl">
                    {item.title[language]}
                  </h3>
                  <p className="max-w-[52ch] text-pretty text-base leading-relaxed text-muted-plum">
                    {item.description[language]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Procedural 4-step manufacturing sequence + studio view on warm-ivory */}
        <section
          aria-labelledby="karmarise-process-heading"
          data-nav-surface="warm-ivory"
          className="bg-warm-ivory py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2
              id="karmarise-process-heading"
              className="max-w-[22ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
            >
              {copy.process.heading[language]}
            </h2>

            <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
              {copy.process.lead[language]}
            </p>

            <div className="mt-10 overflow-hidden bg-soft-parchment">
              <Image
                src={copy.process.photo.src}
                alt={copy.process.photo.alt[language]}
                width={copy.process.photo.width}
                height={copy.process.photo.height}
                sizes="(min-width: 1280px) 1200px, 92vw"
                className="block h-auto w-full object-cover"
              />
            </div>

            <ol className="mt-12 grid list-none divide-y divide-warm-oat-line border-y border-warm-oat-line p-0">
              {copy.process.steps.map((step) => (
                <li
                  key={step.stepCounter}
                  className="grid gap-3 py-8 sm:grid-cols-12 sm:gap-8"
                >
                  <div className="sm:col-span-2">
                    <span
                      aria-hidden="true"
                      className="font-display text-base font-semibold tabular-nums text-pickled-beet"
                    >
                      {step.stepCounter}
                    </span>
                  </div>
                  <div className="grid gap-2.5 sm:col-span-10">
                    <h3 className="max-w-[30ch] text-balance font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-aubergine-gleam sm:text-2xl">
                      {step.title[language]}
                    </h3>
                    <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
                      {step.description[language]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. How KarmaRise D Global and AlmaRise D Brand connect on white-asparagus */}
        <section
          aria-labelledby="karmarise-bridge-heading"
          data-nav-surface="white-asparagus"
          className="bg-white-asparagus py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <h2
                id="karmarise-bridge-heading"
                className="max-w-[24ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
              >
                {copy.bridge.heading[language]}
              </h2>

              <div className="mt-5 grid gap-4">
                {copy.bridge.paragraphs[language].map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="mt-5 max-w-[54ch] text-pretty text-sm font-medium leading-relaxed text-aubergine-gleam">
                {isEs ? (
                  <>
                    Para consultas de fabricación de marca propia o concertar
                    una llamada personal con Alma en español, inglés o
                    portugués, visita la web de KarmaRise D Global o escríbenos
                    directamente a{" "}
                    <a
                      href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                      className="inline-flex min-h-[44px] items-center font-semibold underline decoration-pickled-beet/60 underline-offset-4 transition-colors hover:text-pickled-beet hover:decoration-pickled-beet"
                    >
                      <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
                    </a>
                    .
                  </>
                ) : (
                  <>
                    For private-label manufacturing enquiries or to arrange a
                    personal call with Alma in Spanish, English, or Portuguese,
                    visit KarmaRise D Global or write directly to{" "}
                    <a
                      href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                      className="inline-flex min-h-[44px] items-center font-semibold underline decoration-pickled-beet/60 underline-offset-4 transition-colors hover:text-pickled-beet hover:decoration-pickled-beet"
                    >
                      <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
                    </a>
                    .
                  </>
                )}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={LEGAL_ENTITY.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] min-w-[44px] items-center justify-center rounded-full bg-pickled-beet px-6 text-sm font-semibold text-warm-ivory transition-colors hover:bg-pressed-beet"
                >
                  {copy.bridge.ctaKarmariseSite[language]}
                </a>
                <Link
                  href={earlyListHref}
                  className="inline-flex min-h-[48px] min-w-[44px] items-center justify-center rounded-full border border-aubergine-gleam/40 px-6 text-sm font-semibold text-aubergine-gleam transition-colors hover:border-aubergine-gleam hover:bg-aubergine-gleam/6"
                >
                  {copy.bridge.ctaStockAlmarise[language]}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter language={language} currentPath="/karmarise" />
    </div>
  );
}
