'use client';

import { useEffect, useRef, useState } from 'react';
import {
  RiAwardLine,
  RiHeartPulseLine,
  RiHospitalLine,
  RiTeamLine,
} from 'react-icons/ri';
import { CountUp } from '@/components/motion/count-up';
import { Typewriter } from '@/components/motion/typewriter';
import { cn } from '@/lib/utils';
import type { Locale, StatItem } from '@/types';

const STAT_ICONS = [RiHospitalLine, RiTeamLine, RiAwardLine, RiHeartPulseLine];

export function StatsTimeline({
  title,
  stats,
  locale,
}: {
  title: string;
  stats: StatItem[];
  locale: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1); // -1 waiting, 0 title, 1+ stats

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStep(0);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="container-shell">
      <h2 className="font-heading mx-auto max-w-2xl text-center text-3xl text-navy sm:text-4xl md:text-[2.8rem]">
        <Typewriter text={title} start={step >= 0} onDone={() => setStep(1)} />
      </h2>

   <ul className="mx-auto mt-12 grid max-w-md grid-cols-1 lg:max-w-none lg:grid-cols-4 lg:gap-x-4">
  {stats.map((stat, index) => {
    const Icon = STAT_ICONS[index % STAT_ICONS.length];
    const active = step >= index + 1;

    return (
      <li key={stat.label.en} className="group relative pb-10 last:pb-0 lg:pb-0">
        {/* Connector: vertical on mobile, horizontal on desktop */}
        <span
          aria-hidden
          className={cn(
            "absolute start-7 top-14 bottom-0 w-px origin-top bg-accent/40 transition-transform duration-500 group-last:hidden",
            "lg:start-[calc(50%+2.25rem)] lg:top-7 lg:bottom-auto lg:h-px lg:w-[calc(100%-3.5rem)] lg:origin-left lg:rtl:origin-right",
            step >= index + 2 ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100",
          )}
        />
        <div
          className={cn(
            "flex items-start gap-6 transition-all duration-500 lg:flex-col lg:items-center lg:gap-5 lg:text-center",
            active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-accent/40 bg-white text-accent shadow-soft">
            <Icon className="size-6" aria-hidden />
          </span>
          <div className="min-w-0 flex-1 lg:w-full">
            <p className="font-heading h-[1.1em] text-5xl leading-none text-navy tabular-nums md:text-6xl">
              {active ? (
                <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              ) : null}
            </p>
            <div className="mt-2 text-sm leading-7 font-medium text-muted-foreground md:text-base">
              <Typewriter
                text={stat.label[locale]}
                start={active}
                delay={900}
                onDone={() => setStep(index + 2)}
              />
            </div>
          </div>
        </div>
      </li>
    );
  })}
</ul>
    </div>
  );
}
