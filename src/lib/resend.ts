import type { SiteLanguage } from "@/data/coming-soon";
import { OFFICIAL_SOCIALS } from "@/data/socials";
import type { EarlyListAudience } from "@/lib/brevo";
import { escapeHtml, sanitizeHeaderValue } from "@/lib/security";

export interface AlmariseEmailInput {
  readonly email: string;
  readonly audience: EarlyListAudience;
  readonly shopName?: string;
  readonly language: SiteLanguage;
  readonly country?: string;
  readonly submittedAtIso: string;
}

export type ResendDeliveryResult =
  | { readonly configured: false; readonly ok: false }
  | {
      readonly configured: true;
      readonly ok: true;
      readonly internalSent: boolean;
      readonly confirmationSent: boolean;
    }
  | { readonly configured: true; readonly ok: false; readonly error: string };

interface ResendSendPayload {
  readonly from: string;
  readonly to: readonly string[];
  readonly reply_to: string;
  readonly subject: string;
  readonly text: string;
  readonly html: string;
}

const RESEND_EMAILS_ENDPOINT = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 10_000;
const DEFAULT_CONTACT_TO_EMAIL = "hola@karmarisedglobal.com";
const DEV_FALLBACK_FROM = "AlmaRise D Brand <onboarding@resend.dev>";
const PROD_FALLBACK_FROM = "AlmaRise D Brand <hola@karmarisedglobal.com>";

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

function resolveSenderAddress(): string {
  const configured = sanitizeHeaderValue(process.env.RESEND_FROM_EMAIL ?? "");
  if (configured) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    return PROD_FALLBACK_FROM;
  }
  return DEV_FALLBACK_FROM;
}

function resolveInternalRecipient(): string {
  const configured = sanitizeHeaderValue(process.env.CONTACT_TO_EMAIL ?? "");
  return configured || DEFAULT_CONTACT_TO_EMAIL;
}

function buildInternalEmail(
  input: AlmariseEmailInput,
  from: string,
  to: string,
): ResendSendPayload {
  const cleanEmail = sanitizeHeaderValue(input.email);
  const cleanShop = input.shopName ? sanitizeHeaderValue(input.shopName) : "";
  const isBoutique = input.audience === "boutique";
  const trackLabel = isBoutique ? "B2B Boutique" : "B2C Early List";
  const languageCode = input.language === "es" ? "ES" : "EN";
  const countryLabel = input.country
    ? sanitizeHeaderValue(input.country)
    : "Not detected";

  const subject = isBoutique
    ? cleanShop
      ? `[AlmaRise D Brand · B2B Boutique] ${cleanShop} (${cleanEmail})`
      : `[AlmaRise D Brand · B2B Boutique] ${cleanEmail}`
    : `[AlmaRise D Brand · Early List] ${cleanEmail}`;

  const textLines = [
    "New AlmaRise D Brand website submission",
    "",
    `Email: ${cleanEmail}`,
    `Audience track: ${trackLabel}`,
    ...(cleanShop ? [`Shop or boutique: ${cleanShop}`] : []),
    `Language: ${languageCode}`,
    `Country: ${countryLabel}`,
    `Timestamp (UTC): ${input.submittedAtIso}`,
    "",
    "Reply directly to this message to write back to the visitor.",
  ];

  const escapedEmail = escapeHtml(cleanEmail);
  const escapedTrack = escapeHtml(trackLabel);
  const escapedShop = cleanShop ? escapeHtml(cleanShop) : "";
  const escapedLanguage = escapeHtml(languageCode);
  const escapedCountry = escapeHtml(countryLabel);
  const escapedTimestamp = escapeHtml(input.submittedAtIso);

  const shopRowHtml = escapedShop
    ? `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;font-weight:600;color:#301728;width:160px;">Shop / boutique</td>
        <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;color:#301728;">${escapedShop}</td>
      </tr>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:28px 16px;background-color:#FAF7F2;color:#301728;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;line-height:1.6;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:580px;margin:0 auto;background-color:#FAF7F2;">
      <tr>
        <td style="padding-bottom:16px;border-bottom:1px solid #DDD4C2;">
          <p style="margin:0;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#543A4B;font-weight:600;">AlmaRise D Brand intake</p>
          <h1 style="margin:6px 0 0;font-size:22px;line-height:1.25;color:#301728;font-weight:600;">${
            isBoutique ? "New boutique enquiry received" : "New early-list subscriber"
          }</h1>
        </td>
      </tr>
      <tr>
        <td style="padding-top:20px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #DDD4C2;background-color:#F4EFE5;border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;font-weight:600;color:#301728;width:160px;">Email</td>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;color:#301728;"><a href="mailto:${escapedEmail}" style="color:#4D243D;text-decoration:underline;">${escapedEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;font-weight:600;color:#301728;">Audience track</td>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;color:#301728;">${escapedTrack}</td>
            </tr>
            ${shopRowHtml}
            <tr>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;font-weight:600;color:#301728;">Language</td>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;color:#301728;">${escapedLanguage}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;font-weight:600;color:#301728;">Country</td>
              <td style="padding:10px 14px;border-bottom:1px solid #DDD4C2;color:#301728;">${escapedCountry}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;font-weight:600;color:#301728;">Timestamp (UTC)</td>
              <td style="padding:10px 14px;color:#543A4B;">${escapedTimestamp}</td>
            </tr>
          </table>
          <p style="margin:18px 0 0;font-size:13px;color:#543A4B;">Reply directly to this email to respond to ${escapedEmail}.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    from,
    to: [to],
    reply_to: cleanEmail,
    subject: sanitizeHeaderValue(subject),
    text: textLines.join("\n"),
    html,
  };
}

function buildVisitorConfirmationEmail(
  input: AlmariseEmailInput,
  from: string,
): ResendSendPayload {
  const cleanEmail = sanitizeHeaderValue(input.email);
  const cleanShop = input.shopName ? sanitizeHeaderValue(input.shopName) : "";
  const escapedShop = cleanShop ? escapeHtml(cleanShop) : "";
  const isBoutique = input.audience === "boutique";
  const isEs = input.language === "es";
  const instagramUrl = OFFICIAL_SOCIALS.almariseInstagram;

  if (isEs) {
    const subject = isBoutique
      ? "Hemos recibido la consulta de tu comercio en AlmaRise D Brand"
      : "Ya estás en la lista de aviso de AlmaRise D Brand";

    const heading = isBoutique
      ? "Gracias por escribirnos a AlmaRise D Brand."
      : "Ya estás en la lista de aviso.";

    const firstParagraphText = isBoutique
      ? cleanShop
        ? `Hemos anotado el interés profesional de ${cleanShop}. Las consultas de tiendas y comercios reciben respuesta personal directa de Alma para comentar contigo las cápsulas disponibles de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor.`
        : "Hemos anotado el interés profesional de tu comercio. Las consultas de tiendas y comercios reciben respuesta personal directa de Alma para comentar contigo las cápsulas disponibles de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor."
      : "Gracias por dejarnos tu correo en AlmaRise D Brand. Te escribiremos en cuanto abramos la primera colección de verano de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor para España y el resto de Europa.";

    const firstParagraphHtml = isBoutique
      ? escapedShop
        ? `Hemos anotado el interés profesional de <strong>${escapedShop}</strong>. Las consultas de tiendas y comercios reciben respuesta personal directa de Alma para comentar contigo las cápsulas disponibles de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor.`
        : "Hemos anotado el interés profesional de tu comercio. Las consultas de tiendas y comercios reciben respuesta personal directa de Alma para comentar contigo las cápsulas disponibles de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor."
      : "Gracias por dejarnos tu correo en AlmaRise D Brand. Te escribiremos en cuanto abramos la primera colección de verano de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor para España y el resto de Europa.";

    const secondParagraph = isBoutique
      ? "Si ya tienes en mente algún tipo de prenda, fechas o cualquier duda concreta para tu tienda, puedes responder directamente a este correo en hola@karmarisedglobal.com."
      : "Cada prenda de uso diario de AlmaRise D Reborn nace de un sari indio guardado con historia propia y se confecciona en nuestro estudio en la India sin una segunda copia. Mientras preparamos el lanzamiento, puedes ver cómo avanzan las piezas en Instagram en @almarisedbrand.";

    const thirdParagraph = isBoutique
      ? "Mientras preparamos la apertura de verano en España y el resto de Europa, también puedes ver el trabajo diario desde nuestro estudio en la India en Instagram en @almarisedbrand."
      : "Si además tienes una tienda o comercio, las consultas profesionales reciben respuesta personal directa de Alma respondiendo a este correo en hola@karmarisedglobal.com.";

    const text = [
      heading,
      "",
      firstParagraphText,
      "",
      secondParagraph,
      "",
      thirdParagraph,
      "",
      `Seguir a @almarisedbrand en Instagram: ${instagramUrl}`,
      "",
      "Un abrazo,",
      "Alma y Shirish",
      "AlmaRise D Brand, una marca de KarmaRise D Global operada por Karmarise Global LLP.",
    ].join("\n");

    const html = renderBrandEmailHtml({
      lang: "es",
      heading,
      paragraphsHtml: [
        firstParagraphHtml,
        escapeHtml(secondParagraph),
        escapeHtml(thirdParagraph),
      ],
      ctaLabel: "Seguir a @almarisedbrand en Instagram",
      ctaHref: instagramUrl,
      signOffGreeting: "Un abrazo,",
      signOffNames: "Alma y Shirish",
      legalFooter:
        "AlmaRise D Brand, una marca de KarmaRise D Global operada por Karmarise Global LLP.",
    });

    return {
      from,
      to: [cleanEmail],
      reply_to: DEFAULT_CONTACT_TO_EMAIL,
      subject,
      text,
      html,
    };
  }

  const subject = isBoutique
    ? "Your boutique enquiry with AlmaRise D Brand"
    : "You are on the AlmaRise D Brand early list";

  const heading = isBoutique
    ? "Thank you for reaching out to AlmaRise D Brand."
    : "You are on the early list.";

  const firstParagraphText = isBoutique
    ? cleanShop
      ? `We have noted your wholesale interest for ${cleanShop}. Boutique enquiries receive a direct personal reply from Alma so you can talk through stockist capsules across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor for your shop.`
      : "We have noted your wholesale interest. Boutique enquiries receive a direct personal reply from Alma so you can talk through stockist capsules across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor for your shop."
    : "Thank you for leaving your email with AlmaRise D Brand. We will write as soon as our first summer pieces across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor open for Spain and the rest of Europe.";

  const firstParagraphHtml = isBoutique
    ? escapedShop
      ? `We have noted your wholesale interest for <strong>${escapedShop}</strong>. Boutique enquiries receive a direct personal reply from Alma so you can talk through stockist capsules across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor for your shop.`
      : "We have noted your wholesale interest. Boutique enquiries receive a direct personal reply from Alma so you can talk through stockist capsules across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor for your shop."
    : "Thank you for leaving your email with AlmaRise D Brand. We will write as soon as our first summer pieces across AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor open for Spain and the rest of Europe.";

  const secondParagraph = isBoutique
    ? "If you already have specific pieces, timelines, or questions in mind, simply reply to this email at hola@karmarisedglobal.com."
    : "Every AlmaRise D Reborn garment is cut from an individual kept saree in our studio in India with no second copy. While we finish preparing the collection, you can see pieces taking shape on Instagram at @almarisedbrand.";

  const thirdParagraph = isBoutique
    ? "While we prepare the summer launch across Spain and the rest of Europe, you can also follow studio updates from India on Instagram at @almarisedbrand."
    : "If you also run a boutique or concept store, boutique enquiries receive a direct personal reply from Alma. Just reply to this email at hola@karmarisedglobal.com.";

  const text = [
    heading,
    "",
    firstParagraphText,
    "",
    secondParagraph,
    "",
    thirdParagraph,
    "",
    `Follow @almarisedbrand on Instagram: ${instagramUrl}`,
    "",
    "Warm regards,",
    "Alma and Shirish",
    "AlmaRise D Brand, a brand of KarmaRise D Global operated by Karmarise Global LLP.",
  ].join("\n");

  const html = renderBrandEmailHtml({
    lang: "en",
    heading,
    paragraphsHtml: [
      firstParagraphHtml,
      escapeHtml(secondParagraph),
      escapeHtml(thirdParagraph),
    ],
    ctaLabel: "Follow @almarisedbrand on Instagram",
    ctaHref: instagramUrl,
    signOffGreeting: "Warm regards,",
    signOffNames: "Alma and Shirish",
    legalFooter:
      "AlmaRise D Brand, a brand of KarmaRise D Global operated by Karmarise Global LLP.",
  });

  return {
    from,
    to: [cleanEmail],
    reply_to: DEFAULT_CONTACT_TO_EMAIL,
    subject,
    text,
    html,
  };
}

function renderBrandEmailHtml(params: {
  readonly lang: "en" | "es";
  readonly heading: string;
  readonly paragraphsHtml: readonly string[];
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly signOffGreeting: string;
  readonly signOffNames: string;
  readonly legalFooter: string;
}): string {
  const bodyParagraphs = params.paragraphsHtml
    .map(
      (paragraph) =>
        `<p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#301728;">${paragraph}</p>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${params.lang}">
  <body style="margin:0;padding:36px 16px;background-color:#FAF7F2;color:#301728;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;line-height:1.65;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background-color:#FAF7F2;">
      <tr>
        <td style="padding-bottom:20px;border-bottom:1px solid #DDD4C2;">
          <p style="margin:0;font-size:15px;font-weight:600;letter-spacing:0.01em;color:#4D243D;">AlmaRise D Brand</p>
        </td>
      </tr>
      <tr>
        <td style="padding-top:28px;padding-bottom:8px;">
          <h1 style="margin:0 0 20px;font-size:26px;line-height:1.22;font-weight:600;color:#301728;">${escapeHtml(
            params.heading,
          )}</h1>
          ${bodyParagraphs}
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 28px;">
            <tr>
              <td style="border-radius:9999px;background-color:#4D243D;">
                <a href="${escapeHtml(
                  params.ctaHref,
                )}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:13px 24px;font-size:14px;font-weight:600;color:#FAF7F2;text-decoration:none;border-radius:9999px;">${escapeHtml(
                  params.ctaLabel,
                )}</a>
              </td>
            </tr>
          </table>
          <p style="margin:0;font-size:16px;line-height:1.6;color:#301728;">
            ${escapeHtml(params.signOffGreeting)}<br />
            <strong>${escapeHtml(params.signOffNames)}</strong>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding-top:24px;border-top:1px solid #DDD4C2;">
          <p style="margin:0;font-size:13px;line-height:1.55;color:#543A4B;">${escapeHtml(
            params.legalFooter,
          )}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function postResendEmail(
  apiKey: string,
  payload: ResendSendPayload,
): Promise<{ readonly ok: true } | { readonly ok: false; readonly error: string }> {
  try {
    const response = await fetch(RESEND_EMAILS_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      return {
        ok: false,
        error: `Resend HTTP ${response.status}: ${errorText.slice(0, 200)}`,
      };
    }

    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown network error";
    return {
      ok: false,
      error: `Resend request failed: ${message}`,
    };
  }
}

export async function sendAlmariseEarlyListEmails(
  input: AlmariseEmailInput,
): Promise<ResendDeliveryResult> {
  const apiKey = sanitizeHeaderValue(process.env.RESEND_API_KEY ?? "");
  if (!apiKey) {
    return { configured: false, ok: false };
  }

  const from = resolveSenderAddress();
  const internalTo = resolveInternalRecipient();

  const internalEmail = buildInternalEmail(input, from, internalTo);
  const confirmationEmail = buildVisitorConfirmationEmail(input, from);

  const [internalResult, confirmationResult] = await Promise.all([
    postResendEmail(apiKey, internalEmail),
    postResendEmail(apiKey, confirmationEmail),
  ]);

  if (!internalResult.ok) {
    const combinedError = confirmationResult.ok
      ? internalResult.error
      : `${internalResult.error}; ${confirmationResult.error}`;
    return {
      configured: true,
      ok: false,
      error: combinedError,
    };
  }

  return {
    configured: true,
    ok: true,
    internalSent: true,
    confirmationSent: confirmationResult.ok,
  };
}
