"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Shared intrinsic dimensions of /images/maria/hero-cutout.webp and /images/maria/hero-banner.webp (2000 x 2984)
const HERO_IMAGE_ASPECT = 2000 / 2984;

// Measured top of Maria's sunlit hair crown in normalized vertical image coordinates (323 / 2984)
const CROWN_TOP_FRAC = 0.1082;

// Exact normalized crop of hero-banner.webp for the Stage 2 Lando Norris close-up window:
// horizontally 32.08%..67.92% (rings/hand on left through both eyes), vertically 21.90%..39.03% (forehead to nose tip)
const FACE_FOCUS_X = 0.5;
const FACE_FOCUS_Y = 0.3047;
const FACE_VISIBLE_W_FRAC = 0.3585;
const FACE_VISIBLE_H_FRAC = 0.1713;
const TARGET_WINDOW_ASPECT =
  (FACE_VISIBLE_W_FRAC / FACE_VISIBLE_H_FRAC) * HERO_IMAGE_ASPECT;

interface HeroClipRevealProps {
  readonly language: SiteLanguage;
}

interface StageDimensions {
  readonly stageW: number;
  readonly stageH: number;
}

interface HeroGeometry {
  readonly baseLeft: number;
  readonly openY: number;
  readonly bottomReachedY: number;
  readonly endTop: number;
  readonly endRight: number;
  readonly endBottom: number;
  readonly endLeft: number;
  readonly endDeltaX: number;
  readonly endY: number;
  readonly endScale: number;
}

function computeHeroGeometry({ stageW, stageH }: StageDimensions): HeroGeometry {
  // Matches CSS width: min(91%, 68svh) and left: calc(50% - min(45.5%, 34svh)).
  // Keeps baseH ~= 1.015 * stageH so at bottomReachedY the coral saree hem sits flush at stageH
  // while Maria's entire hair crown stays cleanly below the fixed 76px navbar.
  const baseW = Math.min(stageW * 0.91, stageH * 0.68);
  const baseH = baseW / HERO_IMAGE_ASPECT;
  const baseLeft = (stageW - baseW) / 2;

  // Stage 1 opening position: Maria's crown kisses just the lower baseline of the Syne display headline
  // so every letter stays legible while preserving foreground-over-type depth (~18svh initial offset)
  const crownTargetY = Math.max(180, stageH * 0.29);
  const openY = crownTargetY - CROWN_TOP_FRAC * baseH;

  // Stage 1 end ("once reached the bottom"): Maria's cutout glides upward until the bottom hem
  // of her coral saree lands flush at the bottom of the viewport
  const bottomReachedY = Math.min(openY - stageH * 0.14, stageH - baseH);

  // Stage 2 target: centered Lando Norris face window (~1.403:1 aspect)
  const endH = Math.min(stageH * 0.57, (stageW * 0.38) / TARGET_WINDOW_ASPECT);
  const endW = endH * TARGET_WINDOW_ASPECT;
  const endLeft = (stageW - endW) / 2;
  const endRight = endLeft;

  const winCY = stageH * 0.445;
  const endTop = Math.max(stageH * 0.14, winCY - endH / 2);
  const endBottom = Math.max(stageH * 0.22, stageH - (endTop + endH));

  const actualEndH = stageH - endTop - endBottom;
  const actualWinCY = endTop + actualEndH / 2;
  const winCX = stageW / 2;

  // Zoom factor locking Maria's eyes, temple hand, and rings inside the centered clip-path window
  const scaleForW = endW / (FACE_VISIBLE_W_FRAC * baseW);
  const scaleForH = actualEndH / (FACE_VISIBLE_H_FRAC * baseH);
  const endScale = Math.max(scaleForW, scaleForH);

  const scaledW1 = baseW * endScale;
  const scaledH1 = baseH * endScale;

  const rawX1 = winCX - FACE_FOCUS_X * scaledW1;
  const rawY1 = actualWinCY - FACE_FOCUS_Y * scaledH1;

  // Clamp so the zoomed portrait never exposes an empty edge inside the rectangular clip window
  const clampedX1 = Math.min(
    endLeft,
    Math.max(endLeft + endW - scaledW1, rawX1)
  );
  const clampedY1 = Math.min(
    endTop,
    Math.max(endTop + actualEndH - scaledH1, rawY1)
  );

  return {
    baseLeft,
    openY,
    bottomReachedY,
    endTop,
    endRight,
    endBottom,
    endLeft,
    endDeltaX: clampedX1 - baseLeft,
    endY: clampedY1,
    endScale,
  };
}

export function HeroClipReveal({ language }: HeroClipRevealProps) {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [isMarqueeRunning, setIsMarqueeRunning] = useState(true);
  const hero = COMING_SOON_COPY.hero;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const visibilityTrigger = ScrollTrigger.create({
        trigger: track,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => setIsMarqueeRunning(true),
        onEnterBack: () => setIsMarqueeRunning(true),
        onLeave: () => setIsMarqueeRunning(false),
        onLeaveBack: () => setIsMarqueeRunning(false),
      });

      // Desktop two-stage sequence:
      // Stage 1 (0.00 -> 0.26): Backgroundless Maria cutout glides upward in front of the Syne headline until her coral saree hem reaches the bottom.
      // Stage 2 (0.26 -> 0.56): Lando Norris clip-path rectangle tightens & zooms into her eyes/hand while sunlit bokeh crossfades inside the window and marquee drifts behind.
      // Stage 3 (0.68 -> 1.00): Receding depth curtain synced to #lines (-mt-[100svh]) rising over the stage.
      mm.add(
        "(min-width: 768px) and (min-height: 501px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getGeo = () =>
            computeHeroGeometry({
              stageW: stage.clientWidth,
              stageH: stage.clientHeight,
            });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: track,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          // --- STAGE 1: Cutout garment scroll to bottom (0.00 -> 0.26) ---

          // Bottom scroll cue clears early as scrolling begins
          tl.to(
            "[data-hero-scroll-cue]",
            {
              y: -18,
              autoAlpha: 0,
              ease: "power2.out",
              duration: 0.12,
            },
            0
          );

          // Backdrop Syne display headline behind Maria's crown scrolls upward and clears
          tl.to(
            "[data-hero-backdrop-headline]",
            {
              y: -165,
              autoAlpha: 0,
              ease: "power1.in",
              duration: 0.23,
            },
            0
          );

          // Maria's backgroundless cutout glides smoothly upward until the bottom of her saree reaches the bottom of the screen
          tl.fromTo(
            "[data-hero-photo]",
            {
              x: 0,
              y: () => getGeo().openY,
              scale: 1,
              transformOrigin: "0 0",
            },
            {
              x: 0,
              y: () => getGeo().bottomReachedY,
              scale: 1,
              ease: "none",
              duration: 0.26,
            },
            0
          );

          // Fade out the Stage 1 bottom scrim once the scroll cue has cleared and before Stage 2 frames the centered window
          tl.to(
            "[data-hero-bottom-scrim]",
            {
              opacity: 0,
              ease: "power1.out",
              duration: 0.14,
            },
            0.16
          );

          // --- STAGE 2: Lando Norris clip-path zoom once reached the bottom (0.26 -> 0.56) ---

          // Full-viewport stage clips smoothly down into the centered close-up portrait rectangle
          tl.fromTo(
            "[data-hero-clip]",
            {
              clipPath: "inset(0px 0px 0px 0px round 0px)",
            },
            {
              clipPath: () => {
                const g = getGeo();
                return `inset(${g.endTop.toFixed(1)}px ${g.endRight.toFixed(1)}px ${g.endBottom.toFixed(1)}px ${g.endLeft.toFixed(1)}px round 2px)`;
              },
              ease: "power2.inOut",
              duration: 0.3,
            },
            0.26
          );

          // Camera zooms smoothly from full-garment bottom framing into Maria's eyes, temple hand, and rings
          tl.fromTo(
            "[data-hero-photo]",
            {
              x: 0,
              y: () => getGeo().bottomReachedY,
              scale: 1,
              transformOrigin: "0 0",
            },
            {
              x: () => getGeo().endDeltaX,
              y: () => getGeo().endY,
              scale: () => getGeo().endScale,
              transformOrigin: "0 0",
              ease: "power2.inOut",
              duration: 0.3,
              immediateRender: false,
            },
            0.26
          );

          // Crossfade the original sunlit bokeh strictly inside the tightening clip-path rectangle (zero pixel shift)
          tl.fromTo(
            "[data-hero-sunlit-bg]",
            { opacity: 0 },
            { opacity: 1, ease: "power2.inOut", duration: 0.22 },
            0.28
          );

          // Once sunlit-bg reaches full opacity underneath, release the foreground cutout layer so backlit hair strands glow naturally
          tl.to(
            "[data-hero-cutout]",
            { opacity: 0, ease: "power1.out", duration: 0.08 },
            0.48
          );

          // Soften the Stage 1 crown spotlight so the counter-drifting marquee bands command the aubergine ground
          tl.to(
            "[data-hero-crown-glow]",
            { opacity: 0.35, ease: "power2.out", duration: 0.24 },
            0.28
          );

          // Fade in autonomous horizontal marquee bands behind the tightening portrait frame
          tl.fromTo(
            "[data-hero-marquee-wrap]",
            { opacity: 0 },
            { opacity: 1, ease: "power2.out", duration: 0.22 },
            0.33
          );

          // Settled editorial statement rises cleanly below the centered face window
          tl.fromTo(
            "[data-hero-settled]",
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, ease: "power3.out", duration: 0.14 },
            0.45
          );

          // --- Calm reading hold (0.59 -> 0.68) before #lines enters at 0.6825 ---

          // --- STAGE 3: Receding depth curtain (0.68 -> 1.00) synced to #lines rising 100svh over this stage ---
          tl.to(
            "[data-hero-stage-inner]",
            {
              scale: 0.94,
              y: -36,
              ease: "none",
              duration: 0.32,
            },
            0.68
          );

          tl.fromTo(
            "[data-hero-exit-veil]",
            { opacity: 0 },
            { opacity: 0.55, ease: "none", duration: 0.32 },
            0.68
          );
        },
        track
      );

      return () => {
        visibilityTrigger.kill();
        mm.revert();
      };
    }, track);

    return () => ctx.revert();
  }, []);

  const handleScrollCueClick = () => {
    const track = trackRef.current;
    if (!track) return;

    const isDesktopReveal = window.matchMedia(
      "(min-width: 768px) and (min-height: 501px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (isDesktopReveal) {
      // Land squarely in the calm reading hold of Stage 2 (progress ~ 0.62, before #lines enters at 0.68)
      const scrollable = track.offsetHeight - window.innerHeight;
      const revealTargetY = Math.round(scrollable * 0.62);
      window.scrollTo({ top: revealTargetY, behavior: "smooth" });
    } else {
      const next = document.getElementById("lines");
      next?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={trackRef}
      data-surface="dark"
      data-nav-surface="dark-hero"
      aria-label={hero.headline[language]}
      className="relative z-10 bg-aubergine-gleam md:h-[415svh] motion-reduce:md:h-auto [@media(max-height:500px)]:md:h-auto"
    >
      {/* Sticky full-viewport stage on desktop; static cutout editorial cover on compact mobile or reduced motion */}
      <div
        ref={stageRef}
        className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-aubergine-gleam md:sticky md:top-0 md:min-h-0 motion-reduce:md:relative [@media(max-height:500px)]:md:relative"
      >
        <div
          data-hero-stage-inner
          className="relative h-full w-full will-change-transform"
        >
          {/* Layer 1 (z-10): Continuous dark aubergine-gleam world + warm crown backlight + Stage 2 marquee & settled copy */}
          <div className="absolute inset-0 z-10 flex flex-col justify-between bg-aubergine-gleam">
            <div
              data-hero-crown-glow
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_74%_44%_at_50%_54%,rgba(156,107,47,0.24)_0%,rgba(99,48,79,0.52)_45%,rgba(48,23,40,0)_76%)] md:bg-[radial-gradient(ellipse_46%_40%_at_50%_42%,rgba(156,107,47,0.24)_0%,rgba(99,48,79,0.52)_45%,rgba(48,23,40,0)_76%)]"
            />

            {/* Autonomous continuous horizontal marquee bands revealed behind the centered Lando Norris window in Stage 2 */}
            <div
              data-hero-marquee-wrap
              aria-hidden="true"
              className="pointer-events-none relative my-auto hidden flex-col gap-3 overflow-hidden opacity-0 select-none md:flex motion-reduce:hidden [@media(max-height:500px)]:hidden"
            >
              <div className="overflow-hidden">
                <div
                  data-hero-marquee-left
                  className={`hero-marquee-left flex w-max will-change-transform whitespace-nowrap font-display text-[clamp(3.1rem,6.8vw,5.75rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-warm-ivory/90 ${
                    isMarqueeRunning ? "" : "hero-marquee-paused"
                  }`}
                >
                  <div className="flex shrink-0">
                    <span className="pr-8">{hero.marqueeTop[language]}</span>
                    <span className="pr-8">{hero.marqueeTop[language]}</span>
                  </div>
                  <div className="flex shrink-0">
                    <span className="pr-8">{hero.marqueeTop[language]}</span>
                    <span className="pr-8">{hero.marqueeTop[language]}</span>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden">
                <div
                  data-hero-marquee-right
                  className={`hero-marquee-right flex w-max will-change-transform whitespace-nowrap font-display text-[clamp(3.1rem,6.8vw,5.75rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-white-asparagus/30 ${
                    isMarqueeRunning ? "" : "hero-marquee-paused"
                  }`}
                >
                  <div className="flex shrink-0">
                    <span className="pr-8">{hero.marqueeBottom[language]}</span>
                    <span className="pr-8">{hero.marqueeBottom[language]}</span>
                  </div>
                  <div className="flex shrink-0">
                    <span className="pr-8">{hero.marqueeBottom[language]}</span>
                    <span className="pr-8">{hero.marqueeBottom[language]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Settled statement beneath the centered close-up face window (Stage 2 desktop scroll reveal) */}
            <div
              data-hero-settled
              className="invisible relative z-30 mx-auto hidden max-w-2xl flex-col items-center px-6 pb-8 text-center opacity-0 md:flex lg:pb-12 motion-reduce:hidden [@media(max-height:500px)]:hidden"
            >
              <p className="max-w-[52ch] text-base leading-relaxed text-warm-ivory/92 lg:text-lg">
                {hero.settledStatement[language]}
              </p>
            </div>
          </div>

          {/* Layer 2 (z-[15]): Stage 1 sculptural Syne display headline set behind Maria's sunlit hair crown */}
          <div
            data-hero-backdrop-headline
            className="pointer-events-none absolute inset-x-0 top-0 z-[15] flex justify-center px-5 pt-24 text-center sm:px-8 sm:pt-28 md:pt-[clamp(4.25rem,8.5svh,6rem)] lg:px-10 will-change-transform"
          >
            <h1 className="mx-auto max-w-[13.5ch] text-balance font-display text-[clamp(2.35rem,8.4vw,3.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-warm-ivory md:text-[clamp(3.25rem,5.8vw,5.25rem)]">
              {hero.headline[language]}
            </h1>
          </div>

          {/* Layer 3A (z-20, Desktop): Cutout garment glide -> Lando Norris sunlit face clip-path zoom */}
          <div
            data-hero-clip
            className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden will-change-[clip-path] md:block [clip-path:inset(0px_0px_0px_0px_round_0px)]"
          >
            <div
              data-hero-photo
              className="absolute top-0 left-[calc(50%-min(45.5%,34svh))] aspect-[2000/2984] w-[min(91%,68svh)] origin-top-left [transform:translateY(18svh)] will-change-transform"
            >
              {/* Original sunlit bokeh layer (hidden during Stage 1 cutout glide; crossfades in inside the Stage 2 clip rectangle) */}
              <Image
                data-hero-sunlit-bg
                src={hero.desktopImage}
                alt=""
                aria-hidden="true"
                fill
                preload
                sizes="(min-width: 768px) 75vw, 100vw"
                className="object-cover object-center opacity-0 will-change-[opacity]"
              />

              {/* Pixel-aligned 2000x2984 transparent cutout of Maria wearing the coral & gold AlmaRise D Reborn piece */}
              <Image
                data-hero-cutout
                src={hero.cutoutImage}
                alt={hero.cutoutImageAlt[language]}
                fill
                preload
                sizes="(min-width: 768px) 75vw, 100vw"
                className="object-cover object-center will-change-[opacity]"
              />
            </div>
          </div>

          {/* Layer 3B (z-20, Mobile): Static cutout editorial portrait anchored cleanly below the Syne headline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center overflow-hidden md:hidden">
            <div className="relative aspect-[2000/2984] w-[min(100vw,470px)] translate-y-[6%]">
              <Image
                src={hero.cutoutImage}
                alt={hero.cutoutImageAlt[language]}
                fill
                preload
                sizes="100vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Layer 4 (z-[25]): Feathered bottom scrim ensuring >= 7:1 contrast for the boxless scroll cue over coral fabric */}
          <div
            data-hero-bottom-scrim
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-36 bg-gradient-to-t from-aubergine-gleam/92 via-aubergine-gleam/48 to-transparent"
          />

          {/* Layer 5 (z-30): Boxless bottom scroll cue button */}
          <div
            data-hero-scroll-cue
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-5 pb-6 sm:pb-7 md:pb-8 will-change-transform"
          >
            <button
              type="button"
              onClick={handleScrollCueClick}
              className="pointer-events-auto inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 border-0 bg-transparent px-2 text-sm font-medium tracking-[0.02em] text-warm-ivory/90 transition-colors hover:text-warm-ivory"
            >
              <span>{hero.scrollCue[language]}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 3.25V12.75M8 12.75L4 8.75M8 12.75L12 8.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Layer 6 (z-40): Receding veil darkened smoothly while #lines glides up over this stage */}
          <div
            data-hero-exit-veil
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 hidden bg-aubergine-gleam opacity-0 md:block motion-reduce:hidden [@media(max-height:500px)]:hidden"
          />
        </div>
      </div>

      {/* Static editorial follow-up on compact mobile / reduced motion where sticky scroll reveal is omitted */}
      <div className="bg-aubergine-gleam px-5 py-14 text-center text-warm-ivory md:hidden motion-reduce:md:block [@media(max-height:500px)]:md:block">
        <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-warm-ivory/90">
          {hero.settledStatement[language]}
        </p>
      </div>
    </section>
  );
}
