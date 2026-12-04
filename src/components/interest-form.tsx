"use client";

import Link from "next/link";
import { Fragment, useState, type FormEvent, type ReactNode } from "react";
import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";
import { OFFICIAL_SOCIALS } from "@/data/socials";
import type { EarlyListAudience } from "@/lib/brevo";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FALLBACK_EMAIL = "hola@karmarisedglobal.com";
const INSTAGRAM_HANDLE = "@almarisedbrand";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function renderInteractiveMessage(
  message: string,
  linkClassName: string,
): ReactNode {
  const tokenPattern = /(hola@karmarisedglobal\.com|@almarisedbrand)/g;
  const parts = message.split(tokenPattern);

  return parts.map((part, index) => {
    if (part === FALLBACK_EMAIL) {
      return (
        <a
          key={`email-${index}`}
          href={`mailto:${FALLBACK_EMAIL}`}
          className={linkClassName}
        >
          {FALLBACK_EMAIL}
        </a>
      );
    }
    if (part === INSTAGRAM_HANDLE) {
      return (
        <a
          key={`ig-${index}`}
          href={OFFICIAL_SOCIALS.almariseInstagram}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {INSTAGRAM_HANDLE}
        </a>
      );
    }
    return <Fragment key={`txt-${index}`}>{part}</Fragment>;
  });
}

export function InterestForm({ language }: { language: SiteLanguage }) {
  const [audience, setAudience] = useState<EarlyListAudience>("personal");
  const [shopName, setShopName] = useState("");
  const [email, setEmail] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedAudience, setConfirmedAudience] =
    useState<EarlyListAudience | null>(null);

  const copy = COMING_SOON_COPY.form;
  const emailInputId = `early-list-email-${language}`;
  const shopInputId = `early-list-shop-${language}`;
  const honeypotId = `early-list-company-website-${language}`;
  const errorId = `${emailInputId}-error`;

  function handleAudienceSelect(nextAudience: EarlyListAudience) {
    setAudience(nextAudience);
    if (error) {
      setError(null);
    }
    if (confirmedAudience !== null) {
      setConfirmedAudience(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError(copy.emptyEmailError[language]);
      setConfirmedAudience(null);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setConfirmedAudience(null);

    try {
      const trimmedShop = shopName.trim();
      const response = await fetch("/api/early-list", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          audience,
          ...(audience === "boutique" && trimmedShop.length > 0
            ? { shopName: trimmedShop }
            : {}),
          language,
          companyWebsite,
        }),
      });

      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok || (isRecord(payload) && payload.ok === false)) {
        const serverError =
          isRecord(payload) && typeof payload.error === "string"
            ? payload.error
            : copy.networkError[language];
        setError(serverError);
        return;
      }

      setConfirmedAudience(audience);
      setEmail("");
      setShopName("");
      setCompanyWebsite("");
    } catch {
      setError(copy.networkError[language]);
    } finally {
      setIsSubmitting(false);
    }
  }

  const submitButtonLabel = isSubmitting
    ? copy.submittingLabel[language]
    : audience === "boutique"
      ? copy.submitBoutiqueLabel[language]
      : copy.submitLabel[language];

  const confirmationMessage =
    confirmedAudience === "boutique"
      ? copy.confirmedBoutique[language]
      : confirmedAudience === "personal"
        ? copy.confirmed[language]
        : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="w-full space-y-3.5"
    >
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="block text-sm font-medium text-aubergine-gleam">
          {copy.audienceLegend[language]}
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <label className="relative inline-flex cursor-pointer">
            <input
              type="radio"
              name="audience"
              value="personal"
              checked={audience === "personal"}
              disabled={isSubmitting}
              onChange={() => handleAudienceSelect("personal")}
              className="peer sr-only"
            />
            <span
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pickled-beet peer-disabled:cursor-not-allowed peer-disabled:opacity-60 ${
                audience === "personal"
                  ? "border-pickled-beet bg-pickled-beet text-warm-ivory"
                  : "border-raw-hemp bg-warm-ivory text-aubergine-gleam hover:border-pickled-beet"
              }`}
            >
              {copy.audiencePersonal[language]}
            </span>
          </label>

          <label className="relative inline-flex cursor-pointer">
            <input
              type="radio"
              name="audience"
              value="boutique"
              checked={audience === "boutique"}
              disabled={isSubmitting}
              onChange={() => handleAudienceSelect("boutique")}
              className="peer sr-only"
            />
            <span
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pickled-beet peer-disabled:cursor-not-allowed peer-disabled:opacity-60 ${
                audience === "boutique"
                  ? "border-pickled-beet bg-pickled-beet text-warm-ivory"
                  : "border-raw-hemp bg-warm-ivory text-aubergine-gleam hover:border-pickled-beet"
              }`}
            >
              {copy.audienceBoutique[language]}
            </span>
          </label>
        </div>
      </fieldset>

      {audience === "boutique" && (
        <div>
          <label
            htmlFor={shopInputId}
            className="block text-sm font-medium text-aubergine-gleam"
          >
            {copy.shopNameLabel[language]}
          </label>
          <input
            id={shopInputId}
            name="shopName"
            type="text"
            autoComplete="organization"
            maxLength={120}
            disabled={isSubmitting}
            value={shopName}
            onChange={(event) => {
              setShopName(event.target.value);
              if (error) setError(null);
            }}
            placeholder={copy.shopNamePlaceholder[language]}
            className="mt-1.5 min-h-[48px] w-full rounded-full border border-raw-hemp bg-warm-ivory px-5 py-2.5 text-base text-aubergine-gleam placeholder:text-dusted-fig transition-colors focus:border-pickled-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
      )}

      <div>
        <label
          htmlFor={emailInputId}
          className="block text-sm font-medium text-aubergine-gleam"
        >
          {copy.emailLabel[language]}
        </label>
        <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
          <input
            id={emailInputId}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            disabled={isSubmitting}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            placeholder={copy.emailPlaceholder[language]}
            className="min-h-[48px] flex-1 rounded-full border border-raw-hemp bg-warm-ivory px-5 py-2.5 text-base text-aubergine-gleam placeholder:text-dusted-fig transition-colors focus:border-pickled-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet disabled:cursor-not-allowed disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[48px] shrink-0 cursor-pointer rounded-full bg-pickled-beet px-7 py-2.5 text-sm font-medium text-warm-ivory transition-colors hover:bg-pressed-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitButtonLabel}
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="sr-only">
        <label htmlFor={honeypotId}>{copy.honeypotLabel[language]}</label>
        <input
          id={honeypotId}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(event) => setCompanyWebsite(event.target.value)}
          className="sr-only"
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="border-l border-madder-crimson bg-warm-ivory px-4 py-3 text-sm text-madder-crimson"
        >
          {renderInteractiveMessage(
            error,
            "font-semibold underline underline-offset-4 hover:text-pickled-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet",
          )}
        </p>
      )}

      {confirmationMessage && (
        <p
          role="status"
          aria-live="polite"
          className="border-l border-deep-sage bg-sage-mist px-4 py-3 text-sm text-pine-grove"
        >
          {renderInteractiveMessage(
            confirmationMessage,
            "font-semibold underline underline-offset-4 hover:text-pickled-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet",
          )}
        </p>
      )}

      <p className="text-xs leading-relaxed text-muted-plum">
        {copy.privacyPrefix[language]}
        <Link
          href={copy.privacyHref[language]}
          className="font-medium text-aubergine-gleam underline underline-offset-4 hover:text-pickled-beet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pickled-beet"
        >
          {copy.privacyLinkLabel[language]}
        </Link>
        {copy.privacySuffix[language]}
      </p>
    </form>
  );
}
