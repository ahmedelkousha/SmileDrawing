import { getLocale, getTranslations } from 'next-intl/server';
import {
  RiAwardLine,
  RiHeartPulseLine,
  RiHospitalLine,
  RiTeamLine,
} from 'react-icons/ri';
import { CountUp } from '@/components/motion/count-up';
import { Reveal } from '@/components/motion/reveal';
import { Eyebrow } from '@/components/ui/eyebrow';
import type { Locale, StatItem } from '@/types';

const STAT_ICONS = [RiHospitalLine, RiTeamLine, RiAwardLine, RiHeartPulseLine];

// Ladder steps: indented from the side on small screens, rising towards the end on large ones
// const LADDER_STEPS = ["ms-0 lg:mt-18", "ms-4 lg:ms-0 lg:mt-12", "ms-8 lg:ms-0 lg:mt-6", "ms-12 lg:ms-0 lg:mt-0"];

/** Trust stats band: dark card with glowing counters that enter one step at a time. */
export async function StatsSection({ stats }: { stats: StatItem[] }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: 'home.stats' });

  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-navy-deep p-7 text-white sm:p-10 md:p-14">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            className="absolute inset-0 -z-10 size-full object-cover"
          >
            <source src="/vids/vid.mp4" type="video/mp4" />
          </video>{' '}
          {/* Overlay over the background image */}
          {/* <div aria-hidden className="absolute inset-0 -z-10 backdrop-blur-[1px] bg-navy-deep/70" /> */}
          {/* Drifting light */}
          <div
            aria-hidden
            className="absolute -top-24 -start-24 -z-10 size-80 rounded-full bg-sky/30 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -end-24 -bottom-24 -z-10 size-80 rounded-full bg-accent/25 blur-3xl [animation-delay:-6s]"
          />
          <div className="flex flex-col gap-10">
            <Reveal>
              <Eyebrow tone="dark">{t('eyebrow')}</Eyebrow>
              <h2 className="font-heading mt-4 text-3xl text-white sm:text-4xl md:text-[2.8rem]">
                {t('title')}
              </h2>
              <p className="mt-4 max-w-md text-base leading-8 text-white/75">
                {t('subtitle')}
              </p>
            </Reveal>

            <dl className="grid grid-cols-2 items-start gap-4 lg:grid-cols-4 lg:gap-5">
              {stats.map((stat, index) => {
                const Icon = STAT_ICONS[index % STAT_ICONS.length];
                return (
                  <Reveal
                    key={stat.label.en}
                    delay={0.15 + index * 0.25}
                    className="h-full"
                    // className={LADDER_STEPS[index % LADDER_STEPS.length]}
                  >
                    <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-black/25 p-5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white/10 sm:p-5">
                      <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground transition duration-300 group-hover:scale-110 group-hover:-rotate-12">
                        <Icon className="size-6" aria-hidden />
                      </span>

                      <dt className="order-2 mt-2 text-xs sm:text-sm leading-6 font-medium text-white/70">
                        {stat.label[locale]}
                      </dt>
                      <dd className="font-heading order-1 mt-5 text-4xl leading-none text-white md:text-5xl">
                        <CountUp
                          value={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      </dd>
                      <span
                        aria-hidden
                        className="order-3 mt-4 block h-1 w-8 rounded-full bg-accent transition-all duration-500 group-hover:w-full"
                      />
                    </div>
                  </Reveal>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
