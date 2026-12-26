"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";
import { formatNumber } from "@/lib/format";

const CELL = 1.1; // digit height in em

/**
 * Odometer counter: digits roll into place when scrolled into view.
 * Renders the final number on the server.
 */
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
  // change 'en' to the current locale for localized digits
  const text = formatNumber(value, "en", decimals);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });

        el.querySelectorAll<HTMLElement>("[data-strip]").forEach((strip, i) => {
          const cells = strip.childElementCount;
          tl.fromTo(
            strip,
            { yPercent: (-100 * (cells - 1)) / cells, filter: "blur(3px)" },
            { yPercent: 0, filter: "blur(0px)", duration: 1.8 + i * 0.4, ease: "expo.out" },
            i * 0.12,
          );
        });

        const suffixEl = el.querySelector("[data-suffix]");
        if (suffixEl) {
          tl.fromTo(
            suffixEl,
            { scale: 0, rotate: -90, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: "back.out(2.5)" },
            1.2,
          );
        }
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [text, suffix], revertOnUpdate: true },
  );

  const cellStyle = { height: `${CELL}em`, lineHeight: `${CELL}em` };

  return (
    <span ref={ref} dir="ltr" className={className}>
      <span className="sr-only">{`${text}${suffix}`}</span>

      <span aria-hidden className="inline-flex justify-center">
        {text.split("").map((char, i) => {
          if (!/\d/.test(char)) {
            return (
              <span key={i} style={cellStyle}>
                {char}
              </span>
            );
          }

          const digit = Number(char);
          // Later digits spin more turns
          const length = (i + 1) * 10 + digit + 1;

          return (
            <span key={`${i}-${char}`} className="block overflow-hidden" style={{ height: `${CELL}em` }}>
              <span data-strip className="block">
                {/* The final digit sits first, so it shows without JavaScript */}
                {Array.from({ length }, (_, n) => (
                  <span key={n} className="block text-center" style={cellStyle}>
                    {(((digit - n) % 10) + 10) % 10}
                  </span>
                ))}
              </span>
            </span>
          );
        })}

        {suffix ? (
          <span data-suffix className="inline-block" style={cellStyle}>
            {suffix}
          </span>
        ) : null}
      </span>
    </span>
  );
}