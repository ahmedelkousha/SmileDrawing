import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { notFound } from 'next/navigation';
import {
  Alexandria,
  El_Messiri,
  Instrument_Serif,
  Inter,
} from 'next/font/google';
import { routing, localeDirection } from '@/i18n/routing';
import { getSiteUrl } from '@/lib/constants';
import '../globals.css';

const elMessiri = El_Messiri({
  variable: '--font-el-messiri',
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

const alexandria = Alexandria({
  variable: '--font-alexandria',
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  const brand = locale === 'ar' ? 'رسمة الابتسامة' : 'Smile Drawing';

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: t('title'), template: `%s | ${brand}` },
    description: t('description'),
    applicationName: brand,
    formatDetection: { telephone: false },
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
        { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
        { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
        { url: '/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
        { url: '/favicon-384x384.png', sizes: '384x384', type: 'image/png' },
      ],
      apple: [
        { url: '/favicon-57x57.png', sizes: '57x57', type: 'image/png' },
        { url: '/favicon-60x60.png', sizes: '60x60', type: 'image/png' },
        { url: '/favicon-72x72.png', sizes: '72x72', type: 'image/png' },
        { url: '/favicon-76x76.png', sizes: '76x76', type: 'image/png' },
        { url: '/favicon-114x114.png', sizes: '114x114', type: 'image/png' },
        { url: '/favicon-120x120.png', sizes: '120x120', type: 'image/png' },
        { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
        { url: '/favicon-152x152.png', sizes: '152x152', type: 'image/png' },
        { url: '/favicon-167x167.png', sizes: '167x167', type: 'image/png' },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${elMessiri.variable} ${alexandria.variable} ${instrumentSerif.variable} ${inter.variable} h-full`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
