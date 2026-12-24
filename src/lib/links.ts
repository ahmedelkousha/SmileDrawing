import type { Locale, SiteSettings } from "@/types";
import {
  buildDoctorInquiryMessage,
  buildGeneralInquiryMessage,
  buildReviewInviteMessage,
  buildServiceInquiryMessage,
  buildWhatsAppLink,
} from "./whatsapp";

/**
 * Server-side convenience wrappers: turn settings + a context into a ready wa.me URL
 * in the current locale. Client-side forms call `buildWhatsAppLink` directly.
 */

export function generalWhatsAppUrl(settings: SiteSettings, locale: Locale) {
  return buildWhatsAppLink({
    phone: settings.whatsappNumber,
    message: buildGeneralInquiryMessage(locale),
  });
}

export function serviceWhatsAppUrl(settings: SiteSettings, locale: Locale, serviceTitle: string) {
  return buildWhatsAppLink({
    phone: settings.whatsappNumber,
    message: buildServiceInquiryMessage(locale, serviceTitle),
  });
}

export function doctorWhatsAppUrl(settings: SiteSettings, locale: Locale, doctorName: string) {
  return buildWhatsAppLink({
    phone: settings.whatsappNumber,
    message: buildDoctorInquiryMessage(locale, doctorName),
  });
}

export function reviewInviteWhatsAppUrl(settings: SiteSettings, locale: Locale) {
  return buildWhatsAppLink({
    phone: settings.whatsappNumber,
    message: buildReviewInviteMessage(locale),
  });
}
