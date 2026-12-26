import { getLocale, getTranslations } from 'next-intl/server';
import { FaWhatsapp } from 'react-icons/fa6';
import { RiArrowRightLine } from 'react-icons/ri';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { Locale, SiteSettings } from '@/types';

/** Home hero: background image with headline, subtitle and two actions. */
export async function HeroSection({
  settings,
  whatsappUrl,
}: {
  settings: SiteSettings;
  whatsappUrl: string;
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: 'home.hero' });

  return (
    <section className="relative flex h-svh items-start sm:items-center overflow-hidden pt-28 pb-16 text-white ">
      {/* Full-bleed photo. Mirrored in English so the family sits on the reading-end side, away from the headline. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-[url('/images/hero-mobile.png')] bg-cover bg-top sm:bg-bottom sm:bg-[url('/images/hero-desktop2.png')]",
          locale === 'en' && '-scale-x-100'
        )}
      />

      {/* Light scrim: full tint on phones, a soft gradient from the text side from sm up. */}
      {/* <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-navy-deep/45 sm:bg-transparent sm:via-navy-deep/20 sm:to-transparent',
          locale === 'en'
            ? 'sm:bg-linear-to-r sm:from-navy-deep/65'
            : 'sm:bg-linear-to-l sm:from-navy-deep/65'
        )}
      /> */}

      <div className="container-shell h-full sm:h-auto max-w-full relative z-10">
        <div className="h-full max-w-2xl flex flex-col items-center justify-between sm:items-start">
          <Reveal>
            <h1 className="hidden sm:block font-heading mt-[5%] sm:mt-0 text-center sm:text-start text-6xl text-white sm:text-7xl md:text-8xl xl:text-9xl">
              {settings.hero.titleLine1[locale]}
              <span className="mt-1 block text-accent-strong">
                {settings.hero.titleLine2[locale]}
              </span>
            </h1>
            <span className="sm:hidden block font-heading font-bold mt-[1%] sm:mt-0 text-center sm:text-start text-[2.1rem] text-accent-strong sm:text-7xl md:text-8xl xl:text-9xl">
              {settings.hero.titleLine1[locale]}{' '}
              {settings.hero.titleLine2[locale]}
            </span>
            <p className="mt-0 sm:mt-6 max-w-xl text-center sm:text-start text-sm sm:text-base leading-4 sm:leading-6 text-white/80 md:text-lg">
              {settings.hero.subtitle[locale]}
            </p>
          </Reveal>

            <Reveal delay={0.16} className="mt-8 mb-8 sm:mb-0">
              <div className="flex flex-row flex-wrap w-full gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'grow sm:w-auto'
                  )}
                >
                  <FaWhatsapp className="size-5" aria-hidden />
                  {t('ctaPrimary')}
                </a>
                <Link
                  href="/services"
                  className={cn(
                    buttonVariants({ variant: 'outline-light', size: 'lg' }),
                    'grow sm:w-auto'
                  )}
                >
                  {t('ctaSecondary')}
                  <RiArrowRightLine
                    className="size-4 rtl:rotate-180"
                    aria-hidden
                  />
                </Link>
              </div>
            </Reveal>
      
        </div>
      </div>
    </section>
  );
}
