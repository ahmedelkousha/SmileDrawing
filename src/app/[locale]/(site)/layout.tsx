import type { ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { FloatingActions } from '@/components/layout/floating-actions';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteSettingsProvider } from '@/components/providers/site-settings-provider';
import { getSettings } from '@/lib/data';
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
  const [settings, t] = await Promise.all([
    getSettings(),
    getTranslations({ locale, namespace: 'common' }),
  ]);
  const jsonLd = getDentistJsonLd(locale, settings);

  return (
    <SiteSettingsProvider settings={settings}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        {t('skipToContent')}
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <FloatingActions />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
    </SiteSettingsProvider>
  );
}
