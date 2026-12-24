import type { Locale } from "@/types";
import { formatDate } from "@/lib/format";

/** Strip spaces, dashes and "+" so wa.me receives digits only. */
export function normalizeWhatsAppNumber(phone: string) {
  return phone.replace(/\D/g, "");
}

/** Single helper that builds every wa.me link on the site. */
export function buildWhatsAppLink({ phone, message }: { phone: string; message: string }) {
  const number = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Share content through WhatsApp without targeting a specific number. */
export function buildWhatsAppShareLink(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export type BookingTime = "afternoon" | "evening" | "flexible";

const TIME_LABELS: Record<BookingTime, { ar: string; en: string }> = {
  afternoon: { ar: "بعد الظهر (1 – 5 م)", en: "Afternoon (1 – 5 PM)" },
  evening: { ar: "المساء (5 – 10 م)", en: "Evening (5 – 10 PM)" },
  flexible: { ar: "أي وقت يناسب العيادة", en: "Any time that suits the clinic" },
};

export function buildGeneralInquiryMessage(locale: Locale) {
  return locale === "ar"
    ? "مرحباً مركز رسمة الابتسامة، أود الاستفسار عن خدماتكم وحجز موعد."
    : "Hello Smile Drawing, I'd like to ask about your services and book an appointment.";
}

export function buildServiceInquiryMessage(locale: Locale, serviceTitle: string) {
  return locale === "ar"
    ? `مرحباً مركز رسمة الابتسامة، أود حجز موعد لخدمة: ${serviceTitle}.\nهل يمكنكم إخباري بالمواعيد المتاحة؟`
    : `Hello Smile Drawing, I'd like to book an appointment for: ${serviceTitle}.\nCould you let me know the available times?`;
}

/** Prefilled WhatsApp message for a services-page category card. */
export function buildConsultationInquiryMessage(locale: Locale, topic: string) {
  return locale === "ar"
    ? `مرحباً مركز رسمة الابتسامة، أود حجز استشارة بخصوص: ${topic}.\nمتى يتوفر موعد مناسب؟`
    : `Hello Smile Drawing, I'd like to book a consultation about: ${topic}.\nWhen is the next available appointment?`;
}

export function buildDoctorInquiryMessage(locale: Locale, doctorName: string) {
  return locale === "ar"
    ? `مرحباً مركز رسمة الابتسامة، أود حجز موعد مع ${doctorName}.\nما هي المواعيد المتاحة؟`
    : `Hello Smile Drawing, I'd like to book an appointment with ${doctorName}.\nWhat times are available?`;
}

export type BookingMessageInput = {
  name: string;
  phone: string;
  service: string;
  doctor?: string;
  date: string;
  time: BookingTime;
  notes?: string;
};

export function buildBookingMessage(locale: Locale, input: BookingMessageInput) {
  const dateLabel = formatDate(input.date, locale, "EEEE d MMMM yyyy") || input.date;
  const timeLabel = TIME_LABELS[input.time][locale];
  const doctor = input.doctor?.trim();
  const notes = input.notes?.trim();

  if (locale === "ar") {
    const lines = [
      "مرحباً مركز رسمة الابتسامة، أود حجز موعد:",
      `• الاسم: ${input.name}`,
      `• رقم الجوال: ${input.phone}`,
      `• الخدمة: ${input.service}`,
      `• الطبيب: ${doctor || "بدون تفضيل"}`,
      `• التاريخ المفضل: ${dateLabel}`,
      `• الوقت المفضل: ${timeLabel}`,
    ];
    if (notes) lines.push(`• ملاحظات: ${notes}`);
    return lines.join("\n");
  }

  const lines = [
    "Hello Smile Drawing, I'd like to book an appointment:",
    `• Name: ${input.name}`,
    `• Phone: ${input.phone}`,
    `• Service: ${input.service}`,
    `• Doctor: ${doctor || "No preference"}`,
    `• Preferred date: ${dateLabel}`,
    `• Preferred time: ${timeLabel}`,
  ];
  if (notes) lines.push(`• Notes: ${notes}`);
  return lines.join("\n");
}

export type ContactMessageInput = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

export function buildContactMessage(locale: Locale, input: ContactMessageInput) {
  if (locale === "ar") {
    return [
      "مرحباً مركز رسمة الابتسامة، لدي رسالة:",
      `• الاسم: ${input.name}`,
      `• رقم الجوال: ${input.phone}`,
      `• الموضوع: ${input.subject}`,
      `• الرسالة: ${input.message}`,
    ].join("\n");
  }
  return [
    "Hello Smile Drawing, I have a message:",
    `• Name: ${input.name}`,
    `• Phone: ${input.phone}`,
    `• Subject: ${input.subject}`,
    `• Message: ${input.message}`,
  ].join("\n");
}

export function buildReviewInviteMessage(locale: Locale) {
  return locale === "ar"
    ? "مرحباً، أود مشاركة تجربتي مع مركز رسمة الابتسامة:\n\n"
    : "Hello, I'd like to share my experience with Smile Drawing:\n\n";
}
