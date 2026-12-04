import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import { ABOUT_PAGE_DATA } from "@/data/brand-pages";
import type { SiteLanguage } from "@/data/coming-soon";
import { localizePath } from "@/data/legal";

function renderLineDescription(text: string) {
  const marker = "thevnitlya sadya";
  const idx = text.indexOf(marker);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <i lang="mr" className="italic">
        {marker}
      </i>
      {text.slice(idx + marker.length)}
    </>
  );
}

export function AboutView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";
  const copy = ABOUT_PAGE_DATA;
  const earlyListHref = isEs ? "/es#early-list" : "/#early-list";
  const karmariseHref = localizePath("/karmarise", language);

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
        currentPath="/about"
      />

      <main id="main-content" className="flex-1 pt-24 sm:pt-28">
        {/* 1. Opening editorial split + three AlmaRise D Brand lines on warm-ivory */}
        <section
          aria-labelledby="about-hero-heading"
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
                  id="about-hero-heading"
                  className="max-w-[18ch] text-balance font-display text-3xl font-semibold leading-[1.16] tracking-[-0.02em] text-aubergine-gleam sm:text-5xl"
                >
                  {copy.hero.heading[language]}
                </h1>

                <p className="mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
                  {copy.hero.lead[language]}
                </p>

                <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
                  {copy.hero.body[language]}
                </p>

                <dl className="mt-10 grid divide-y divide-warm-oat-line border-t border-warm-oat-line">
                  {copy.hero.lines.map((line) => (
                    <div key={line.id} className="grid gap-2 py-6">
                      <dt className="font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-aubergine-gleam">
                        {line.name}
                      </dt>
                      <dd className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
                        {renderLineDescription(line.description[language])}
                      </dd>
                    </div>
                  ))}
                </dl>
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

        {/* 2. Unified story-plus-photo split on soft-parchment (no top divider line) */}
        <section
          aria-labelledby="about-circle-heading"
          data-nav-surface="soft-parchment"
          className="bg-soft-parchment py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="overflow-hidden bg-warm-ivory">
                  <Image
                    src={copy.circle.photo.src}
                    alt={copy.circle.photo.alt[language]}
                    width={copy.circle.photo.width}
                    height={copy.circle.photo.height}
                    sizes="(min-width: 1024px) 48vw, 92vw"
                    className="block h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h2
                  id="about-circle-heading"
                  className="max-w-[20ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
                >
                  {copy.circle.heading[language]}
                </h2>

                <div className="mt-5 grid gap-4">
                  {copy.circle.paragraphs[language].map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Alma and Shirish grounded co-founder profiles on warm-ivory */}
        <section
          aria-labelledby="about-founders-heading"
          data-nav-surface="warm-ivory"
          className="bg-warm-ivory py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2
              id="about-founders-heading"
              className="max-w-[22ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
            >
              {copy.founders.heading[language]}
            </h2>

            <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
              {copy.founders.lead[language]}
            </p>

            <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
              {copy.founders.profiles.map((founder) => (
                <article
                  key={founder.id}
                  className="grid content-start gap-3 border-t border-warm-oat-line pt-7"
                >
                  <h3 className="text-balance font-display text-2xl font-semibold leading-[1.25] tracking-[-0.01em] text-aubergine-gleam">
                    {founder.name}
                  </h3>

                  <p className="text-pretty text-sm font-medium text-pickled-beet">
                    {founder.role[language]}
                  </p>

                  <div className="mt-1 grid gap-3.5">
                    {founder.paragraphs[language].map((paragraph) => (
                      <p
                        key={paragraph}
                        className="max-w-[52ch] text-pretty text-base leading-relaxed text-muted-plum"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="pt-1">
                    <a
                      href={founder.linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm font-semibold text-aubergine-gleam underline decoration-pickled-beet/60 underline-offset-4 transition-colors hover:text-pickled-beet hover:decoration-pickled-beet"
                    >
                      {founder.linkedinLabel[language]}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Social commitment: Women's Training Initiative on white-asparagus */}
        <section
          aria-labelledby="about-initiative-heading"
          data-nav-surface="white-asparagus"
          className="bg-white-asparagus py-16 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <h2
                id="about-initiative-heading"
                className="max-w-[22ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl"
              >
                {copy.initiative.heading[language]}
              </h2>

              <div className="mt-5 grid gap-4">
                {copy.initiative.paragraphs[language].map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="mt-5 max-w-[54ch] border-l border-aubergine-gleam/35 pl-4 text-pretty text-sm font-medium leading-relaxed text-aubergine-gleam">
                {copy.initiative.statusNote[language]}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={earlyListHref}
                  className="inline-flex min-h-[48px] min-w-[44px] items-center justify-center rounded-full bg-pickled-beet px-6 text-sm font-semibold text-warm-ivory transition-colors hover:bg-pressed-beet"
                >
                  {copy.initiative.ctaEarlyList[language]}
                </Link>
                <Link
                  href={karmariseHref}
                  className="inline-flex min-h-[48px] min-w-[44px] items-center justify-center rounded-full border border-aubergine-gleam/40 px-6 text-sm font-semibold text-aubergine-gleam transition-colors hover:border-aubergine-gleam hover:bg-aubergine-gleam/6"
                >
                  {copy.initiative.ctaKarmarise[language]}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter language={language} currentPath="/about" />
    </div>
  );
}
