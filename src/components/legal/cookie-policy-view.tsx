import { Fragment } from "react";
import Link from "next/link";

import { LegalPageShell } from "@/components/legal-page-shell";
import type { SiteLanguage } from "@/data/coming-soon";
import {
  ALMARISE_COOKIE_INVENTORY,
  BROWSER_GUIDES,
  LEGAL_ENTITY,
  localizePath,
} from "@/data/legal";

export function CookiePolicyView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";

  return (
    <LegalPageShell
      language={language}
      currentRoute="/cookie-policy"
      breadcrumbLabel={isEs ? "Política de cookies" : "Cookie policy"}
      title={isEs ? "Política de cookies" : "Cookie policy"}
      lead={
        isEs
          ? "En cumplimiento del artículo 22.2 de la Ley 34/2002 (LSSI-CE), el Reglamento General de Protección de Datos (RGPD) y la legislación aplicable en la India, esta página detalla el uso de cookies y almacenamiento técnico en el sitio web de AlmaRise D Brand."
          : "In compliance with Article 22.2 of Spain's Law 34/2002 (LSSI-CE), European Union data protection regulations, and applicable Indian law, this page explains how cookies and technical storage are handled on the AlmaRise D Brand website."
      }
    >
      {/* 1. Zero tracking stance */}
      <section id="overview" className="bg-warm-ivory pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-4xl gap-4 px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "1. Uso actual de cookies en AlmaRise D Brand"
              : "1. Current cookie usage on AlmaRise D Brand"}
          </h2>
          <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
            {isEs
              ? "En esta fase de lanzamiento, el sitio web de AlmaRise D Brand no instala cookies publicitarias, rastreadores entre sitios ni cookies analíticas de terceros. La navegación entre inglés y español se gestiona directamente mediante rutas URL (/ y /es) sin necesidad de rastreo."
              : "During this launch preview phase, the AlmaRise D Brand website does not set behavioural advertising cookies, cross-site trackers, or third-party analytics cookies. Switching between English and Spanish operates directly via URL routes (/ and /es) without tracking."}
          </p>
        </div>
      </section>

      {/* 2. Technical inventory */}
      <section id="inventory" className="bg-soft-parchment py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-6 px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "2. Resumen técnico (LSSI-CE y AEPD)"
              : "2. Technical storage summary (LSSI-CE and AEPD)"}
          </h2>

          <div className="hidden overflow-hidden border border-warm-oat-line bg-warm-ivory md:block">
            <table className="w-full border-collapse text-start text-sm">
              <caption className="sr-only">
                {isEs
                  ? "Resumen técnico de almacenamiento y cookies en AlmaRise D Brand"
                  : "Technical summary of storage and cookies on AlmaRise D Brand"}
              </caption>
              <thead className="bg-white-asparagus/65 text-xs tracking-[0.04em] text-aubergine-gleam uppercase">
                <tr>
                  <th scope="col" className="w-[22%] px-4 py-3.5 text-start font-semibold">
                    {isEs ? "Elemento" : "Item"}
                  </th>
                  <th scope="col" className="w-[18%] px-4 py-3.5 text-start font-semibold">
                    {isEs ? "Tipo" : "Type"}
                  </th>
                  <th scope="col" className="w-[30%] px-4 py-3.5 text-start font-semibold">
                    {isEs ? "Finalidad" : "Purpose"}
                  </th>
                  <th scope="col" className="w-[14%] px-4 py-3.5 text-start font-semibold">
                    {isEs ? "Duración" : "Duration"}
                  </th>
                  <th scope="col" className="w-[16%] px-4 py-3.5 text-start font-semibold">
                    {isEs ? "Categoría" : "Category"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-oat-line">
                {ALMARISE_COOKIE_INVENTORY.map((item) => (
                  <tr key={item.id}>
                    <th
                      scope="row"
                      className="px-4 py-4 text-start align-top font-semibold text-aubergine-gleam"
                    >
                      {item.name[language]}
                    </th>
                    <td className="px-4 py-4 align-top text-muted-plum">
                      {item.storageType[language]}
                    </td>
                    <td className="px-4 py-4 align-top leading-relaxed text-muted-plum">
                      {item.purpose[language]}
                    </td>
                    <td className="px-4 py-4 align-top text-muted-plum">
                      {item.duration[language]}
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="inline-flex items-center rounded-full bg-sage-mist px-3 py-1 text-xs font-semibold text-pine-grove">
                        {item.category[language]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="grid divide-y divide-warm-oat-line border border-warm-oat-line bg-warm-ivory md:hidden">
            {ALMARISE_COOKIE_INVENTORY.map((item) => (
              <div key={item.id} className="grid gap-2 px-4 py-4 text-sm">
                <dt className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-aubergine-gleam">
                    {item.name[language]}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-sage-mist px-2.5 py-0.5 text-xs font-semibold text-pine-grove">
                    {item.category[language]}
                  </span>
                </dt>
                <dd className="grid gap-1 text-muted-plum">
                  <p className="text-pretty">{item.purpose[language]}</p>
                  <p className="text-pretty">
                    <strong className="text-aubergine-gleam">
                      {isEs ? "Tipo: " : "Type: "}
                    </strong>
                    {item.storageType[language]} ·{" "}
                    <strong className="text-aubergine-gleam">
                      {isEs ? "Duración: " : "Duration: "}
                    </strong>
                    {item.duration[language]}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Browser settings & 4. Updates */}
      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-14 px-5 sm:px-8">
          <div id="browser-settings" className="grid gap-5">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "3. Cómo gestionar o eliminar cookies en su navegador"
                : "3. How to manage or delete cookies in your browser"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Usted puede permitir, bloquear o eliminar en cualquier momento las cookies y datos de sitios web desde la configuración de su navegador:"
                : "You may allow, block, or delete cookies and site data at any time through your browser settings:"}
            </p>
            <dl className="grid gap-5 text-sm sm:grid-cols-2">
              {BROWSER_GUIDES.map((guide) => (
                <div key={guide.browser} className="grid content-start gap-1">
                  <dt className="font-semibold text-aubergine-gleam">
                    {guide.browser}
                  </dt>
                  <dd className="text-muted-plum">
                    {guide.steps[language].map((step, index) => (
                      <Fragment key={step}>
                        {index > 0 ? (
                          <span aria-hidden="true" className="mx-1.5 text-pickled-beet">
                            ›
                          </span>
                        ) : null}
                        <span>{step}</span>
                      </Fragment>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="updates" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs ? "4. Actualizaciones y contacto" : "4. Updates and contact"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Cuando se active la tienda online completa de AlmaRise D Brand, actualizaremos esta Política de cookies antes de incorporar cualquier cookie de carrito, pago o preferencia opcional. Si tiene cualquier duda, escríbanos a:"
                : "When full e-commerce checkout launches on AlmaRise D Brand, we will update this Cookie Policy before introducing any basket, payment, or optional preference cookies. If you have questions, write to:"}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
              <a
                href={`mailto:${LEGAL_ENTITY.supportEmail}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
              >
                <bdi dir="ltr">{LEGAL_ENTITY.supportEmail}</bdi>
              </a>
              <a
                href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
              >
                <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
              </a>
            </div>
          </div>

          <nav
            aria-label={isEs ? "Otros documentos legales" : "Related legal pages"}
            className="flex flex-wrap gap-x-6 gap-y-2 border-t border-warm-oat-line pt-6 text-sm"
          >
            <Link
              href={localizePath("/privacy-policy", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver política de privacidad" : "View privacy policy"}
            </Link>
            <Link
              href={localizePath("/legal-notice", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver aviso legal" : "View legal notice"}
            </Link>
            <Link
              href={localizePath("/terms", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver condiciones de uso" : "View website terms"}
            </Link>
          </nav>
        </div>
      </section>
    </LegalPageShell>
  );
}
