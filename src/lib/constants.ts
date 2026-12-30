import type { Locale } from "@/types";

/** Public site URL (no trailing slash). */
export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://smile-drawing.vercel.app").replace(/\/$/, "");
}

/** Fallback WhatsApp number when settings are unavailable (international format, digits only). */
export const fallbackWhatsAppNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966568032681";

export const fallbackEmail = "smiledrawing9@gmail.com";
export const fallbackMapLink = "https://maps.app.goo.gl/DW76tj5mxiLuwkut7";

/** Lightweight number formatting used in links and structured data. */
export function internationalPhone(localPhone: string) {
  const digits = localPhone.replace(/\D/g, "");
  // Local Saudi mobile numbers start with 05; convert to +9665…
  if (digits.startsWith("05")) return `+966${digits.slice(1)}`;
  if (digits.startsWith("966")) return `+${digits}`;
  return `+${digits}`;
}

export function telHref(localPhone: string) {
  return `tel:${internationalPhone(localPhone)}`;
}

export type { Locale };
