import Link from "next/link";

import { LegalPageShell } from "@/components/legal-page-shell";
import type { SiteLanguage } from "@/data/coming-soon";
import { LEGAL_DATES, LEGAL_ENTITY, localizePath } from "@/data/legal";

export function TermsView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";

  return (
    <LegalPageShell
      language={language}
      currentRoute="/terms"
      breadcrumbLabel={isEs ? "Condiciones de uso" : "Website terms"}
      title={
        isEs ? "Condiciones de uso del sitio web" : "Website terms"
      }
      lead={
        isEs
          ? "Estas Condiciones regulan el acceso y uso del sitio web de AlmaRise D Brand, la lista de aviso de lanzamiento y la propiedad de los activos de marca operados por Karmarise Global LLP."
          : "These Website Terms govern access to and use of the AlmaRise D Brand website, launch early-list sign-ups, and brand assets operated by Karmarise Global LLP."
      }
    >
      {/* 1. Operator & 2. Preview scope */}
      <section className="bg-warm-ivory pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-4xl gap-14 px-5 sm:px-8">
          <div id="operator" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "1. Entidad titular y ámbito societario"
                : "1. Legal operator and entity scope"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs ? (
                <>
                  Este sitio web es titularidad y está operado por{" "}
                  <strong className="text-aubergine-gleam">
                    {LEGAL_ENTITY.legalName}
                  </strong>{" "}
                  (LLPIN: <bdi dir="ltr">{LEGAL_ENTITY.llpin}</bdi> · GSTIN:{" "}
                  <bdi dir="ltr">{LEGAL_ENTITY.gstin}</bdi>), una Limited
                  Liability Partnership constituida conforme a las leyes de la
                  India el {LEGAL_DATES.effective.es} con domicilio social en{" "}
                  {LEGAL_ENTITY.registeredOffice}.{" "}
                  <strong className="text-aubergine-gleam">
                    AlmaRise D Brand
                  </strong>{" "}
                  (integrada por AlmaRise D Reborn, AlmaRise D Organic y
                  AlmaRise D Home Decor) es la marca de moda y estilo de vida
                  propiedad de Karmarise Global LLP, empresa matriz de{" "}
                  <strong className="text-aubergine-gleam">
                    KarmaRise D Global
                  </strong>
                  . Los datos registrales completos constan en el{" "}
                  <Link
                    href={localizePath("/legal-notice", language)}
                    className="font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    Aviso legal
                  </Link>
                  .
                </>
              ) : (
                <>
                  This website is owned and operated by{" "}
                  <strong className="text-aubergine-gleam">
                    {LEGAL_ENTITY.legalName}
                  </strong>{" "}
                  (LLPIN: <bdi dir="ltr">{LEGAL_ENTITY.llpin}</bdi> · GSTIN:{" "}
                  <bdi dir="ltr">{LEGAL_ENTITY.gstin}</bdi>), a Limited
                  Liability Partnership incorporated under the laws of India on{" "}
                  {LEGAL_DATES.effective.en} with its registered office at{" "}
                  {LEGAL_ENTITY.registeredOffice}.{" "}
                  <strong className="text-aubergine-gleam">
                    AlmaRise D Brand
                  </strong>{" "}
                  (spanning AlmaRise D Reborn, AlmaRise D Organic, and
                  AlmaRise D Home Decor) is the fashion and lifestyle label
                  owned by Karmarise Global LLP, operator of parent brand{" "}
                  <strong className="text-aubergine-gleam">
                    KarmaRise D Global
                  </strong>
                  . Full statutory disclosures are published on our{" "}
                  <Link
                    href={localizePath("/legal-notice", language)}
                    className="font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    Legal notice
                  </Link>{" "}
                  page.
                </>
              )}
            </p>
          </div>

          <div id="preview-scope" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "2. Carácter informativo y futuro comercio electrónico"
                : "2. Preview scope and future commercial terms"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Las fotografías de colecciones, descripciones de líneas y formularios de aviso anticipado publicados en esta fase de prelanzamiento tienen carácter informativo y no constituyen una oferta de compraventa vinculante ni reserva de existencias. Las condiciones específicas de compra, envío, devoluciones, garantía legal en España y el resto de la Unión Europea y condiciones mayoristas B2B se publicarán antes de la apertura de ventas."
                : "Collection photography, line descriptions, and launch early-list forms published during this preview phase are informational only and do not constitute a binding offer for sale or stock reservation. Full retail purchase, shipping, return, statutory EU consumer warranty, and B2B wholesale terms will be published prior to checkout opening."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Brand ownership */}
      <section id="ownership" className="bg-soft-parchment py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-4 px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "3. Propiedad del sitio web, marcas y fotografías"
              : "3. Website, brand, and photography ownership"}
          </h2>
          <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
            {isEs
              ? "Salvo que se indique lo contrario, Karmarise Global LLP es titular de todos los derechos sobre este sitio web, el nombre y logotipo de AlmaRise D Brand (incluidas AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor), el nombre y logotipo de KarmaRise D Global, así como todas las fotografías editoriales, diseños y textos publicados. Queda prohibida su reproducción o uso comercial sin autorización previa por escrito."
              : "Unless otherwise stated, Karmarise Global LLP owns all rights, title, and interest in this website, the AlmaRise D Brand name and logo (including AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor), the KarmaRise D Global name and logo, and all published editorial photography, designs, and text. Commercial reproduction without prior written consent is prohibited."}
          </p>
        </div>
      </section>

      {/* 4. Governing law & 5. Contact */}
      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-14 px-5 sm:px-8">
          <div id="governing-law" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "4. Legislación aplicable y jurisdicción"
                : "4. Governing law and jurisdiction"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Estas Condiciones de uso se rigen por las leyes de la India, sin perjuicio de los derechos imperativos de protección de consumidores y de datos personales que correspondan a los visitantes en España y el resto de la Unión Europea en su país de residencia. Los tribunales competentes de Thane y Mumbai (Maharashtra, India) tendrán jurisdicción sobre controversias no contractuales derivadas del sitio web, salvo norma imperativa aplicable a consumidores en la Unión Europea."
                : "These Website Terms and any non-contractual dispute arising from the use of this website are governed by the laws of India, without prejudice to mandatory consumer or data-protection rights applicable to visitors in Spain and the rest of the European Union. Competent courts in Thane and Mumbai, Maharashtra, India hold jurisdiction over website disputes, subject to mandatory EU consumer jurisdiction rules where applicable."}
            </p>
          </div>

          <div id="contact" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "5. Contacto para cuestiones legales y comerciales"
                : "5. Contact for legal, trade, and billing questions"}
            </h2>
            <dl className="grid gap-3 text-sm">
              <div className="grid gap-1 sm:grid-cols-12 sm:items-center sm:gap-4">
                <dt className="font-semibold text-aubergine-gleam sm:col-span-4">
                  {isEs ? "Legal y soporte" : "Legal and support"}
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href={`mailto:${LEGAL_ENTITY.supportEmail}`}
                    className="inline-flex min-h-[44px] items-center text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.supportEmail}</bdi>
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-12 sm:items-center sm:gap-4">
                <dt className="font-semibold text-aubergine-gleam sm:col-span-4">
                  {isEs
                    ? "Clientas y comercios B2B"
                    : "Shopper and boutique (B2B) enquiries"}
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                    className="inline-flex min-h-[44px] items-center text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-12 sm:items-center sm:gap-4">
                <dt className="font-semibold text-aubergine-gleam sm:col-span-4">
                  {isEs ? "Facturación y GST" : "Billing and GST"}
                </dt>
                <dd className="sm:col-span-8">
                  <a
                    href={`mailto:${LEGAL_ENTITY.accountsEmail}`}
                    className="inline-flex min-h-[44px] items-center text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.accountsEmail}</bdi>
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <dt className="font-semibold text-aubergine-gleam sm:col-span-4">
                  {isEs ? "Domicilio social" : "Registered office"}
                </dt>
                <dd className="sm:col-span-8">
                  <address className="text-muted-plum not-italic">
                    {LEGAL_ENTITY.legalName}, {LEGAL_ENTITY.registeredOffice}
                  </address>
                </dd>
              </div>
            </dl>
          </div>

          <nav
            aria-label={isEs ? "Otros documentos legales" : "Related legal pages"}
            className="flex flex-wrap gap-x-6 gap-y-2 border-t border-warm-oat-line pt-6 text-sm"
          >
            <Link
              href={localizePath("/legal-notice", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver aviso legal" : "View legal notice"}
            </Link>
            <Link
              href={localizePath("/privacy-policy", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver política de privacidad" : "View privacy policy"}
            </Link>
            <Link
              href={localizePath("/cookie-policy", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver política de cookies" : "View cookie policy"}
            </Link>
          </nav>
        </div>
      </section>
    </LegalPageShell>
  );
}
