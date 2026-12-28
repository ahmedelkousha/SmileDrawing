import { getTranslations } from 'next-intl/server';
import { RiArrowRightLine } from 'react-icons/ri';
import { DoctorsCarousel } from '@/components/carousels/doctors-carousel';
import { Reveal } from '@/components/motion/reveal';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Link } from '@/i18n/navigation';
import type { Doctor } from '@/types';
import { PiToothDuotone } from 'react-icons/pi';
import { SmartImage } from '../ui/smart-image';

/**
 * Home doctors section: headline → dark center-stage carousel → "meet our
 * doctors" block with the decorated link to the full doctors page.
 */
export async function DoctorsPreview({ doctors }: { doctors: Doctor[] }) {
  if (doctors.length === 0) return null;
  const t = await getTranslations('home.doctors');

  return (
    <section
      className="relative pt-8 pb-16 md:pt-12 md:pb-24"
      aria-labelledby="home-doctors-title"
    >
      <div className="container-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h2
            id="home-doctors-title"
            className="font-heading mt-4 text-3xl text-foreground sm:text-4xl md:text-[2.7rem]"
          >
            {t('headline')}
          </h2>
        </Reveal>
      </div>
      {/* <img
        className="px-2 block mx-auto drop-shadow-2xl lg:max-w-5xl translate-y-2 sm:translate-y-8"
        src="/images/doctors/doctors.webp"
        alt=""
      /> */}
      <SmartImage
        src="/images/doctors/doctors.webp"
        alt="clinic doctors"
        width={1200}
        height={600}
        draggable={false}
        className="px-2 block mx-auto drop-shadow-2xl lg:max-w-5xl translate-y-2 sm:translate-y-8"
      />

      <DoctorsCarousel doctors={doctors} />

      <div className="relative container-shell">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] px-6 h-96 text-center text-white shadow-card md:px-14 py-12 mt-18">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-9 size-full bg-accent-foreground/27 backdrop-blur-[2px]"
            />
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
              className="absolute inset-0 -z-10 aspect-video size-full object-cover object-center"
            >
              <source src="/vids/dentist-compressed.mp4" type="video/mp4" />
            </video>
            {/* Inner champagne frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-3 -z-10 rounded-[2rem] border border-accent-strong/25"
            />
            {/* Soft glows */}
            {/* <div aria-hidden className="pointer-events-none absolute -top-24 -start-24 -z-10 size-72 rounded-full bg-sky/30 blur-3xl" /> */}
            {/* <div aria-hidden className="pointer-events-none absolute -end-24 -bottom-24 -z-10 size-72 rounded-full bg-accent/30 blur-3xl" /> */}
            {/* Watermark */}
            {/* <PiToothDuotone
              aria-hidden
              className="pointer-events-none absolute -end-8 -top-8 -z-10 size-56 rotate-12 text-white/5"
            /> */}

            <div className="mx-auto flex max-w-2xl flex-col items-center justify-between h-full">
              {/* <span
                aria-hidden
                className="grid size-14 place-items-center rounded-full border border-accent-strong/40 text-accent-strong"
              >
                <PiToothDuotone className="size-7" />
              </span> */}

              {/* <span
                aria-hidden
                className="mt-5 h-px w-16 bg-accent-strong/60"
                /> */}
              <div>
                <h2 className="font-heading text-balance text-3xl text-white sm:text-4xl md:text-[2.8rem]">
                  {t('title')}
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-7 text-white/80 md:text-base md:leading-8">
                  {t('subtitle')}
                </p>
              </div>
              <Link
                href="/doctors"
                className="group inline-flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-accent py-2 ps-7 pe-2 text-base font-bold text-accent-foreground outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-hover hover:shadow-float focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy active:scale-[0.98] sm:w-auto"
              >
                {t('cta')}
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-accent">
                  <RiArrowRightLine
                    aria-hidden
                    className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
