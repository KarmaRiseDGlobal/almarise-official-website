"use client";

import Image from "next/image";
import Link from "next/link";

import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";
import { localizePath } from "@/data/legal";

export type NavSurface =
  | "dark-hero"
  | "dark-photo-studio"
  | "dark-photo-summer"
  | "warm-ivory"
  | "soft-parchment"
  | "white-asparagus";

const DARK_SURFACES: ReadonlySet<NavSurface> = new Set([
  "dark-hero",
  "dark-photo-studio",
  "dark-photo-summer",
]);

interface SiteNavbarProps {
  language: SiteLanguage;
  surface: NavSurface;
  isScrolled: boolean;
  currentPath?: string;
}

export function SiteNavbar({
  language,
  surface,
  isScrolled,
  currentPath = "/",
}: SiteNavbarProps) {
  const navCopy = COMING_SOON_COPY.nav;
  const isOverDark = DARK_SURFACES.has(surface);
  const isPhotoSurface =
    surface === "dark-photo-studio" || surface === "dark-photo-summer";
  const homeHref = localizePath("/", language);
  const switchHref = localizePath(currentPath, language === "es" ? "en" : "es");

  const headerBgClass = (() => {
    switch (surface) {
      case "dark-hero":
        return isScrolled
          ? "bg-aubergine-gleam/82 text-warm-ivory backdrop-blur-md"
          : "bg-transparent text-warm-ivory";
      case "dark-photo-studio":
      case "dark-photo-summer":
        return "bg-transparent text-warm-ivory";
      case "soft-parchment":
        return "bg-soft-parchment/88 text-aubergine-gleam backdrop-blur-md";
      case "white-asparagus":
        return "bg-white-asparagus/88 text-aubergine-gleam backdrop-blur-md";
      case "warm-ivory":
        return "bg-warm-ivory/90 text-aubergine-gleam backdrop-blur-md";
    }
  })();

  const toggleClass = isOverDark
    ? isPhotoSurface
      ? "border-warm-ivory/50 bg-aubergine-gleam/22 text-warm-ivory backdrop-blur-xs hover:border-warm-ivory hover:bg-warm-ivory/15"
      : "border-warm-ivory/45 text-warm-ivory hover:border-warm-ivory hover:bg-warm-ivory/10"
    : "border-aubergine-gleam/32 text-aubergine-gleam hover:border-aubergine-gleam hover:bg-aubergine-gleam/6";

  return (
    <header
      data-nav-theme={isOverDark ? "over-dark" : "over-light"}
      data-active-nav-surface={surface}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${headerBgClass}`}
    >
      {/* Feathered top scrim layer for full-bleed photography sections (no hard bottom edge) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-aubergine-gleam/62 via-aubergine-gleam/26 to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${
          surface === "dark-photo-summer" || surface === "dark-photo-studio"
            ? "opacity-100"
            : "opacity-0"
        }`}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand logo */}
        <Link
          href={homeHref}
          aria-label={navCopy.homeAriaLabel[language]}
          className={`inline-flex min-h-[44px] origin-left items-center transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${
            isScrolled ? "md:scale-100" : "md:scale-[1.07]"
          }`}
        >
          <Image
            src="/brand/almarise-d-brand-logo.png"
            alt="AlmaRise D Brand"
            width={723}
            height={607}
            preload
            className={`h-11 w-auto transition-[filter] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] sm:h-12 ${
              isOverDark ? "almarise-logo-ivory" : ""
            }`}
          />
        </Link>

        {/* Minimal language toggle */}
        <nav
          aria-label={navCopy.navAriaLabel[language]}
          className={`flex origin-right items-center transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${
            isScrolled ? "md:scale-100" : "md:scale-[1.07]"
          }`}
        >
          <Link
            href={switchHref}
            hrefLang={language === "es" ? "en-GB" : "es-ES"}
            className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${toggleClass}`}
          >
            {navCopy.switchLanguageLabel[language]}
          </Link>
        </nav>
      </div>
    </header>
  );
}
