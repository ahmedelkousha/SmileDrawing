"use client";

import { useId, useState, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { useLocale, useTranslations } from "next-intl";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { cn } from "@/lib/utils";

type ResponsiveView = {
  base: number;
  sm?: number;
  lg?: number;
};

type CarouselProps = {
  items: ReactNode[];
  ariaLabel: string;
  perView: ResponsiveView;
  spaceBetween?: number;
  tone?: "light" | "dark";
  className?: string;
  slideClassName?: string;
  /** Let slides stretch to the tallest slide so mixed-height cards line up. */
  equalHeight?: boolean;
  /** Advance slides automatically. */
  autoplay?: boolean;
  /** Time each slide stays, in ms. */
  autoplayDelay?: number;
};

const NAV_BUTTON_BASE =
  "grid size-11 place-items-center rounded-full border transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35";

const NAV_TONES = {
  light:
    "border-border bg-card text-foreground shadow-soft hover:border-navy hover:bg-navy hover:text-white focus-visible:ring-ring disabled:hover:border-border disabled:hover:bg-card disabled:hover:text-foreground",
  dark:
    "border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-navy focus-visible:ring-white disabled:hover:border-white/20 disabled:hover:bg-white/10 disabled:hover:text-white",
} as const;

/**
 * SwiperJS carousel used for the home-page services / doctors / posts / testimonials
 * and the featured results. RTL-aware: Swiper re-initializes per locale with `dir="rtl"`.
 */
export function Carousel({
  items,
  ariaLabel,
  perView,
  spaceBetween = 10,
  tone = "light",
  className,
  slideClassName,
  equalHeight = false,
  autoplay = true,
  autoplayDelay = 3500,
}: CarouselProps) {
  const locale = useLocale();
  const t = useTranslations("common");
  const isRtl = locale === "ar";
  const id = useId();
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  if (items.length === 0) return null;

  const sync = (instance: SwiperInstance) => {
    setAtStart(instance.isBeginning);
    setAtEnd(instance.isEnd);
  };

  const breakpoints: Record<number, { slidesPerView: number; spaceBetween: number }> = {};
  if (perView.sm) breakpoints[640] = { slidesPerView: perView.sm, spaceBetween };
  if (perView.lg) breakpoints[1024] = { slidesPerView: perView.lg, spaceBetween };

  const PrevIcon = isRtl ? RiArrowRightSLine : RiArrowLeftSLine;
  const NextIcon = isRtl ? RiArrowLeftSLine : RiArrowRightSLine;

  return (
    <div
      className={cn("carousel", className)}
      onFocus={(e) => {
        // Pause for keyboard users only, not after mouse clicks
        if (e.target.matches(":focus-visible")) swiper?.autoplay?.pause();
      }}
      onBlur={() => swiper?.autoplay?.resume()}
    >
      <div className="mb-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          aria-label={t("prev")}
          aria-controls={id}
          disabled={!swiper || atStart}
          onClick={() => swiper?.slidePrev()}
          className={cn(NAV_BUTTON_BASE, NAV_TONES[tone])}
        >
          <PrevIcon className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          aria-label={t("next")}
          aria-controls={id}
          disabled={!swiper || atEnd}
          onClick={() => swiper?.slideNext()}
          className={cn(NAV_BUTTON_BASE, NAV_TONES[tone])}
        >
          <NextIcon className="size-5" aria-hidden />
        </button>
      </div>

      <Swiper
        key={locale}
        id={id}
        dir={isRtl ? "rtl" : "ltr"}
        modules={[A11y, Keyboard, Autoplay]}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ containerMessage: ariaLabel, prevSlideMessage: t("prev"), nextSlideMessage: t("next") }}
        autoplay={
          autoplay
            ? { delay: autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: true }
            : false
        }
        rewind={autoplay}
        speed={700}
        slidesPerView={perView.base}
        spaceBetween={spaceBetween}
        breakpoints={breakpoints}
        onSwiper={(instance) => {
          setSwiper(instance);
          sync(instance);
        }}
        onAfterInit={(instance) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            instance.autoplay?.stop();
          }
        }}
        onSlideChange={sync}
        onResize={sync}
        onBreakpoint={sync}
      >
        {items.map((item, index) => (
          <SwiperSlide
            key={index}
            className={slideClassName}
            style={equalHeight ? { height: "auto" } : undefined}
          >
            {item}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}