"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

import { BrandLinesSection } from "@/components/brand-lines-section";
import { HeroClipReveal } from "@/components/hero-clip-reveal";
import { InterestForm } from "@/components/interest-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar, type NavSurface } from "@/components/site-navbar";
import { SummerSpiralSection } from "@/components/summer-spiral-section";
import {
  COMING_SOON_COPY,
  type SiteLanguage,
} from "@/data/coming-soon";

type SectionSurface =
  | "dark-hero"
  | "warm-ivory"
  | "soft-parchment"
  | "dark-photo-studio"
  | "dark-photo-summer"
  | "white-asparagus";

const VALID_SECTION_SURFACES: ReadonlySet<string> = new Set<SectionSurface>([
  "dark-hero",
  "warm-ivory",
  "soft-parchment",
  "dark-photo-studio",
  "dark-photo-summer",
  "white-asparagus",
]);

function isSectionSurface(value: string | undefined): value is SectionSurface {
  return value !== undefined && VALID_SECTION_SURFACES.has(value);
}

export function ComingSoonView({ language }: { language: SiteLanguage }) {
  const copy = COMING_SOON_COPY;
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] =
    useState<SectionSurface>("dark-hero");
  const [isScrolled, setIsScrolled] = useState(false);

  const syncNavbarSurface = useCallback(() => {
    setIsScrolled(window.scrollY > 36);

    const root = pageRef.current;
    if (!root) return;

    const probeY = 36;
    const sections = root.querySelectorAll<HTMLElement>("[data-nav-surface]");
    let matched: SectionSurface = "dark-hero";

    // Iterate in DOM order so overlapping rising sections (e.g. #lines over hero) win cleanly
    for (const el of sections) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const candidate = el.dataset.navSurface;
        if (isSectionSurface(candidate)) {
          matched = candidate;
        }
      }
    }

    setActiveSection((prev) => (prev === matched ? prev : matched));
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncNavbarSurface();
      });
    };

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [syncNavbarSurface]);

  const navSurface: NavSurface = activeSection;

  return (
    <div
      ref={pageRef}
      className="flex min-h-screen flex-col bg-warm-ivory text-aubergine-gleam"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-pickled-beet focus:px-4 focus:py-2 focus:text-sm focus:text-warm-ivory"
      >
        {copy.nav.skipToContent[language]}
      </a>

      <SiteNavbar
        language={language}
        surface={navSurface}
        isScrolled={isScrolled}
        currentPath="/"
      />

      <main id="main-content" className="flex-1">
        {/* 1. Full coral saree product banner -> smooth zoom into Maria's face on scroll */}
        <HeroClipReveal language={language} />

        {/* 2. Three lines: alternating warm-ivory and soft-parchment editorial splits */}
        <BrandLinesSection language={language} />

        {/* 3. Summer collection coming soon: full-screen 3D curved spiral slider over flat backdrop headline */}
        <SummerSpiralSection language={language} />

        {/* 4. Combined sunlit studio photograph + straddling bleed-outside Early List signup */}
        <section
          aria-labelledby="early-list-heading"
          className="relative bg-aubergine-gleam pb-14 sm:pb-20 lg:pb-24"
        >
          {/* Full-bleed left-to-right unzoomed studio photograph at its natural 1024x747 proportions */}
          <div
            data-surface="dark"
            data-nav-surface="dark-photo-studio"
            className="relative w-full overflow-hidden bg-aubergine-gleam"
          >
            <Image
              src={copy.studio.image}
              alt={copy.studio.imageAlt[language]}
              width={1024}
              height={747}
              sizes="100vw"
              className="block h-auto w-full"
            />
          </div>

          {/* Inset Join the Early List block straddling the bottom edge of the studio photo and bleeding outside */}
          <div
            id="early-list"
            data-nav-surface="white-asparagus"
            className="relative z-10 mx-auto -mt-16 w-[92%] max-w-7xl scroll-mt-24 bg-white-asparagus px-6 py-10 text-aubergine-gleam sm:-mt-28 sm:w-[90%] sm:px-10 sm:py-14 lg:-mt-36 lg:px-14 lg:py-16"
          >
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h2
                  id="early-list-heading"
                  className="max-w-[16ch] text-balance font-display text-3xl font-semibold leading-[1.18] tracking-[-0.015em] text-aubergine-gleam sm:text-4xl lg:text-5xl"
                >
                  {copy.form.heading[language]}
                </h2>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted-plum sm:text-lg">
                  {copy.form.lead[language]}
                </p>
              </div>
              <div className="lg:col-span-6">
                <InterestForm language={language} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter language={language} currentPath="/" />
    </div>
  );
}
