"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import type { SiteLanguage } from "@/data/coming-soon";
import { LANGUAGE_PREFERENCE_COOKIE } from "@/lib/qr-redirect";

interface LanguageSwitchLinkProps {
  readonly href: string;
  readonly targetLanguage: SiteLanguage;
  readonly className?: string;
  readonly onSwitch?: () => void;
  readonly children: ReactNode;
}

export function LanguageSwitchLink({
  href,
  targetLanguage,
  className,
  onSwitch,
  children,
}: LanguageSwitchLinkProps) {
  const handleClick = () => {
    try {
      document.cookie = `${LANGUAGE_PREFERENCE_COOKIE}=${targetLanguage}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } catch {
      // Ignore cookie write errors in restricted browser contexts.
    }
    onSwitch?.();
  };

  return (
    <Link
      href={href}
      hrefLang={targetLanguage === "es" ? "es-ES" : "en-GB"}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
