import type { SiteLanguage } from "@/data/coming-soon";
import { sanitizeHeaderValue } from "@/lib/security";

export type EarlyListAudience = "personal" | "boutique";

export interface AlmariseBrevoInput {
  readonly email: string;
  readonly audience: EarlyListAudience;
  readonly shopName?: string;
  readonly language: SiteLanguage;
  readonly country?: string;
  readonly consentedAtIso: string;
}

export type BrevoSyncResult =
  | { readonly configured: false; readonly ok: false }
  | { readonly configured: true; readonly ok: true }
  | { readonly configured: true; readonly ok: false; readonly error: string };

const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";
const BREVO_EVENTS_ENDPOINT = "https://api.brevo.com/v3/events";
const BREVO_CONTACT_TIMEOUT_MS = 10_000;
const BREVO_EVENT_TIMEOUT_MS = 4_000;

function parsePositiveListId(raw: string | undefined): number | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function collectValidListIds(candidates: readonly (string | undefined)[]): number[] {
  const unique = new Set<number>();
  for (const candidate of candidates) {
    const id = parsePositiveListId(candidate);
    if (id !== null) {
      unique.add(id);
    }
  }
  return Array.from(unique);
}

function resolveBrevoLists(language: SiteLanguage): {
  readonly listIds: number[];
  readonly unlinkListIds: number[];
} {
  const masterId = process.env.BREVO_LIST_ID;
  const enIds = [process.env.BREVO_LIST_ID_EN, process.env.BREVO_LIST_ID_ALMARISE_EN];
  const esIds = [process.env.BREVO_LIST_ID_ES, process.env.BREVO_LIST_ID_ALMARISE_ES];

  const targetCandidates =
    language === "es" ? [masterId, ...esIds] : [masterId, ...enIds];
  const oppositeCandidates = language === "es" ? enIds : esIds;

  const listIds = collectValidListIds(targetCandidates);
  const targetSet = new Set<number>(listIds);
  const unlinkListIds = collectValidListIds(oppositeCandidates).filter(
    (id) => !targetSet.has(id),
  );

  return { listIds, unlinkListIds };
}

export function isBrevoConfigured(): boolean {
  return Boolean(process.env.BREVO_API_KEY?.trim());
}

async function trackAlmariseEarlyListEvent(
  apiKey: string,
  input: AlmariseBrevoInput,
  languageCode: "EN" | "ES",
  customerType: "B2B Boutique" | "Subscriber",
  interestValue: string,
): Promise<void> {
  try {
    const eventProperties: Record<string, string> = {
      audience: input.audience,
      language: languageCode,
      source: "AlmaRise D Brand Website",
      interest: interestValue,
    };
    if (input.shopName) {
      eventProperties.shop_name = input.shopName;
    }
    if (input.country) {
      eventProperties.country = input.country;
    }

    await fetch(BREVO_EVENTS_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        event_name: "almarise_early_list_joined",
        identifiers: {
          email_id: input.email,
        },
        contact_properties: {
          LANGUAGE: languageCode,
          CUSTOMER_TYPE: customerType,
          PRIMARY_TRACK: "almarise",
        },
        event_properties: eventProperties,
      }),
      signal: AbortSignal.timeout(BREVO_EVENT_TIMEOUT_MS),
    });
  } catch {
    // Non-blocking analytics event: never fail contact registration if event ingestion fails.
  }
}

export async function subscribeToAlmariseBrevo(
  input: AlmariseBrevoInput,
): Promise<BrevoSyncResult> {
  const apiKey = sanitizeHeaderValue(process.env.BREVO_API_KEY ?? "");
  if (!apiKey) {
    return { configured: false, ok: false };
  }

  const languageCode: "EN" | "ES" = input.language === "es" ? "ES" : "EN";
  const customerType: "B2B Boutique" | "Subscriber" =
    input.audience === "boutique" ? "B2B Boutique" : "Subscriber";
  const cleanShopName = input.shopName
    ? sanitizeHeaderValue(input.shopName)
    : "";
  const interestValue =
    input.audience === "boutique"
      ? cleanShopName
        ? `AlmaRise D Brand Boutique (${cleanShopName})`
        : "AlmaRise D Brand Boutique (B2B)"
      : "AlmaRise D Brand Early List (B2C)";

  const attributes: Record<string, string> = {
    LANGUAGE: languageCode,
    CUSTOMER_TYPE: customerType,
    CONSENT_STATUS: "Yes",
    CONSENT_DATE: input.consentedAtIso,
    SOURCE: "AlmaRise D Brand Website",
    PRIMARY_TRACK: "almarise",
    INTEREST: interestValue,
  };

  if (cleanShopName) {
    attributes.FIRSTNAME = cleanShopName;
  }
  if (input.country) {
    attributes.COUNTRY = sanitizeHeaderValue(input.country);
  }

  const { listIds, unlinkListIds } = resolveBrevoLists(input.language);

  const payload: Record<string, unknown> = {
    email: input.email,
    updateEnabled: true,
    attributes,
  };

  if (listIds.length > 0) {
    payload.listIds = listIds;
  }
  if (unlinkListIds.length > 0) {
    payload.unlinkListIds = unlinkListIds;
  }

  const contactPromise = (async (): Promise<BrevoSyncResult> => {
    try {
      const response = await fetch(BREVO_CONTACTS_ENDPOINT, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(BREVO_CONTACT_TIMEOUT_MS),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        return {
          configured: true,
          ok: false,
          error: `Brevo contacts HTTP ${response.status}: ${errorText.slice(0, 200)}`,
        };
      }

      return { configured: true, ok: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown network error";
      return {
        configured: true,
        ok: false,
        error: `Brevo contacts request failed: ${message}`,
      };
    }
  })();

  const eventPromise = trackAlmariseEarlyListEvent(
    apiKey,
    input,
    languageCode,
    customerType,
    interestValue,
  );

  const [contactResult] = await Promise.all([contactPromise, eventPromise]);
  return contactResult;
}
