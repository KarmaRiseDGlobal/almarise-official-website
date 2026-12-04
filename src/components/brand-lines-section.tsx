import { memo } from "react";
import Image from "next/image";

import {
  COMING_SOON_COPY,
  type BrandLine,
  type BrandLineSurface,
  type SiteLanguage,
} from "@/data/coming-soon";

const SURFACE_BG_CLASS: Record<BrandLineSurface, string> = {
  "warm-ivory": "bg-warm-ivory",
  "soft-parchment": "bg-soft-parchment",
};

function getImagePresentation(line: BrandLine): {
  sizes: string;
  frameClassName: string;
} {
  switch (line.id) {
    case "almarise-d-reborn":
      return {
        sizes: "(min-width: 1280px) 680px, (min-width: 768px) 56vw, 92vw",
        frameClassName: "w-full bg-warm-oat-line/45",
      };
    case "almarise-d-organic":
      return {
        sizes: "(min-width: 1024px) 420px, (min-width: 768px) 40vw, 360px",
        frameClassName:
          "w-full max-w-[360px] bg-warm-oat-line/45 sm:max-w-[400px] lg:max-w-[420px]",
      };
    case "almarise-d-home-decor":
      return {
        sizes: "(min-width: 1280px) 560px, (min-width: 768px) 48vw, 92vw",
        frameClassName:
          "w-full max-w-[560px] bg-warm-oat-line/45 md:ms-auto",
      };
  }
}

interface BrandLinesSectionProps {
  language: SiteLanguage;
}

export const BrandLinesSection = memo(function BrandLinesSection({
  language,
}: BrandLinesSectionProps) {
  const copy = COMING_SOON_COPY.lines;

  return (
    <section
      id="lines"
      data-nav-surface="warm-ivory"
      aria-labelledby="lines-heading"
      className="relative z-20 bg-warm-ivory text-aubergine-gleam md:-mt-[100svh] motion-reduce:md:mt-0 [@media(max-height:500px)]:md:mt-0"
    >
      {copy.items.map((line, index) => {
        const isFirst = index === 0;
        const isMediaStart = line.mediaSide === "start";
        const { sizes, frameClassName } = getImagePresentation(line);

        const copyBlock = (
          <div
            className={
              isMediaStart
                ? "md:col-span-7 md:ps-4 lg:ps-8"
                : "md:col-span-5"
            }
          >
            <h3 className="text-balance font-display text-2xl font-semibold leading-[1.18] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl lg:text-4xl">
              {line.name}
            </h3>
            <p className="mt-4 max-w-[48ch] text-pretty text-base leading-relaxed text-muted-plum sm:text-lg">
              {line.summary[language]}
            </p>
          </div>
        );

        const mediaBlock = (
          <div className={isMediaStart ? "md:col-span-5" : "md:col-span-7"}>
            <div className={frameClassName}>
              <Image
                src={line.image.src}
                alt={line.alt[language]}
                width={line.image.width}
                height={line.image.height}
                preload={isFirst}
                sizes={sizes}
                className="block h-auto w-full"
              />
            </div>
          </div>
        );

        return (
          <article
            key={line.id}
            data-nav-surface={line.surface}
            className={`${SURFACE_BG_CLASS[line.surface]} ${
              isFirst
                ? "pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
                : "py-16 sm:py-24 lg:py-28"
            }`}
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              {isFirst ? (
                <h2
                  id="lines-heading"
                  className="mb-12 max-w-[18ch] text-balance font-display text-3xl font-semibold leading-[1.16] tracking-[-0.02em] text-aubergine-gleam sm:mb-16 sm:text-4xl lg:mb-20 lg:text-5xl"
                >
                  {copy.heading[language]}
                </h2>
              ) : null}

              <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
                {isMediaStart ? (
                  <>
                    {mediaBlock}
                    {copyBlock}
                  </>
                ) : (
                  <>
                    {copyBlock}
                    {mediaBlock}
                  </>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
});
