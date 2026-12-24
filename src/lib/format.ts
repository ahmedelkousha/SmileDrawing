import type { Locale, LocalizedString } from "@/types";
import { format } from "date-fns";
import { arSA, enUS } from "date-fns/locale";

export function getLocalized(value: LocalizedString | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] || value.ar || value.en || "";
}

export function formatDate(date: string | Date, locale: Locale, pattern = "d MMMM yyyy") {
  const parsed = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(parsed.getTime())) return "";
  return format(parsed, pattern, { locale: locale === "ar" ? arSA : enUS });
}

export function formatNumber(value: number, locale: Locale, decimals = 0) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatLongDate(date: Date | string, locale: Locale) {
  return formatDate(date, locale, "PPPP");
}
