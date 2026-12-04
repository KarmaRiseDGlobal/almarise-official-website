export type ReadJsonObjectResult =
  | { readonly ok: true; readonly data: Record<string, unknown> }
  | { readonly ok: false; readonly status: 400 | 413; readonly error: string };

export interface ReadTrimmedStringOptions {
  readonly singleLine?: boolean;
}

export type RateLimitResult =
  | {
      readonly allowed: true;
      readonly remaining: number;
      readonly retryAfterSeconds: 0;
    }
  | {
      readonly allowed: false;
      readonly remaining: 0;
      readonly retryAfterSeconds: number;
    };

const DEFAULT_MAX_BODY_BYTES = 16 * 1024;
const MAX_RATE_LIMIT_KEYS = 2_000;

const rateLimitStore = new Map<string, number[]>();

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export async function readJsonObject(
  request: Request,
  maxBytes: number = DEFAULT_MAX_BODY_BYTES,
): Promise<ReadJsonObjectResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredBytes = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declaredBytes) && declaredBytes > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "Request payload exceeds the size limit.",
      };
    }
  }

  if (!request.body) {
    return {
      ok: false,
      status: 400,
      error: "Request body must be a JSON object.",
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => undefined);
          return {
            ok: false,
            status: 413,
            error: "Request payload exceeds the size limit.",
          };
        }
        chunks.push(value);
      }
    }
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Unable to read request body.",
    };
  } finally {
    reader.releaseLock();
  }

  if (totalBytes === 0) {
    return {
      ok: false,
      status: 400,
      error: "Request body must not be empty.",
    };
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let rawText: string;
  try {
    rawText = new TextDecoder("utf-8", { fatal: true }).decode(combined);
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Request body must be valid UTF-8.",
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Invalid JSON payload.",
    };
  }

  if (!isPlainRecord(parsed)) {
    return {
      ok: false,
      status: 400,
      error: "Request body must be a JSON object.",
    };
  }

  return { ok: true, data: parsed };
}

export function sanitizeHeaderValue(value: string): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function readTrimmedString(
  value: unknown,
  maxLen: number,
  options?: ReadTrimmedStringOptions,
): string {
  if (typeof value !== "string" || maxLen <= 0) {
    return "";
  }

  let cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (options?.singleLine) {
    cleaned = cleaned.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ");
  }

  const trimmed = cleaned.trim();
  if (trimmed.length <= maxLen) {
    return trimmed;
  }
  return trimmed.slice(0, maxLen).trim();
}

const LOCAL_PART_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
const TLD_PATTERN = /^(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9-]{2,59})$/;

export function isValidEmail(value: string): boolean {
  const candidate = value.trim();
  if (candidate.length < 5 || candidate.length > 254) {
    return false;
  }
  if (/[\s\r\n\u0000-\u001F\u007F]/.test(candidate)) {
    return false;
  }

  const atIndex = candidate.indexOf("@");
  if (atIndex <= 0 || atIndex !== candidate.lastIndexOf("@")) {
    return false;
  }

  const local = candidate.slice(0, atIndex);
  const domain = candidate.slice(atIndex + 1);

  if (
    local.length === 0 ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !LOCAL_PART_PATTERN.test(local)
  ) {
    return false;
  }

  if (domain.length < 3 || domain.length > 253 || domain.includes("..")) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return false;
  }

  for (const label of labels) {
    if (!DOMAIN_LABEL_PATTERN.test(label)) {
      return false;
    }
  }

  const tld = labels[labels.length - 1];
  return tld !== undefined && TLD_PATTERN.test(tld);
}

export function isHoneypotTriggered(value: unknown): boolean {
  if (value === undefined || value === null) {
    return false;
  }
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return true;
}

export function getClientIp(request: Request): string {
  const cfIp = readTrimmedString(request.headers.get("cf-connecting-ip"), 64, {
    singleLine: true,
  });
  if (cfIp) {
    return cfIp;
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstHop = readTrimmedString(forwardedFor.split(",")[0], 64, {
      singleLine: true,
    });
    if (firstHop) {
      return firstHop;
    }
  }

  const realIp = readTrimmedString(request.headers.get("x-real-ip"), 64, {
    singleLine: true,
  });
  return realIp || "unknown";
}

export function getClientCountry(request: Request): string | undefined {
  const rawCountry = readTrimmedString(request.headers.get("cf-ipcountry"), 8, {
    singleLine: true,
  }).toUpperCase();

  if (!/^[A-Z]{2}$/.test(rawCountry)) {
    return undefined;
  }
  if (rawCountry === "XX" || rawCountry === "T1") {
    return undefined;
  }
  return rawCountry;
}

function pruneExpiredRateLimitBuckets(now: number, windowMs: number): void {
  const cutoff = now - windowMs;
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      rateLimitStore.delete(key);
    } else if (active.length !== timestamps.length) {
      rateLimitStore.set(key, active);
    }
  }

  if (rateLimitStore.size > MAX_RATE_LIMIT_KEYS) {
    const overflow = rateLimitStore.size - MAX_RATE_LIMIT_KEYS;
    let removed = 0;
    for (const oldestKey of rateLimitStore.keys()) {
      rateLimitStore.delete(oldestKey);
      removed += 1;
      if (removed >= overflow) {
        break;
      }
    }
  }
}

export function checkRateLimit(
  ip: string,
  scope: string,
  limit: number = 8,
  windowMs: number = 10 * 60 * 1000,
): RateLimitResult {
  const now = Date.now();
  const normalizedIp = sanitizeHeaderValue(ip) || "unknown";
  const bucketKey = `${scope}:${normalizedIp}`;
  const cutoff = now - windowMs;

  if (rateLimitStore.size >= MAX_RATE_LIMIT_KEYS) {
    pruneExpiredRateLimitBuckets(now, windowMs);
  }

  const previous = rateLimitStore.get(bucketKey) ?? [];
  const active = previous.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    rateLimitStore.set(bucketKey, active);
    const oldestActive = active[0] ?? now;
    const retryAfterMs = Math.max(1_000, oldestActive + windowMs - now);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1_000),
    };
  }

  active.push(now);
  rateLimitStore.set(bucketKey, active);

  return {
    allowed: true,
    remaining: Math.max(0, limit - active.length),
    retryAfterSeconds: 0,
  };
}
