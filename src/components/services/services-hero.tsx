import { HeroBackdrop } from '@/components/ui/hero-backdrop';
import { Eyebrow } from '@/components/ui/eyebrow';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

/**
 * Services page hero: a large two-line display title with the supporting
 * paragraph beside it on desktop (stacked above it on phones).
 */
export function ServicesHero({
  locale,
  eyebrow,
  titleLine1,
  titleLine2,
  description,
}: {
  locale: Locale;
  eyebrow?: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
}) {
  const isArabic = locale === 'ar';

  return (
    <section className="relative overflow-hidden bg-hero pt-36 sm:pb-16 text-white md:pt-44 md:pb-24">
      <HeroBackdrop />
      <div className="container-shell text-center sm:text-start relative z-10">
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}

        <div className="mt-7 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            className={cn(
              'font-heading text-white lg:col-span-8',
              isArabic
                ? 'text-[2.2rem] sm:text-[2.5rem] lg:text-[2.8rem] xl:text-[3rem]'
                : 'text-[2.2rem] sm:text-[2.5rem] lg:text-[2.35rem] xl:text-[3rem]'
            )}
          >
            {titleLine1}{' '}<span className="text-accent-strong">{titleLine2}</span>
          </h1>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-lg hidden sm:block sm:border-t border-white/20 pt-5 text-sm leading-8 text-white/85 md:text-sm md:leading-9 lg:max-w-none lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
