import { HeroBackdrop } from '@/components/ui/hero-backdrop';
import { Eyebrow } from '@/components/ui/eyebrow';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

/**
 * Services page hero: a large two-line display title with the supporting
 * paragraph beside it on desktop (stacked above it on phones).
 */
export function ServicesHeroHome({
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
    <section className="relative overflow-hidden text-white rounded-3xl">
      <div className="container-shell relative z-10 px-4 pt-16 pb-4 sm:pt-70 sm:pb-10">
         <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-hidden
                      className="absolute inset-0 -z-10 aspect-video size-full object-cover object-center"
                    >
                      <source src="/vids/vid.mp4" type="video/mp4" />
                    </video>
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}

        <div className="mt-7 grid gap-7 lg:grid-cols-12 lg:items-center text-center sm:text-start lg:gap-12">
          <h1
            className={cn(
              'font-heading text-white lg:col-span-8',
              isArabic
                ? 'text-[1.8rem] sm:text-[2.5rem] lg:text-[2.8rem] xl:text-[3rem]'
                : 'text-[1.8rem] sm:text-[2.5rem] lg:text-[2.35rem] xl:text-[3rem]'
            )}
          >
            {titleLine1}{' '}<span className="text-accent-strong">{titleLine2}</span>
          </h1>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-lg border-t border-white/20 pt-5 text-[0.7rem] leading-8 text-white/85 md:text-sm md:leading-9 lg:max-w-none lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
