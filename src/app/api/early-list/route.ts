import type { SiteLanguage } from "@/data/coming-soon";
import {
  isBrevoConfigured,
  subscribeToAlmariseBrevo,
  type EarlyListAudience,
} from "@/lib/brevo";
import {
  isResendConfigured,
  sendAlmariseEarlyListEmails,
} from "@/lib/resend";
import {
  checkRateLimit,
  getClientCountry,
  getClientIp,
  isHoneypotTriggered,
  isValidEmail,
  readJsonObject,
  readTrimmedString,
} from "@/lib/security";

const MAX_BODY_BYTES = 16 * 1024;
const MAX_SHOP_NAME_LENGTH = 120;
const RATE_LIMIT_SCOPE = "almarise-early-list";
const RATE_LIMIT_MAX_SUBMISSIONS = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

const ROUTE_MESSAGES = {
  invalidBody: {
    en: "We could not read that submission. Please check the form and try again.",
    es: "No hemos podido leer el formulario. Revisa los datos e inténtalo de nuevo.",
  },
  payloadTooLarge: {
    en: "Your submission is too long. Please shorten the text and try again.",
    es: "El contenido enviado supera el tamaño permitido. Acorta el texto e inténtalo de nuevo.",
  },
  invalidEmail: {
    en: "Enter a valid email address so we know where to write.",
    es: "Escribe un correo electrónico válido para poder responderte.",
  },
  invalidAudience: {
    en: "Select whether you are joining for your personal wardrobe or for a boutique.",
    es: "Selecciona si te apuntas para uso personal o para una tienda o comercio.",
  },
  shopNameTooLong: {
    en: "Shop or boutique name must be 120 characters or fewer.",
    es: "El nombre de tu tienda o comercio no puede superar los 120 caracteres.",
  },
  rateLimited: {
    en: "Too many submissions from this connection. Please wait a few minutes and try again, or write directly to hola@karmarisedglobal.com.",
    es: "Demasiados envíos seguidos desde esta conexión. Espera unos minutos antes de volver a intentarlo o escríbenos directamente a hola@karmarisedglobal.com.",
  },
  unconfigured: {
    en: "Online sign-up is temporarily offline while we finish connecting our mailing list. Please write directly to hola@karmarisedglobal.com and Alma will add you personally.",
    es: "El registro en línea está temporalmente desconectado mientras terminamos de activar la lista de aviso. Escríbenos directamente a hola@karmarisedglobal.com y Alma te anotará personalmente.",
  },
  upstreamFailed: {
    en: "We could not save your request right now due to a temporary connection issue. Please try again in a moment or write directly to hola@karmarisedglobal.com.",
    es: "No hemos podido guardar tu solicitud en este momento por un fallo temporal de conexión. Inténtalo de nuevo en unos segundos o escríbenos directamente a hola@karmarisedglobal.com.",
  },
} as const;

function inferLanguageFromHeader(request: Request): SiteLanguage {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  return /^\s*es\b/i.test(acceptLanguage) ? "es" : "en";
}

function isSiteLanguage(value: unknown): value is SiteLanguage {
  return value === "en" || value === "es";
}

function isEarlyListAudience(value: unknown): value is EarlyListAudience {
  return value === "personal" || value === "boutique";
}

export async function POST(request: Request): Promise<Response> {
  const fallbackLanguage = inferLanguageFromHeader(request);

  const parsedBody = await readJsonObject(request, MAX_BODY_BYTES);
  if (!parsedBody.ok) {
    const message =
      parsedBody.status === 413
        ? ROUTE_MESSAGES.payloadTooLarge[fallbackLanguage]
        : ROUTE_MESSAGES.invalidBody[fallbackLanguage];
    return Response.json(
      { ok: false, error: message },
      { status: parsedBody.status, headers: RESPONSE_HEADERS },
    );
  }

  const { data } = parsedBody;
  const language: SiteLanguage = isSiteLanguage(data.language)
    ? data.language
    : data.language === undefined
      ? fallbackLanguage
      : fallbackLanguage;

  if (data.language !== undefined && !isSiteLanguage(data.language)) {
    return Response.json(
      { ok: false, error: ROUTE_MESSAGES.invalidBody[fallbackLanguage] },
      { status: 400, headers: RESPONSE_HEADERS },
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(
    clientIp,
    RATE_LIMIT_SCOPE,
    RATE_LIMIT_MAX_SUBMISSIONS,
    RATE_LIMIT_WINDOW_MS,
  );
  if (!rateLimit.allowed) {
    return Response.json(
      { ok: false, error: ROUTE_MESSAGES.rateLimited[language] },
      {
        status: 429,
        headers: {
          ...RESPONSE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  if (isHoneypotTriggered(data.companyWebsite)) {
    return Response.json(
      { ok: true, honeypotTriggered: true },
      { status: 200, headers: RESPONSE_HEADERS },
    );
  }

  const email = readTrimmedString(data.email, 254, {
    singleLine: true,
  }).toLowerCase();
  if (!isValidEmail(email)) {
    return Response.json(
      { ok: false, error: ROUTE_MESSAGES.invalidEmail[language] },
      { status: 400, headers: RESPONSE_HEADERS },
    );
  }

  if (!isEarlyListAudience(data.audience)) {
    return Response.json(
      { ok: false, error: ROUTE_MESSAGES.invalidAudience[language] },
      { status: 400, headers: RESPONSE_HEADERS },
    );
  }
  const audience: EarlyListAudience = data.audience;

  let shopName: string | undefined;
  if (audience === "boutique" && data.shopName !== undefined && data.shopName !== null) {
    if (typeof data.shopName !== "string") {
      return Response.json(
        { ok: false, error: ROUTE_MESSAGES.invalidBody[language] },
        { status: 400, headers: RESPONSE_HEADERS },
      );
    }
    const normalizedCandidate = data.shopName
      .replace(/[\u0000-\u001F\u007F]+/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (normalizedCandidate.length > MAX_SHOP_NAME_LENGTH) {
      return Response.json(
        { ok: false, error: ROUTE_MESSAGES.shopNameTooLong[language] },
        { status: 400, headers: RESPONSE_HEADERS },
      );
    }
    const cleanedShop = readTrimmedString(
      data.shopName,
      MAX_SHOP_NAME_LENGTH,
      { singleLine: true },
    );
    if (cleanedShop.length > 0) {
      shopName = cleanedShop;
    }
  }

  const brevoReady = isBrevoConfigured();
  const resendReady = isResendConfigured();

  if (!brevoReady && !resendReady) {
    return Response.json(
      { ok: false, error: ROUTE_MESSAGES.unconfigured[language] },
      { status: 503, headers: RESPONSE_HEADERS },
    );
  }

  const country = getClientCountry(request);
  const timestampIso = new Date().toISOString();

  const [brevoSettled, resendSettled] = await Promise.allSettled([
    subscribeToAlmariseBrevo({
      email,
      audience,
      shopName,
      language,
      country,
      consentedAtIso: timestampIso,
    }),
    sendAlmariseEarlyListEmails({
      email,
      audience,
      shopName,
      language,
      country,
      submittedAtIso: timestampIso,
    }),
  ]);

  const brevoSynced =
    brevoSettled.status === "fulfilled" && brevoSettled.value.ok;
  const emailSent =
    resendSettled.status === "fulfilled" && resendSettled.value.ok;

  if (brevoSynced || emailSent) {
    return Response.json(
      { ok: true, brevoSynced, emailSent },
      { status: 200, headers: RESPONSE_HEADERS },
    );
  }

  return Response.json(
    { ok: false, error: ROUTE_MESSAGES.upstreamFailed[language] },
    { status: 502, headers: RESPONSE_HEADERS },
  );
}
