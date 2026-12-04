import type { MetadataRoute } from "next";

import { buildLanguageAlternates, toAbsoluteUrl } from "@/lib/seo";

const LAST_MODIFIED = "2026-12-04";

interface SitemapRouteConfig {
  readonly route: string;
  readonly changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  readonly priority: number;
}

const SITEMAP_ROUTES: readonly SitemapRouteConfig[] = [
  { route: "/", changeFrequency: "weekly", priority: 1 },
  { route: "/about", changeFrequency: "monthly", priority: 0.8 },
  { route: "/karmarise", changeFrequency: "monthly", priority: 0.8 },
  { route: "/legal-notice", changeFrequency: "yearly", priority: 0.4 },
  { route: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { route: "/cookie-policy", changeFrequency: "yearly", priority: 0.4 },
  { route: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.flatMap(({ route, changeFrequency, priority }) => {
    const languages = buildLanguageAlternates(route);
    const enPath = route;
    const esPath = route === "/" ? "/es" : `/es${route}`;

    return [
      {
        url: toAbsoluteUrl(enPath),
        lastModified: LAST_MODIFIED,
        changeFrequency,
        priority,
        alternates: {
          languages,
        },
      },
      {
        url: toAbsoluteUrl(esPath),
        lastModified: LAST_MODIFIED,
        changeFrequency,
        priority,
        alternates: {
          languages,
        },
      },
    ];
  });
}
