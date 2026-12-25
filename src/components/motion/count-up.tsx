"use client";

import { useRef } from "react";
import { useLocale } from "next-intl";
import { gsap, useGSAP } from "./gsap";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/types";

/** Counts up to `value` when scrolled into view. Renders the final number on the server. */
export function CountUp({
  value,
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const locale = useLocale() as Locale;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      //change locale to 'en' for always english
      const format = (n: number) => `${formatNumber(n, 'en', decimals)}${suffix}`;
      el.textContent = format(value);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { value: 0 };
        gsap.to(counter, {
          value,
          duration: 1.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onStart: () => {
            el.textContent = format(0);
          },
          onUpdate: () => {
            el.textContent = format(counter.value);
          },
          onComplete: () => {
            el.textContent = format(value);
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value, locale, suffix, decimals] },
  );

  return (
    <span ref={ref} className={className}>
      {`${formatNumber(value, locale, decimals)}${suffix}`}
    </span>
  );
}
