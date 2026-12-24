"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { gsap, useGSAP } from "./gsap";
import { cn } from "@/lib/utils";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

/** Direction-aware horizontal offset: "start" always enters from the reading-start side. */
function horizontalOffset(direction: "start" | "end", distance: number, rtl: boolean) {
  const sign = direction === "start" ? -1 : 1;
  return (rtl ? -sign : sign) * distance;
}

export type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Vertical travel in px (0 disables). */
  y?: number;
  /** Slide in horizontally from the logical start/end side. */
  direction?: "start" | "end";
  /** Horizontal travel in px when `direction` is set. */
  distance?: number;
  delay?: number;
  duration?: number;
};

/** Fades + slides a single block into view on scroll (skipped for reduced motion). */
export function Reveal({
  children,
  className,
  style,
  y = 28,
  direction,
  distance = 36,
  delay = 0,
  duration = 0.8,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rtl = useLocale() === "ar";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo(
          el,
          {
            autoAlpha: 0,
            y,
            x: direction ? horizontalOffset(direction, distance, rtl) : 0,
          },
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            duration,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [rtl, y, direction, distance, delay, duration] },
  );

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export type StaggerProps = {
  children: ReactNode;
  className?: string;
  /**
   * Extra class applied to each direct child wrapper (the animated element).
   * The wrapper stretches to the row height in grid/flex parents, so children
   * can use `h-full` to line up cards in the same row.
   */
  itemClassName?: string;
  y?: number;
  direction?: "start" | "end";
  distance?: number;
  stagger?: number;
  duration?: number;
};

/**
 * Staggers the direct children of the wrapper as they scroll into view.
 * Don't wrap Swiper slides with this — use it on static grids/lists only.
 */
export function Stagger({
  children,
  className,
  itemClassName,
  y = 26,
  direction,
  distance = 28,
  stagger = 0.09,
  duration = 0.75,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rtl = useLocale() === "ar";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.fromTo(
          Array.from(el.children),
          {
            autoAlpha: 0,
            y,
            x: direction ? horizontalOffset(direction, distance, rtl) : 0,
          },
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            duration,
            stagger,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [rtl, y, direction, distance, stagger, duration] },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <div key={index} className={cn(itemClassName)}>
            {child}
          </div>
        ))
      ) : (
        <div className={cn(itemClassName)}>{children}</div>
      )}
    </div>
  );
}
