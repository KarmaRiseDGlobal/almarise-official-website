import Image from "next/image";
import Link from "next/link";

import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";
import { LEGAL_ENTITY, LEGAL_NAV_LINKS, localizePath } from "@/data/legal";
import { OFFICIAL_SOCIALS } from "@/data/socials";

interface SiteFooterProps {
  language: SiteLanguage;
  currentPath?: string;
}

export function SiteFooter({ language, currentPath = "/" }: SiteFooterProps) {
  const isEs = language === "es";
  const homeHref = localizePath("/", language);
  const aboutHref = localizePath("/about", language);
  const karmariseHref = localizePath("/karmarise", language);
  const altLanguage: SiteLanguage = isEs ? "en" : "es";
  const switchHref = localizePath(currentPath, altLanguage);
  const sectionHref = (hash: string) =>
    currentPath === "/" ? hash : `${homeHref === "/" ? "" : homeHref}${hash}`;

  return (
    <footer
      data-surface="dark"
      data-nav-surface="dark-hero"
      className="border-t border-warm-ivory/12 bg-aubergine-gleam text-warm-ivory"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link
              href={homeHref}
              aria-label={COMING_SOON_COPY.nav.homeAriaLabel[language]}
              className="inline-flex min-h-[44px] min-w-[44px] w-fit items-center"
            >
              <Image
                src="/brand/almarise-d-brand-logo.png"
                alt="AlmaRise D Brand"
                width={723}
                height={607}
                className="almarise-logo-ivory h-14 w-auto"
              />
            </Link>
            <p className="max-w-[38ch] text-pretty text-base leading-relaxed text-warm-ivory/82">
              {isEs
                ? "Prendas sostenibles y decoración textil natural de KarmaRise D Global, confeccionadas en la India para España y el resto de Europa."
                : "Sustainable garments and natural textile home decor by KarmaRise D Global, crafted in India for Spain and the rest of Europe."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={OFFICIAL_SOCIALS.almariseInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-full border border-warm-ivory/30 px-4 text-sm font-medium text-warm-ivory transition-colors hover:border-warm-ivory hover:bg-warm-ivory/10"
              >
                @almarisedbrand
              </a>
              <a
                href={OFFICIAL_SOCIALS.karmariseLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-full border border-warm-ivory/30 px-4 text-sm font-medium text-warm-ivory/90 transition-colors hover:border-warm-ivory hover:bg-warm-ivory/10"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <nav
            aria-label={isEs ? "Navegación del pie" : "Footer navigation"}
            className="flex flex-col gap-2 lg:col-span-3"
          >
            <h2 className="text-balance font-display text-lg font-medium tracking-[-0.01em] text-warm-ivory">
              {isEs ? "Explorar" : "Explore"}
            </h2>
            <ul className="mt-2 flex list-none flex-col gap-1 p-0 text-sm text-warm-ivory/82">
              <li>
                <Link
                  href={aboutHref}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  {isEs ? "Sobre AlmaRise D Brand" : "About AlmaRise D Brand"}
                </Link>
              </li>
              <li>
                <Link
                  href={karmariseHref}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  KarmaRise D Global
                </Link>
              </li>
              <li>
                <Link
                  href={sectionHref("#lines")}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  {COMING_SOON_COPY.nav.linesLabel[language]}
                </Link>
              </li>
              <li>
                <Link
                  href={sectionHref("#early-list")}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  {COMING_SOON_COPY.nav.earlyListLabel[language]}
                </Link>
              </li>
              <li>
                <a
                  href={LEGAL_ENTITY.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  {isEs
                    ? "Producción B2B en KarmaRise"
                    : "KarmaRise B2B manufacturing"}
                </a>
              </li>
              <li>
                <Link
                  href={switchHref}
                  hrefLang={isEs ? "en-GB" : "es-ES"}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
                >
                  {COMING_SOON_COPY.nav.switchLanguageLabel[language]}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact & statutory address column */}
          <div className="flex flex-col gap-2 lg:col-span-4">
            <h2 className="text-balance font-display text-lg font-medium tracking-[-0.01em] text-warm-ivory">
              {isEs
                ? "Contacto y domicilio social"
                : "Contact and registered office"}
            </h2>
            <address className="mt-2 flex flex-col gap-1 text-sm leading-relaxed text-warm-ivory/82 not-italic">
              <a
                href={LEGAL_ENTITY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
              >
                <span>
                  {LEGAL_ENTITY.registeredOfficeLines[0]}
                  <br />
                  {LEGAL_ENTITY.registeredOfficeLines[1]}
                </span>
              </a>
              <a
                href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
              >
                <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
              </a>
              <a
                href={`mailto:${LEGAL_ENTITY.supportEmail}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
              >
                <bdi dir="ltr">{LEGAL_ENTITY.supportEmail}</bdi>
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={LEGAL_ENTITY.phoneSpainHref}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center tabular-nums underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
                >
                  <bdi dir="ltr">{LEGAL_ENTITY.phoneSpain}</bdi>
                </a>
                <a
                  href={LEGAL_ENTITY.phoneIndiaHref}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center tabular-nums underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
                >
                  <bdi dir="ltr">{LEGAL_ENTITY.phoneIndia}</bdi>
                </a>
                <a
                  href={LEGAL_ENTITY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center underline decoration-warm-ivory/40 underline-offset-4 transition-colors hover:text-warm-ivory hover:decoration-warm-ivory"
                >
                  WhatsApp
                </a>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom statutory and legal bar */}
      <div className="border-t border-warm-ivory/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-warm-ivory/75 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-medium text-warm-ivory/90">
              &copy; 2026 AlmaRise D Brand · {LEGAL_ENTITY.legalName}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums text-warm-ivory/75">
              <span>
                LLPIN <bdi dir="ltr">{LEGAL_ENTITY.llpin}</bdi>
              </span>
              <span>
                GSTIN <bdi dir="ltr">{LEGAL_ENTITY.gstin}</bdi>
              </span>
            </div>
          </div>

          <nav
            aria-label={isEs ? "Documentos legales" : "Legal links"}
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {LEGAL_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={localizePath(item.href, language)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center text-warm-ivory/80 underline-offset-4 transition-colors hover:text-warm-ivory hover:underline"
              >
                {item.shortLabel[language]}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
