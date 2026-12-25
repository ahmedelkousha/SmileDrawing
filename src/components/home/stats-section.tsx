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
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-navy-deep p-3 text-white sm:p-10 md:p-14">
          {/* Overlay over the background image */}
          {/* <div aria-hidden className="absolute inset-0 -z-10 backdrop-blur-[1px] bg-navy-deep/70" /> */}
          {/* Drifting light */}
          {/* <div
            aria-hidden
            className="absolute -top-24 -start-24 -z-10 size-80 rounded-full bg-sky/30 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -end-24 -bottom-24 -z-10 size-80 rounded-full bg-accent/25 blur-3xl [animation-delay:-6s]"
          /> */}
          <div className="flex flex-col gap-10">
            <Reveal>
              {/* <Eyebrow tone="dark">{t('eyebrow')}</Eyebrow> */}
              <h2 className="font-heading text-center sm:text-start mt-4 text-3xl text-white sm:text-4xl md:text-[2.8rem]">
                {t('title')}
              </h2>
              {/* <p className="mt-4 max-w-md text-base leading-8 text-white/75">
                {t('subtitle')}
              </p> */}
            </Reveal>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
              className="block rounded-2xl sm:absolute inset-0 sm:-z-10 aspect-video sm:size-full object-cover"
            >
              <source src="/vids/vid.mp4" type="video/mp4" />
            </video>
            <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/15 bg-navy-deep/45 backdrop-blur-xs lg:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = STAT_ICONS[index % STAT_ICONS.length];
                return (
                  <Reveal
                    key={stat.label.en}
                    delay={0.15 + index * 0.15}
                    className="h-full border-white/10 [&:nth-child(even)]:border-s [&:nth-child(n+3)]:border-t lg:[&:not(:first-child)]:border-s lg:[&:nth-child(n+3)]:border-t-0"
                  >
                    <div className="group relative flex h-full flex-col items-center px-3 py-8 text-center transition-colors duration-500 hover:bg-white/5 md:py-10">
                      {/* Champagne hairline that appears on hover */}
                      <span
                        aria-hidden
                        className="absolute inset-x-8 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent-strong to-transparent transition-transform duration-700 group-hover:scale-x-100"
                      />
                      <span
                        aria-hidden
                        className="order-1 grid size-11 place-items-center rounded-full border border-accent-strong/40 text-accent-strong"
                      >
                        <Icon className="size-5" />
                      </span>
                      <dd className="font-heading order-2 mt-5 text-5xl leading-none text-white tabular-nums md:text-6xl">
                        <CountUp
                          value={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      </dd>
                      <span
                        aria-hidden
                        className="order-3 mt-4 h-px w-10 bg-accent-strong/60"
                      />
                      <dt className="order-4 mt-3 text-xs leading-6 text-white/75 sm:text-sm">
                        {stat.label[locale]}
                      </dt>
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
