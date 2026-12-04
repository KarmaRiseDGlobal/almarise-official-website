import type { Metadata } from "next";

import type { SiteLanguage } from "@/data/coming-soon";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://almarisedbrand.com";

export const SITE_NAME = "AlmaRise D Brand";
export const OG_IMAGE_PATH = "/brand/og-image.jpg";

const OG_IMAGE_ALT: Record<SiteLanguage, string> = {
  en: "Woman wearing a coral and gold embroidered Indian saree garment by AlmaRise D Brand",
  es: "Mujer con una prenda de sari indio coral con bordado dorado de AlmaRise D Brand",
};

export function normalizeBaseRoute(route: string): string {
  const trimmed = route.trim();
  if (!trimmed || trimmed === "/" || trimmed === "/es" || trimmed === "/es/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const clean = withLeadingSlash.replace(/\/+$/, "") || "/";

  if (clean === "/es") {
    return "/";
  }

  if (clean.startsWith("/es/")) {
    return clean.slice(3) || "/";
  }

  return clean;
}

export function toAbsoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const normalized = clean === "/" ? "/" : clean.replace(/\/+$/, "");
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function buildLanguageAlternates(route: string) {
  const baseRoute = normalizeBaseRoute(route);
  const enUrl = toAbsoluteUrl(baseRoute);
  const esUrl = toAbsoluteUrl(baseRoute === "/" ? "/es" : `/es${baseRoute}`);

  return {
    "en-GB": enUrl,
    "es-ES": esUrl,
    "x-default": enUrl,
  } as const;
}

export interface BuildPageMetadataOptions {
  title: string;
  description: string;
  route: string;
  language: SiteLanguage;
}

export function buildPageMetadata({
  title,
  description,
  route,
  language,
}: BuildPageMetadataOptions): Metadata {
  const languages = buildLanguageAlternates(route);
  const canonicalUrl =
    language === "es" ? languages["es-ES"] : languages["en-GB"];
  const ogAlt = OG_IMAGE_ALT[language];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: language === "es" ? "es_ES" : "en_GB",
      alternateLocale: language === "es" ? ["en_GB"] : ["es_ES"],
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_PATH],
    },
  };
}
