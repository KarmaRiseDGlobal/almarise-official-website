import Link from "next/link";

import { LegalPageShell } from "@/components/legal-page-shell";
import type { SiteLanguage } from "@/data/coming-soon";
import {
  ENTITY_FACT_ROWS,
  LEGAL_ENTITY,
  OFFICIAL_EMAIL_GROUPS,
  OFFICIAL_SOCIAL_DIRECTORY,
  localizePath,
  type EntityFactRow,
} from "@/data/legal";

function renderFactValue(row: EntityFactRow, language: SiteLanguage) {
  const text = row.value[language];
  if (row.type === "code") {
    return (
      <span className="font-semibold tabular-nums text-aubergine-gleam">
        <bdi dir="ltr">{text}</bdi>
      </span>
    );
  }
  if (row.type === "date") {
    return <span className="tabular-nums text-muted-plum">{text}</span>;
  }
  if (row.type === "address") {
    return <address className="text-muted-plum not-italic">{text}</address>;
  }
  if (row.id === "legal-name") {
    return <span className="font-semibold text-aubergine-gleam">{text}</span>;
  }
  return <span className="text-muted-plum">{text}</span>;
}

export function LegalNoticeView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";

  return (
    <LegalPageShell
      language={language}
      currentRoute="/legal-notice"
      breadcrumbLabel={isEs ? "Aviso legal" : "Legal notice"}
      title={
        isEs ? "Aviso legal y datos societarios" : "Corporate and legal notice"
      }
      lead={
        isEs
          ? "Datos registrales e identificación legal de Karmarise Global LLP, titular de AlmaRise D Brand, publicados en cumplimiento de la Indian Limited Liability Partnership Act de 2008, la Indian Information Technology Act de 2000 y el artículo 10 de la Ley 34/2002 (LSSI-CE) de España."
          : "Statutory identification and registration disclosures for Karmarise Global LLP, operator of AlmaRise D Brand, published in compliance with the Indian Limited Liability Partnership Act, 2008, the Indian Information Technology Act, 2000, and Article 10 of Spain's Law 34/2002 (LSSI-CE)."
      }
    >
      {/* 1. Registered entity table */}
      <section
        id="entity-registration"
        className="bg-warm-ivory pb-16 sm:pb-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "1. Datos de la entidad jurídica registrada"
              : "1. Registered legal entity details"}
          </h2>

          <div className="mt-6 hidden overflow-hidden border border-warm-oat-line bg-warm-ivory md:block">
            <table className="w-full border-collapse text-start text-sm">
              <caption className="sr-only">
                {isEs
                  ? "Datos registrales y fiscales de Karmarise Global LLP"
                  : "Statutory registration and tax details for Karmarise Global LLP"}
              </caption>
              <tbody className="divide-y divide-warm-oat-line">
                {ENTITY_FACT_ROWS.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="w-[34%] bg-soft-parchment px-5 py-4 text-start align-top font-semibold text-aubergine-gleam"
                    >
                      {row.label[language]}
                    </th>
                    <td className="px-5 py-4 align-top leading-relaxed">
                      <span className="block max-w-[54ch]">
                        {renderFactValue(row, language)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="mt-6 grid divide-y divide-warm-oat-line border border-warm-oat-line bg-warm-ivory md:hidden">
            {ENTITY_FACT_ROWS.map((row) => (
              <div key={row.id} className="grid gap-1.5 px-4 py-4">
                <dt className="text-xs font-semibold tracking-[0.04em] text-aubergine-gleam uppercase">
                  {row.label[language]}
                </dt>
                <dd className="text-sm leading-relaxed">
                  {renderFactValue(row, language)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Management & representation */}
      <section
        id="governance"
        className="bg-soft-parchment py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "2. Dirección, representación y estructura operativa"
              : "2. Management, representation, and operational structure"}
          </h2>
          <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
            {isEs
              ? "Todos los pedidos futuros, acuerdos comerciales, ventas mayoristas B2B y facturas de AlmaRise D Brand son emitidos y suscritos por Karmarise Global LLP como única entidad jurídica contratante:"
              : "All commercial agreements, wholesale B2B orders, retail sales, and invoices for AlmaRise D Brand are issued and executed by Karmarise Global LLP as the sole legal contracting entity:"}
          </p>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <article className="grid content-start gap-2.5">
              <h3 className="text-balance font-display text-xl font-medium leading-[1.3] tracking-[-0.01em] text-aubergine-gleam">
                {isEs
                  ? "Shirish · Socio director y responsable de reclamaciones"
                  : "Shirish · Designated Partner and Grievance Officer"}
              </h3>
              <p className="text-pretty text-sm font-medium text-pickled-beet">
                {isEs
                  ? "India · Representación legal y operaciones en producción"
                  : "India · Legal representation and production operations"}
              </p>
              <p className="max-w-[54ch] text-pretty text-sm leading-relaxed text-muted-plum">
                {isEs
                  ? "Abogado colegiado en el Bar Council de la India. Supervisa el cumplimiento societario de Karmarise Global LLP, los contratos escritos con proveedores y la verificación presencial de las unidades de producción en la India."
                  : "Registered Bar Council advocate in India. Oversees statutory governance of Karmarise Global LLP, supplier contracts, and in-person verification of production units across India."}
              </p>
              <p className="text-pretty text-sm text-aubergine-gleam">
                {isEs ? "Teléfono: " : "Phone: "}
                <a
                  href={LEGAL_ENTITY.phoneIndiaHref}
                  className="inline-flex min-h-[44px] items-center font-semibold tabular-nums underline underline-offset-4 hover:text-pickled-beet"
                >
                  <bdi dir="ltr">{LEGAL_ENTITY.phoneIndia}</bdi>
                </a>
              </p>
            </article>

            <article className="grid content-start gap-2.5">
              <h3 className="text-balance font-display text-xl font-medium leading-[1.3] tracking-[-0.01em] text-aubergine-gleam">
                {isEs
                  ? "Alma · Cofundadora y operaciones en Europa"
                  : "Alma · Co-Founder and European operations"}
              </h3>
              <p className="text-pretty text-sm font-medium text-pickled-beet">
                {isEs
                  ? "España y el resto de Europa · Clientas y comercios"
                  : "Spain and the rest of Europe · Shoppers and boutiques"}
              </p>
              <p className="max-w-[54ch] text-pretty text-sm leading-relaxed text-muted-plum">
                {isEs
                  ? "Dirige la relación con clientas y comercios independientes en España y el resto de Europa, el diseño de las colecciones de AlmaRise D Brand y la coordinación entre España y la India en español, inglés y portugués."
                  : "Leads shopper and independent boutique relations across Spain and the rest of Europe, AlmaRise D Brand collection development, and coordination between Spain and India in Spanish, English, and Portuguese."}
              </p>
              <p className="text-pretty text-sm text-aubergine-gleam">
                {isEs ? "Teléfono: " : "Phone: "}
                <a
                  href={LEGAL_ENTITY.phoneSpainHref}
                  className="inline-flex min-h-[44px] items-center font-semibold tabular-nums underline underline-offset-4 hover:text-pickled-beet"
                >
                  <bdi dir="ltr">{LEGAL_ENTITY.phoneSpain}</bdi>
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Official emails & 4. Official socials */}
      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-16 px-5 sm:px-8">
          <div id="official-emails" className="grid gap-6">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "3. Directorio de correos oficiales"
                : "3. Official email directory"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Todas las comunicaciones electrónicas oficiales de Karmarise Global LLP y AlmaRise D Brand proceden exclusivamente del dominio @karmarisedglobal.com:"
                : "All official electronic communications from Karmarise Global LLP and AlmaRise D Brand originate exclusively from the @karmarisedglobal.com domain:"}
            </p>

            <div className="grid gap-10">
              {OFFICIAL_EMAIL_GROUPS.map((group) => (
                <div key={group.id} className="grid gap-3">
                  <h3 className="text-balance font-display text-xl font-medium leading-[1.3] tracking-[-0.01em] text-aubergine-gleam">
                    {group.heading[language]}
                  </h3>
                  <dl className="grid gap-2 text-sm">
                    {group.items.map((item) => (
                      <div
                        key={item.email}
                        className="grid gap-1 sm:grid-cols-12 sm:items-center sm:gap-4"
                      >
                        <dt className="font-semibold text-aubergine-gleam sm:col-span-5">
                          <a
                            href={`mailto:${item.email}`}
                            className="inline-flex min-h-[44px] items-center break-all underline underline-offset-4 hover:text-pickled-beet"
                          >
                            <bdi dir="ltr">{item.email}</bdi>
                          </a>
                        </dt>
                        <dd className="text-muted-plum sm:col-span-7">
                          {item.department[language]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div id="official-socials" className="grid gap-5">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "4. Canales sociales oficiales"
                : "4. Official social channels"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Karmarise Global LLP únicamente mantiene presencia oficial en los perfiles verificados de Instagram y LinkedIn indicados a continuación. Ninguna otra cuenta está autorizada para actuar en nombre de AlmaRise D Brand o KarmaRise D Global."
                : "Karmarise Global LLP maintains official public profiles strictly on the verified Instagram and LinkedIn channels listed below. No other account is authorized to represent AlmaRise D Brand or KarmaRise D Global."}
            </p>

            <ul className="grid list-none gap-2 p-0 text-sm">
              {OFFICIAL_SOCIAL_DIRECTORY.map((profile) => (
                <li
                  key={profile.id}
                  className="grid gap-0.5 text-pretty sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <div className="sm:col-span-5">
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                    >
                      {profile.label[language]}
                    </a>
                  </div>
                  <p className="text-pretty text-muted-plum sm:col-span-7">
                    {profile.note[language]}
                  </p>
                </li>
              ))}
            </ul>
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
              href={localizePath("/cookie-policy", language)}
              className="inline-flex min-h-[44px] items-center font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
            >
              {isEs ? "Ver política de cookies" : "View cookie policy"}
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
