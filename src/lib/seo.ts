import type { Metadata } from 'next';
import { getSiteUrl, internationalPhone } from './constants';
import type { Doctor, Faq, Locale, Post, Service, SiteSettings } from '@/types';

/** Turn a site-relative path into an absolute URL using the configured public site URL. */
export function absoluteUrl(path = '/') {
  const base = getSiteUrl();
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Locale-prefixed path, e.g. localePath("ar", "/services") → "/ar/services". */
export function localePath(locale: Locale, path = '') {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Canonical + hreflang alternates for a locale-agnostic path ("/services"). */
export function buildAlternates(
  locale: Locale,
  path = ''
): Metadata['alternates'] {
  const clean = path === '/' ? '' : path;
  return {
    canonical: absoluteUrl(localePath(locale, clean)),
    languages: {
      ar: absoluteUrl(localePath('ar', clean)),
      en: absoluteUrl(localePath('en', clean)),
      'x-default': absoluteUrl(localePath('ar', clean)),
    },
  };
}

export function buildPageMetadata({
  locale,
  path = '',
  title,
  description,
  image = '/opengraph-image.png',
  type = 'website',
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const url = absoluteUrl(localePath(locale, path === '/' ? '' : path));
  const imageUrl = image
    ? /^https?:\/\//.test(image)
      ? image
      : absoluteUrl(image)
    : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title,
      description,
      url,
      siteName: locale === 'ar' ? 'مركز رسمة الابتسامة' : 'Smile Drawing',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_SA',
      type,
      ...(imageUrl
        ? { images: [{ url: imageUrl, width: 1200, height: 630, alt: title }] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

/** Safely serialize JSON-LD for inline script injection. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** schema.org Dentist / LocalBusiness structured data for the clinic. */
export function getDentistJsonLd(locale: Locale, settings: SiteSettings) {
  const site = getSiteUrl();
  const sameAs = Object.values(settings.socials).filter((url): url is string =>
    Boolean(url)
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${site}/#dentist`,
    name: settings.clinicName[locale],
    alternateName: settings.clinicName[locale === 'ar' ? 'en' : 'ar'],
    description: settings.seoDefaults.description[locale],
    url: absoluteUrl(localePath(locale)),
    logo: absoluteUrl(settings.logoUrl),
    image: absoluteUrl('/images/hero-desktop.webp'),
    telephone: internationalPhone(settings.phones[0]),
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address[locale],
      addressLocality: locale === 'ar' ? 'جدة' : 'Jeddah',
      addressRegion: locale === 'ar' ? 'مكة المكرمة' : 'Makkah',
      addressCountry: 'SA',
    },
    areaServed: locale === 'ar' ? 'جدة' : 'Jeddah',
    hasMap: settings.mapLink,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Saturday',
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
        ],
        opens: '13:00',
        closes: '22:00',
      },
    ],
    sameAs: sameAs.length ? sameAs : undefined,
    priceRange: '$$',
  };
}

/** schema.org BreadcrumbList structured data. */
export function getBreadcrumbJsonLd(
  locale: Locale,
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  };
}

/** schema.org Service structured data for a dental service detail page. */
export function getServiceJsonLd(locale: Locale, service: Service) {
  const site = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title[locale],
    description: service.shortDescription[locale],
    url: absoluteUrl(localePath(locale, `/services/${service.slug}`)),
    image: absoluteUrl(service.imageUrl),
    provider: { '@id': `${site}/#dentist` },
  };
}

/** schema.org Physician structured data for a doctor profile page. */
export function getPhysicianJsonLd(locale: Locale, doctor: Doctor) {
  const site = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name[locale],
    description: doctor.bio[locale],
    medicalSpecialty: doctor.specialty[locale],
    url: absoluteUrl(localePath(locale, `/doctors/${doctor.slug}`)),
    image: absoluteUrl(doctor.photoUrl),
    worksFor: { '@id': `${site}/#dentist` },
  };
}

/** schema.org BlogPosting structured data for a blog article page. */
export function getBlogPostingJsonLd(
  locale: Locale,
  post: Post,
  settings: SiteSettings
) {
  const site = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title[locale],
    description: post.excerpt[locale],
    datePublished: post.publishedAt,
    inLanguage: locale,
    url: absoluteUrl(localePath(locale, `/blog/${post.slug}`)),
    image: absoluteUrl(post.coverImageUrl),
    author: {
      '@type': 'Organization',
      name: settings.clinicName[locale],
      url: site,
    },
    publisher: { '@id': `${site}/#dentist` },
  };
}

/** schema.org FAQPage structured data. */
export function getFaqPageJsonLd(locale: Locale, faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question[locale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[locale],
      },
    })),
  };
}
