import type { ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { FloatingActions } from '@/components/layout/floating-actions';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { getServices, getSettings } from '@/lib/data';
import { generalWhatsAppUrl } from '@/lib/links';
import { getDentistJsonLd } from '@/lib/seo';
import type { Locale } from '@/types';

/** Firestore content is re-read at most every 5 minutes for these public pages. */
export const revalidate = 300;

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = (await getLocale()) as Locale;
  const [settings, services, t] = await Promise.all([
    getSettings(),
    getServices(),
    getTranslations({ locale, namespace: 'common' }),
  ]);
  const whatsappUrl = generalWhatsAppUrl(settings, locale);
  const jsonLd = getDentistJsonLd(locale, settings);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        {t('skipToContent')}
      </a>
      <SiteHeader
        logoUrl={settings.logoUrl}
        logoWhiteUrl={settings.logoWhiteUrl}
        clinicName={settings.clinicName}
        phone={settings.phones[0]}
        whatsappUrl={whatsappUrl}
        hours={settings.workingHours}
        socials={settings.socials}
        address={settings.address}
        mapLink={settings.mapLink}
      />
      <main id="main-content">{children}</main>
      <SiteFooter settings={settings} services={services} locale={locale} />
      <FloatingActions whatsappNumber={settings.whatsappNumber} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
