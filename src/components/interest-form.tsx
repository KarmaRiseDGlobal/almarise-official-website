"use client";

import { useState, type FormEvent } from "react";
import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InterestForm({ language }: { language: SiteLanguage }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copy = COMING_SOON_COPY.form;
  const inputId = `early-list-email-${language}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError(copy.emptyEmailError[language]);
      setIsSubmitted(false);
      return;
    }
    setError(null);
    setIsSubmitted(true);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-4">
      <div>
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-aubergine-gleam"
        >
          {copy.emailLabel[language]}
        </label>
        <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <input
            id={inputId}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            placeholder={copy.emailPlaceholder[language]}
            className="min-h-[48px] flex-1 rounded-full border border-raw-hemp bg-warm-ivory px-5 py-3 text-base text-aubergine-gleam placeholder:text-dusted-fig transition-colors focus:border-pickled-beet"
          />
          <button
            type="submit"
            className="min-h-[48px] shrink-0 cursor-pointer rounded-full bg-pickled-beet px-7 py-3 text-sm font-medium text-warm-ivory transition-colors hover:bg-pressed-beet"
          >
            {copy.submitLabel[language]}
          </button>
        </div>
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-sm font-medium text-madder-crimson"
        >
          {error}
        </p>
      )}

      {isSubmitted && (
        <p
          role="status"
          aria-live="polite"
          className="border-l-2 border-deep-sage bg-sage-mist px-4 py-3 text-sm text-pine-grove"
        >
          {copy.confirmed[language]}
        </p>
      )}
    </form>
  );
}
