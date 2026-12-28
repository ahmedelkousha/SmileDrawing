"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { generalWhatsAppUrl } from "@/lib/links";
import type { Locale, SiteSettings } from "@/types";

type SiteSettingsContextValue = {
  settings: SiteSettings;
  whatsappUrl: string;
};

const SiteSettingsContext = createContext<SiteSettingsContextValue | null>(null);

/** Provides clinic settings and derived WhatsApp URL to client components without prop drilling. */
export function SiteSettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: ReactNode;
}) {
  const locale = useLocale() as Locale;

  const value = useMemo<SiteSettingsContextValue>(
    () => ({
      settings,
      whatsappUrl: generalWhatsAppUrl(settings, locale),
    }),
    [settings, locale],
  );

  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

/** Reads clinic settings and derived helpers from the nearest SiteSettingsProvider. */
export function useSiteSettings(): SiteSettingsContextValue {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error("useSiteSettings must be used within a SiteSettingsProvider");
  }
  return context;
}
