"use client";

import { useEffect, useRef, useState } from "react";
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isEs = language === "es";
  const navCopy = COMING_SOON_COPY.nav;
  const isOverDark = DARK_SURFACES.has(surface);
  const isPhotoSurface =
    surface === "dark-photo-studio" || surface === "dark-photo-summer";

  const homeHref = localizePath("/", language);
  const aboutHref = localizePath("/about", language);
  const karmariseHref = localizePath("/karmarise", language);
  const switchHref = localizePath(currentPath, isEs ? "en" : "es");
  const earlyListHref = isEs ? "/es#early-list" : "/#early-list";

  const isAboutActive = currentPath === "/about";
  const isKarmariseActive = currentPath === "/karmarise";

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const headerEl = headerRef.current;
      if (
        headerEl &&
        event.target instanceof Node &&
        !headerEl.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  const headerBgClass = (() => {
    if (isMenuOpen) {
      return isOverDark
        ? "bg-aubergine-gleam/96 text-warm-ivory backdrop-blur-md"
        : "bg-warm-ivory/96 text-aubergine-gleam backdrop-blur-md";
    }
    switch (surface) {
      case "dark-hero":
        return isScrolled
          ? "bg-aubergine-gleam/82 text-warm-ivory backdrop-blur-md"
          : "bg-transparent text-warm-ivory";
      case "dark-photo-studio":
      case "dark-photo-summer":
        return isScrolled
          ? "bg-aubergine-gleam/72 text-warm-ivory backdrop-blur-md"
          : "bg-transparent text-warm-ivory";
      case "soft-parchment":
        return "bg-soft-parchment/88 text-aubergine-gleam backdrop-blur-md";
      case "white-asparagus":
        return "bg-white-asparagus/88 text-aubergine-gleam backdrop-blur-md";
      case "warm-ivory":
        return "bg-warm-ivory/90 text-aubergine-gleam backdrop-blur-md";
    }
  })();

  const getTextLinkClass = (isActive: boolean) => {
    if (isOverDark) {
      return isActive
        ? "font-semibold text-warm-ivory underline decoration-warm-ivory decoration-2 underline-offset-8"
        : "font-medium text-warm-ivory/88 hover:text-warm-ivory";
    }
    return isActive
      ? "font-semibold text-pickled-beet underline decoration-pickled-beet decoration-2 underline-offset-8"
      : "font-medium text-aubergine-gleam/85 hover:text-pickled-beet";
  };

  const toggleClass = isOverDark
    ? isPhotoSurface && !isScrolled && !isMenuOpen
      ? "border-warm-ivory/55 bg-aubergine-gleam/32 text-warm-ivory backdrop-blur-xs hover:border-warm-ivory hover:bg-warm-ivory/15"
      : "border-warm-ivory/45 text-warm-ivory hover:border-warm-ivory hover:bg-warm-ivory/12"
    : "border-aubergine-gleam/32 text-aubergine-gleam hover:border-aubergine-gleam hover:bg-aubergine-gleam/6";

  const primaryCtaClass = isOverDark
    ? "bg-warm-ivory text-aubergine-gleam hover:bg-soft-parchment"
    : "bg-pickled-beet text-warm-ivory hover:bg-pressed-beet";

  const mobileMenuButtonClass = isOverDark
    ? "border border-warm-ivory/50 bg-aubergine-gleam/55 text-warm-ivory hover:border-warm-ivory hover:bg-aubergine-gleam/80"
    : "bg-pickled-beet text-warm-ivory hover:bg-pressed-beet";

  return (
    <header
      ref={headerRef}
      data-nav-theme={isOverDark ? "over-dark" : "over-light"}
      data-active-nav-surface={surface}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${headerBgClass}`}
    >
      {/* Feathered top scrim layer for full-bleed photography sections (no hard bottom edge) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-aubergine-gleam/62 via-aubergine-gleam/26 to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${
          isPhotoSurface && !isScrolled && !isMenuOpen
            ? "opacity-100"
            : "opacity-0"
        }`}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5 lg:px-10">
        {/* Brand logo */}
        <Link
          href={homeHref}
          onClick={() => setIsMenuOpen(false)}
          aria-label={navCopy.homeAriaLabel[language]}
          className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 origin-left items-center transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] ${
            isScrolled ? "md:scale-100" : "md:scale-[1.06]"
          }`}
        >
          <Image
            src="/brand/almarise-d-brand-logo.png"
            alt="AlmaRise D Brand"
            width={723}
            height={607}
            preload
            className={`h-10 w-auto transition-[filter] duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] sm:h-12 ${
              isOverDark ? "almarise-logo-ivory" : ""
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={navCopy.navAriaLabel[language]}
          className={`hidden origin-right items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] md:flex lg:gap-3 ${
            isScrolled ? "md:scale-100" : "md:scale-[1.03]"
          }`}
        >
          <Link
            href={aboutHref}
            aria-current={isAboutActive ? "page" : undefined}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm transition-colors duration-200 ${getTextLinkClass(
              isAboutActive,
            )}`}
          >
            {isEs ? "Nosotros" : "About"}
          </Link>

          <Link
            href={karmariseHref}
            aria-current={isKarmariseActive ? "page" : undefined}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm transition-colors duration-200 ${getTextLinkClass(
              isKarmariseActive,
            )}`}
          >
            KarmaRise
          </Link>

          <Link
            href={switchHref}
            hrefLang={isEs ? "en-GB" : "es-ES"}
            className={`ms-1 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${toggleClass}`}
          >
            {navCopy.switchLanguageLabel[language]}
          </Link>

          <Link
            href={earlyListHref}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${primaryCtaClass}`}
          >
            {navCopy.earlyListLabel[language]}
          </Link>
        </nav>

        {/* Compact mobile controls (safe down to 320px without crowding logo) */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={switchHref}
            hrefLang={isEs ? "en-GB" : "es-ES"}
            onClick={() => setIsMenuOpen(false)}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3.5 text-sm font-medium transition-colors duration-300 ${toggleClass}`}
          >
            {navCopy.switchLanguageLabel[language]}
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-site-menu"
            aria-label={
              isMenuOpen
                ? navCopy.closeMenuLabel[language]
                : navCopy.openMenuLabel[language]
            }
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-colors duration-200 ${mobileMenuButtonClass}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              className="h-5 w-5"
            >
              {isMenuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 8.5h16" />
                  <path d="M4 15.5h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile disclosure menu panel */}
      {isMenuOpen ? (
        <nav
          id="mobile-site-menu"
          aria-label={navCopy.navAriaLabel[language]}
          className={`border-t md:hidden ${
            isOverDark ? "border-warm-ivory/15" : "border-warm-oat-line"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-3 pb-5 sm:px-8">
            <Link
              href={aboutHref}
              aria-current={isAboutActive ? "page" : undefined}
              onClick={() => setIsMenuOpen(false)}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center text-base transition-colors ${getTextLinkClass(
                isAboutActive,
              )}`}
            >
              {isEs ? "Nosotros" : "About"}
            </Link>

            <Link
              href={karmariseHref}
              aria-current={isKarmariseActive ? "page" : undefined}
              onClick={() => setIsMenuOpen(false)}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center text-base transition-colors ${getTextLinkClass(
                isKarmariseActive,
              )}`}
            >
              KarmaRise
            </Link>

            <div className="pt-2">
              <Link
                href={earlyListHref}
                onClick={() => setIsMenuOpen(false)}
                className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${primaryCtaClass}`}
              >
                {navCopy.earlyListLabel[language]}
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
