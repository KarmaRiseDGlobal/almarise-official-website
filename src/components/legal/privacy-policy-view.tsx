import Link from "next/link";

import { LegalPageShell } from "@/components/legal-page-shell";
import type { SiteLanguage } from "@/data/coming-soon";
import {
  ALMARISE_DATA_PROCESSORS,
  LEGAL_ENTITY,
  localizePath,
} from "@/data/legal";

export function PrivacyPolicyView({ language }: { language: SiteLanguage }) {
  const isEs = language === "es";

  return (
    <LegalPageShell
      language={language}
      currentRoute="/privacy-policy"
      breadcrumbLabel={isEs ? "Política de privacidad" : "Privacy policy"}
      title={isEs ? "Política de privacidad" : "Privacy policy"}
      lead={
        isEs
          ? "Esta Política de privacidad explica cómo Karmarise Global LLP, entidad titular de AlmaRise D Brand y KarmaRise D Global, recoge, utiliza, transfiere y protege los datos personales que usted comparte a través de este sitio web."
          : "This Privacy Policy explains how Karmarise Global LLP, operator of AlmaRise D Brand and parent brand KarmaRise D Global, collects, uses, transfers, and safeguards personal information shared through this website."
      }
    >
      {/* 1. Data controller */}
      <section id="controller" className="bg-warm-ivory pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-4xl gap-6 px-5 sm:px-8">
          <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
            {isEs
              ? "1. Entidad responsable del tratamiento"
              : "1. Responsible entity (Data Controller)"}
          </h2>
          <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
            {isEs
              ? "De conformidad con el Reglamento General de Protección de Datos de la Unión Europea (RGPD), la Ley Orgánica 3/2018 de España (LOPDGDD) y la Ley de Protección de Datos Personales Digitales de la India de 2023 (DPDP Act), la entidad responsable del tratamiento es:"
              : "In accordance with the European Union General Data Protection Regulation (GDPR), Spain's Organic Law 3/2018 (LOPDGDD), and India's Digital Personal Data Protection Act, 2023 (DPDP Act), the responsible Data Controller is:"}
          </p>

          <dl className="grid gap-6 text-sm sm:grid-cols-2">
            <div className="grid content-start gap-1">
              <dt className="text-xs font-semibold tracking-[0.04em] text-pickled-beet uppercase">
                {isEs ? "Denominación social" : "Legal entity name"}
              </dt>
              <dd className="font-semibold text-aubergine-gleam">
                {isEs
                  ? "Karmarise Global LLP (operando AlmaRise D Brand y KarmaRise D Global)"
                  : "Karmarise Global LLP (operating AlmaRise D Brand and KarmaRise D Global)"}
              </dd>
            </div>

            <div className="grid content-start gap-1">
              <dt className="text-xs font-semibold tracking-[0.04em] text-pickled-beet uppercase">
                {isEs
                  ? "Registro (LLPIN y GSTIN)"
                  : "Registration (LLPIN and GSTIN)"}
              </dt>
              <dd className="tabular-nums text-muted-plum">
                LLPIN{" "}
                <strong className="text-aubergine-gleam">
                  <bdi dir="ltr">{LEGAL_ENTITY.llpin}</bdi>
                </strong>{" "}
                · GSTIN{" "}
                <strong className="text-aubergine-gleam">
                  <bdi dir="ltr">{LEGAL_ENTITY.gstin}</bdi>
                </strong>
              </dd>
            </div>

            <div className="grid content-start gap-1 sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.04em] text-pickled-beet uppercase">
                {isEs ? "Domicilio social" : "Registered office"}
              </dt>
              <dd>
                <address className="text-muted-plum not-italic">
                  {LEGAL_ENTITY.registeredOffice}
                </address>
              </dd>
            </div>

            <div className="grid content-start gap-2 sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.04em] text-pickled-beet uppercase">
                {isEs
                  ? "Contacto de privacidad y reclamaciones"
                  : "Privacy and Grievance Contact"}
              </dt>
              <dd className="grid gap-2 text-muted-plum">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-semibold text-aubergine-gleam">
                    {isEs
                      ? "Shirish (socio director y responsable de reclamaciones)"
                      : "Shirish (Designated Partner and Grievance Officer)"}
                  </span>
                  <a
                    href={`mailto:${LEGAL_ENTITY.supportEmail}`}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.supportEmail}</bdi>
                  </a>
                  <a
                    href={LEGAL_ENTITY.phoneIndiaHref}
                    className="inline-flex min-h-[44px] items-center tabular-nums underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.phoneIndia}</bdi>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-semibold text-aubergine-gleam">
                    {isEs
                      ? "Contacto en España y el resto de Europa: Alma"
                      : "Contact in Spain and the rest of Europe: Alma"}
                  </span>
                  <a
                    href={`mailto:${LEGAL_ENTITY.primaryEmail}`}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.primaryEmail}</bdi>
                  </a>
                  <a
                    href={LEGAL_ENTITY.phoneSpainHref}
                    className="inline-flex min-h-[44px] items-center tabular-nums underline underline-offset-4 hover:text-pickled-beet"
                  >
                    <bdi dir="ltr">{LEGAL_ENTITY.phoneSpain}</bdi>
                  </a>
                </div>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Information collected & 3. Processors */}
      <section className="bg-soft-parchment py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-16 px-5 sm:px-8">
          <div id="data-collected" className="grid gap-5">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "2. Datos que recogemos, finalidades y bases jurídicas"
                : "2. Information we collect, purposes, and lawful bases"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Recogemos únicamente la información que usted nos facilite voluntariamente, junto con los datos técnicos estrictamente necesarios para servir y proteger este sitio web:"
                : "We collect only the information you voluntarily provide, alongside the technical data strictly necessary to serve and protect this website:"}
            </p>

            <ul className="grid max-w-[54ch] gap-4 pl-5 text-base leading-relaxed text-muted-plum">
              <li className="text-pretty">
                <strong className="text-aubergine-gleam">
                  {isEs
                    ? "Lista de aviso de lanzamiento (B2C y B2B):"
                    : "Launch early-list sign-up (B2C and B2B):"}
                </strong>{" "}
                {isEs
                  ? "Su dirección de correo electrónico, el tipo de interés seleccionado (uso personal o tienda/comercio) y, en el caso de comercios, el nombre opcional de la tienda o empresa. Se utiliza únicamente para avisarle de la apertura de AlmaRise D Brand o responder a consultas mayoristas. Base jurídica: su consentimiento expreso (art. 6.1.a RGPD) o medidas precontractuales solicitadas por usted (art. 6.1.b RGPD)."
                  : "Your email address, chosen interest track (personal wardrobe or boutique/wholesale), and optional shop or brand name for B2B enquiries. Used solely to notify you when AlmaRise D Brand opens or answer wholesale enquiries. Lawful basis: your explicit consent (GDPR Art. 6(1)(a)) or pre-contractual measures at your request (GDPR Art. 6(1)(b))."}
              </li>
              <li className="text-pretty">
                <strong className="text-aubergine-gleam">
                  {isEs
                    ? "Consultas directas por correo electrónico, teléfono o WhatsApp:"
                    : "Direct enquiries by email, telephone, or WhatsApp:"}
                </strong>{" "}
                {isEs
                  ? "Los datos de contacto y el contenido de su mensaje cuando escribe a los buzones oficiales @karmarisedglobal.com o contacta con Alma o Shirish. Base jurídica: medidas precontractuales o interés legítimo comercial (art. 6.1.b y 6.1.f RGPD)."
                  : "Your contact details and message contents when you write to official @karmarisedglobal.com mailboxes or reach Alma or Shirish directly. Lawful basis: pre-contractual measures or legitimate business interest (GDPR Art. 6(1)(b) and 6(1)(f))."}
              </li>
              <li className="text-pretty">
                <strong className="text-aubergine-gleam">
                  {isEs
                    ? "Seguridad técnica del servidor:"
                    : "Technical server and network security:"}
                </strong>{" "}
                {isEs
                  ? "Metadatos técnicos estándar de conexión (dirección IP y cabeceras HTTP) tratados de forma temporal por nuestro proveedor de alojamiento para prevenir abusos y garantizar la disponibilidad del sitio (interés legítimo, art. 6.1.f RGPD)."
                  : "Standard connection metadata (IP address and request headers) processed transiently by our hosting infrastructure to prevent abuse and keep the website available (legitimate interest, GDPR Art. 6(1)(f))."}
              </li>
            </ul>
          </div>

          <div id="processors" className="grid gap-5">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "3. Encargados del tratamiento y transferencias internacionales"
                : "3. Data processors and international transfers"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "No vendemos, alquilamos ni cedemos sus datos personales o comerciales a terceros. Las comunicaciones relacionadas con AlmaRise D Brand son atendidas directamente por el equipo de Karmarise Global LLP entre España y la India."
                : "We do not sell, rent, or trade your personal or commercial information to third parties. Communications for AlmaRise D Brand are handled directly by the Karmarise Global LLP team across Spain and India."}
            </p>

            <div className="hidden overflow-hidden border border-warm-oat-line bg-warm-ivory md:block">
              <table className="w-full border-collapse text-start text-sm">
                <caption className="sr-only">
                  {isEs
                    ? "Proveedores tecnológicos que tratan datos para AlmaRise D Brand y garantías de transferencia"
                    : "Technology processors handling data for AlmaRise D Brand and transfer safeguards"}
                </caption>
                <thead className="bg-white-asparagus/65 text-xs tracking-[0.04em] text-aubergine-gleam uppercase">
                  <tr>
                    <th scope="col" className="w-[22%] px-4 py-3.5 text-start font-semibold">
                      {isEs ? "Categoría" : "Service category"}
                    </th>
                    <th scope="col" className="w-[26%] px-4 py-3.5 text-start font-semibold">
                      {isEs ? "Función" : "Purpose"}
                    </th>
                    <th scope="col" className="w-[28%] px-4 py-3.5 text-start font-semibold">
                      {isEs ? "Datos tratados" : "Data processed"}
                    </th>
                    <th scope="col" className="w-[24%] px-4 py-3.5 text-start font-semibold">
                      {isEs ? "Garantías" : "Location and safeguards"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-warm-oat-line">
                  {ALMARISE_DATA_PROCESSORS.map((item) => (
                    <tr key={item.id}>
                      <th
                        scope="row"
                        className="px-4 py-4 text-start align-top font-semibold text-aubergine-gleam"
                      >
                        {item.processor[language]}
                      </th>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted-plum">
                        {item.role[language]}
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted-plum">
                        {item.dataProcessed[language]}
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted-plum">
                        {item.locationAndSafeguard[language]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <dl className="grid divide-y divide-warm-oat-line border border-warm-oat-line bg-warm-ivory md:hidden">
              {ALMARISE_DATA_PROCESSORS.map((item) => (
                <div key={item.id} className="grid gap-2 px-4 py-4 text-sm">
                  <dt className="font-semibold text-aubergine-gleam">
                    {item.processor[language]}
                  </dt>
                  <dd className="grid gap-1.5 text-muted-plum">
                    <p className="text-pretty">{item.role[language]}</p>
                    <p className="text-pretty">
                      <strong className="text-aubergine-gleam">
                        {isEs ? "Datos: " : "Data: "}
                      </strong>
                      {item.dataProcessed[language]}
                    </p>
                    <p className="text-pretty">
                      <strong className="text-aubergine-gleam">
                        {isEs ? "Garantías: " : "Safeguards: "}
                      </strong>
                      {item.locationAndSafeguard[language]}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Karmarise Global LLP está constituida y opera en la India, país que no cuenta actualmente con una decisión de adecuación de la Comisión Europea. Cuando usted realiza una consulta comercial o solicita información de lanzamiento, las transferencias hacia nuestro equipo en la India se apoyan en su consentimiento o necesidad precontractual (art. 49.1.a y 49.1.b RGPD), y nuestros proveedores tecnológicos fuera del EEE se rigen por Cláusulas Contractuales Tipo (SCC) aprobadas por la Comisión Europea."
                : "Karmarise Global LLP is incorporated and operates in India, which does not currently hold a European Commission adequacy decision. When you submit a launch request or commercial enquiry, transfers to our team in India rely on your consent or pre-contractual necessity under GDPR Articles 49(1)(a) and 49(1)(b), and non-EEA technology sub-processors are governed by European Commission Standard Contractual Clauses (SCCs)."}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Retention & 5. Rights */}
      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-16 px-5 sm:px-8">
          <div id="retention" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs
                ? "4. Plazos de conservación de los datos"
                : "4. Data retention periods"}
            </h2>
            <ul className="grid max-w-[54ch] gap-3 pl-5 text-base leading-relaxed text-muted-plum">
              <li className="text-pretty">
                <strong className="text-aubergine-gleam">
                  {isEs
                    ? "Lista de aviso de lanzamiento:"
                    : "Launch early-list sign-ups:"}
                </strong>{" "}
                {isEs
                  ? "Conservamos su correo hasta la apertura de la tienda o hasta que usted retire su consentimiento o solicite su supresión."
                  : "Retained until launch notification is sent or until you withdraw consent or request deletion."}
              </li>
              <li className="text-pretty">
                <strong className="text-aubergine-gleam">
                  {isEs
                    ? "Consultas B2B de comercios y correspondencia:"
                    : "Boutique (B2B) enquiries and correspondence:"}
                </strong>{" "}
                {isEs
                  ? "Hasta 24 meses desde el último contacto si no se formaliza relación comercial. Si se formaliza un contrato o pedido, la documentación mercantil y fiscal se conserva durante 8 años conforme a la normativa fiscal y GST de la India (y hasta 6 años conforme al Código de Comercio español cuando proceda)."
                  : "Up to 24 months from the last interaction where no commercial relationship proceeds. Where an order or trade contract proceeds, records are retained for 8 years under Indian statutory tax and GST law (and up to 6 years under Spanish commercial law where applicable)."}
              </li>
            </ul>
          </div>

          <div id="rights" className="grid gap-4">
            <h2 className="text-balance font-display text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-aubergine-gleam sm:text-3xl">
              {isEs ? "5. Sus derechos" : "5. Your rights"}
            </h2>
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs
                ? "Usted puede ejercer en cualquier momento sus derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad, así como retirar su consentimiento escribiendo a cualquiera de los siguientes buzones:"
                : "You may request access to, rectification of, deletion of, restriction of, or portability of your personal data, object to processing, or withdraw consent at any time by writing to either mailbox below:"}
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
            <p className="max-w-[54ch] text-pretty text-base leading-relaxed text-muted-plum">
              {isEs ? (
                <>
                  Acusamos recibo de las solicitudes de privacidad en un plazo
                  de 24 horas y las resolvemos en un máximo de 15 días. Si usted
                  reside en España o en el resto de la Unión Europea, también
                  tiene derecho a presentar una reclamación ante la Agencia
                  Española de Protección de Datos (
                  <a
                    href="https://www.aepd.es"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    www.aepd.es
                  </a>
                  ) o ante su autoridad de control local, y los residentes en la
                  India pueden dirigirse al Data Protection Board of India.
                </>
              ) : (
                <>
                  We acknowledge privacy and grievance requests within 24 hours
                  and resolve them within 15 days. Visitors in Spain and the
                  rest of the European Union also have the right to lodge a
                  complaint with the Spanish Data Protection Agency (
                  <a
                    href="https://www.aepd.es"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet"
                  >
                    www.aepd.es
                  </a>
                  ) or their local supervisory authority, and visitors in India
                  may approach the Data Protection Board of India.
                </>
              )}
            </p>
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
