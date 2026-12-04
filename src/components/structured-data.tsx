import type { SiteLanguage } from "@/data/coming-soon";
import { LEGAL_ENTITY } from "@/data/legal";
import { ALLOWED_SOCIAL_URLS } from "@/data/socials";
import { OG_IMAGE_PATH, SITE_NAME, SITE_URL, toAbsoluteUrl } from "@/lib/seo";

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const BRAND_DESCRIPTION: Record<SiteLanguage, string> = {
  en: "AlmaRise D Brand is the owned sustainable fashion and lifestyle label of KarmaRise D Global, crafting AlmaRise D Reborn saree garments, AlmaRise D Organic plant-based textiles, and AlmaRise D Home Decor in India for Spain and the rest of Europe.",
  es: "AlmaRise D Brand es la marca propia de moda sostenible y hogar de KarmaRise D Global, con prendas de sari AlmaRise D Reborn, tejidos vegetales AlmaRise D Organic y decoración textil AlmaRise D Home Decor confeccionados en la India para España y el resto de Europa.",
};

export interface SiteStructuredDataProps {
  language: SiteLanguage;
}

export function SiteStructuredData({ language }: SiteStructuredDataProps) {
  const inLanguage = language === "es" ? "es-ES" : "en-GB";
  const homeUrl = language === "es" ? toAbsoluteUrl("/es") : toAbsoluteUrl("/");
  const logoUrl = `${SITE_URL}/brand/almarise-d-brand-logo.png`;
  const ogImageUrl = `${SITE_URL}${OG_IMAGE_PATH}`;
  const description = BRAND_DESCRIPTION[language];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: LEGAL_ENTITY.legalName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: 723,
          height: 607,
        },
        image: ogImageUrl,
        description,
        email: LEGAL_ENTITY.primaryEmail,
        parentOrganization: {
          "@type": "Organization",
          name: LEGAL_ENTITY.parentBrand,
          legalName: LEGAL_ENTITY.legalName,
          url: LEGAL_ENTITY.parentUrl,
        },
        brand: {
          "@id": `${SITE_URL}/#brand`,
        },
        sameAs: ALLOWED_SOCIAL_URLS,
      },
      {
        "@type": "Brand",
        "@id": `${SITE_URL}/#brand`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: logoUrl,
        image: ogImageUrl,
        description,
        sameAs: ALLOWED_SOCIAL_URLS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: homeUrl,
        inLanguage,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export interface BreadcrumbJsonLdProps {
  items: readonly BreadcrumbItem[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: /^https?:\/\//i.test(entry.path)
        ? entry.path
        : toAbsoluteUrl(entry.path),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}
