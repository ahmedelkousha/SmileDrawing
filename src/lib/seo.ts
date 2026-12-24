import type { Metadata } from "next";
import { getSiteUrl, internationalPhone } from "./constants";
import type { Locale, SiteSettings } from "@/types";

/** Turn a site-relative path into an absolute URL using the configured public site URL. */
export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Locale-prefixed path, e.g. localePath("ar", "/services") → "/ar/services". */
export function localePath(locale: Locale, path = "") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Canonical + hreflang alternates for a locale-agnostic path ("/services"). */
export function buildAlternates(locale: Locale, path = ""): Metadata["alternates"] {
  const clean = path === "/" ? "" : path;
  return {
    canonical: absoluteUrl(localePath(locale, clean)),
    languages: {
      ar: absoluteUrl(localePath("ar", clean)),
      en: absoluteUrl(localePath("en", clean)),
      "x-default": absoluteUrl(localePath("ar", clean)),
    },
  };
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  image = "/images/family.webp",
  type = "website",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(localePath(locale, path === "/" ? "" : path));
  const imageUrl = /^https?:\/\//.test(image) ? image : absoluteUrl(image);
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title,
      description,
      url,
      siteName: locale === "ar" ? "مركز رسمة الابتسامة" : "Smile Drawing",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

/** schema.org Dentist / LocalBusiness structured data for the clinic. */
export function getDentistJsonLd(locale: Locale, settings: SiteSettings) {
  const site = getSiteUrl();
  const sameAs = Object.values(settings.socials).filter((url): url is string => Boolean(url));
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site}/#dentist`,
    name: settings.clinicName[locale],
    alternateName: settings.clinicName[locale === "ar" ? "en" : "ar"],
    description: settings.seoDefaults.description[locale],
    url: absoluteUrl(localePath(locale)),
    logo: absoluteUrl(settings.logoUrl),
    image: absoluteUrl("/images/family.webp"),
    telephone: internationalPhone(settings.phones[0]),
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address[locale],
      addressLocality: locale === "ar" ? "جدة" : "Jeddah",
      addressCountry: "SA",
    },
    areaServed: locale === "ar" ? "جدة" : "Jeddah",
    hasMap: settings.mapLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "13:00",
        closes: "22:00",
      },
    ],
    sameAs: sameAs.length ? sameAs : undefined,
    priceRange: "$$",
  };
}
