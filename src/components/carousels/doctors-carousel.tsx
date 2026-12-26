"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { RiArrowLeftSLine, RiArrowRightSLine, RiPauseLine, RiPlayLine } from "react-icons/ri";
import { SmartImage } from "@/components/ui/smart-image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Doctor, Locale } from "@/types";

/**
 * Flat center-stage slider copied from the reference video: the row slides
 * horizontally, the centered portrait is full size and every other portrait
 * shrinks to 82% anchored to its bottom edge (no 3D tilt). The shrink is driven
 * by Swiper's per-slide `progress` (see globals.css `.doctors-showcase`).
 */
const SIDE_SHRINK = 0.18;
const SLIDE_SPEED = 1000;
const AUTOPLAY = {
  delay: 1800,
  disableOnInteraction: false,
  pauseOnMouseEnter: true,
} as const;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getReducedMotionOnServer = () => false;

const CONTROL_BUTTON =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition-all duration-300 outline-none hover:border-white hover:bg-white hover:text-navy focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep";

type ProgressSlide = HTMLElement & { progress?: number };
type AutoplayController = SwiperInstance["autoplay"];

/** Active portrait → scale 1; every other portrait → 0.82, morphing with slide progress. */
function applyCenterScale(instance: SwiperInstance) {
  instance.slides.forEach((slide) => {
    const progress = Math.min(Math.abs((slide as ProgressSlide).progress ?? 0), 1);
    slide.style.setProperty("--doctor-scale", (1 - SIDE_SHRINK * progress).toFixed(4));
  });
}

/** Swiper's autoplay keeps a `paused` flag that `start()` does not clear — reset it for clean resumes. */
function startAutoplay(autoplay: AutoplayController) {
  autoplay.paused = false;
  autoplay.start();
}

function stopAutoplay(autoplay: AutoplayController) {
  autoplay.stop();
  autoplay.paused = false;
}

/** True once the wrapper is rendered at the transform Swiper last requested. */
function wrapperReachedTarget(wrapper: HTMLElement) {
  try {
    const target = new DOMMatrixReadOnly(wrapper.style.transform);
    const current = new DOMMatrixReadOnly(getComputedStyle(wrapper).transform);
    return Math.abs(target.m41 - current.m41) < 0.5 && Math.abs(target.m42 - current.m42) < 0.5;
  } catch {
    return false;
  }
}

export function DoctorsCarousel({ doctors }: { doctors: Doctor[] }) {
  const locale = useLocale() as Locale;
  const isRtl = locale === "ar";
  const t = useTranslations("home.doctors");
  const tc = useTranslations("common");
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getReducedMotionOnServer);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const a11y = useMemo(
    () => ({ containerMessage: t("carouselLabel"), prevSlideMessage: tc("prev"), nextSlideMessage: tc("next") }),
    [t, tc],
  );

  useEffect(() => {
    const autoplay = swiper?.autoplay;
    if (!autoplay) return;
    if (reducedMotion || paused) {
      stopAutoplay(autoplay);
      return;
    }
    if (!autoplay.running) {
      startAutoplay(autoplay);
    }
  }, [paused, reducedMotion, swiper]);

  /*
   * Safety net for Swiper's `animating` flag. It is only cleared by
   * `transitionend`; when a transition is skipped (the wrapper already sits at
   * its target as the animation starts) no event fires, `animating` stays true
   * and `loopPreventsSliding` blocks next/prev for good. Once an animation has
   * outlived the slide speed and the wrapper is at its target, close it out.
   */
  useEffect(() => {
    if (!swiper) return;
    const wrapper = swiper.wrapperEl;
    let animatingSince: number | null = null;
    const timer = window.setInterval(() => {
      if (!swiper.animating) {
        animatingSince = null;
        return;
      }
      animatingSince ??= performance.now();
      if (performance.now() - animatingSince < SLIDE_SPEED + 250) return;
      if (wrapperReachedTarget(wrapper)) swiper.transitionEnd(false);
    }, 150);
    return () => window.clearInterval(timer);
  }, [swiper]);

  if (doctors.length === 0) return null;

  const activeDoctor = doctors[activeIndex] ?? doctors[0];
  const PrevIcon = isRtl ? RiArrowRightSLine : RiArrowLeftSLine;
  const NextIcon = isRtl ? RiArrowLeftSLine : RiArrowRightSLine;
  const autoplayActive = !reducedMotion && !paused;

  /* Pause for keyboard users while focus is inside the slider (mouse clicks don't match :focus-visible). */
  const handleFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const autoplay = swiper?.autoplay;
    if (!autoplay || !autoplay.running || !autoplayActive) return;
    stopAutoplay(autoplay);
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    const autoplay = swiper?.autoplay;
    if (!autoplay || autoplay.running || !autoplayActive) return;
    startAutoplay(autoplay);
  };

  /*
   * `slideToLoop` lets Swiper teleport the loop track instantly inside
   * loopFix and defers the animated move to the next frame. If the browser
   * coalesces both transforms into one style change, the target matches the
   * previous painted position, no transition starts and `transitionend` never
   * fires. Reading the computed transform flushes the teleport first so the
   * animated move always has a real starting point.
   */
  const goToDoctor = (index: number) => {
    if (!swiper) return;
    swiper.slideToLoop(index);
    void getComputedStyle(swiper.wrapperEl).transform;
  };

  /*
   * Arrow keys / Home / End steer the slider only while focus is inside it
   * (Swiper's Keyboard module listens on `document` and would otherwise
   * hijack PageUp/PageDown scrolling whenever the stage is in view).
   */
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!swiper || event.altKey || event.ctrlKey || event.metaKey) return;
    const { key } = event;
    if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    if (key === "Home") {
      goToDoctor(0);
    } else if (key === "End") {
      goToDoctor(doctors.length - 1);
    } else if ((key === "ArrowLeft") === isRtl) {
      swiper.slideNext();
    } else {
      swiper.slidePrev();
    }
    /*
     * Loop mode physically moves slides around the DOM; when the slide that
     * holds focus is one of them, the browser drops focus to <body> and the
     * next key press never reaches the carousel. Move focus with the active
     * slide so keyboard users keep steering from wherever they started.
     */
    if (target?.closest(".swiper-slide")) {
      window.requestAnimationFrame(() => {
        rootRef.current?.querySelector<HTMLElement>(".swiper-slide-active a")?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <div
      ref={rootRef}
      className="doctors-showcase relative isolate overflow-hidden bg-cta py-10 text-white sm:py-12 md:py-16"
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
    >
      <div className="relative mx-auto w-full max-w-[1460px]">

        <Swiper
          key={locale}
          id={id}
          dir={isRtl ? "rtl" : "ltr"}
          modules={[A11y, Autoplay]}
          aria-label={t("carouselLabel")}
          slidesPerView="auto"
          spaceBetween={28}
          centeredSlides
          loop
          watchSlidesProgress
          /*
           * Reduced motion: jump instantly (speed 0). CSS's 0.01ms transition
           * override would otherwise swallow Swiper's `transitionend` and leave
           * it stuck in `animating` after the first slide change.
           */
          speed={reducedMotion ? 0 : SLIDE_SPEED}
          grabCursor
          autoplay={AUTOPLAY}
          a11y={a11y}
          className="doctors-swiper"
          onSwiper={(instance) => {
            setSwiper(instance);
            setActiveIndex(instance.realIndex);
            applyCenterScale(instance);
          }}
          onProgress={applyCenterScale}
          onSetTransition={(instance, duration) => {
            instance.slides.forEach((slide) => {
              slide.style.transitionDuration = `${duration}ms`;
            });
          }}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        >
          {doctors.map((doctor) => (
            <SwiperSlide key={doctor.slug}>
              <Link
                href={`/doctors/${doctor.slug}`}
                className="group block rounded-[1.75rem] outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <div className="relative aspect-[9/10] overflow-hidden rounded-[1.75rem] bg-sky-pale shadow-float ring-1 ring-white/10 select-none cursor-grab">
                  <SmartImage
                    src={doctor.photoUrl}
                    alt={doctor.name[locale]}
                    fill
                    sizes="(min-width: 1324px) 384px, (min-width: 746px) 29vw, 216px"
                    draggable={false}
                    className="scale-90 object-cover object-top transition-transform duration-700 group-hover:scale-[0.94]"
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="container-shell relative mt-6 md:mt-8">
        <div className="mx-auto max-w-xl text-center">
          {/* The link stays mounted (so focus on it survives slide changes); only the keyed text re-animates. */}
          <Link
            href={`/doctors/${activeDoctor.slug}`}
            className="group inline-flex flex-col items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-navy-deep"
          >
            <span key={activeDoctor.slug} className="animate-rise flex flex-col items-center">
              <span className="font-heading text-2xl text-white sm:text-[1.7rem]">{activeDoctor.name[locale]}</span>
              <span className="mt-1.5 text-sm leading-6 text-white/75 md:text-[0.95rem]">{activeDoctor.specialty[locale]}</span>
            </span>
          </Link>
        </div>

        {/* <div className="mt-4 flex items-center justify-center gap-2 sm:gap-3">
          <button type="button" aria-label={tc("prev")} aria-controls={id} onClick={() => swiper?.slidePrev()} className={CONTROL_BUTTON}>
            <PrevIcon className="size-5" aria-hidden />
          </button>

          <div className="mx-1 flex items-center gap-1.5 sm:mx-2">
            {doctors.map((doctor, index) => {
              const current = index === activeIndex;
              return (
                <button
                  key={doctor.slug}
                  type="button"
                  aria-label={t("goTo", { name: doctor.name[locale] })}
                  aria-current={current ? "true" : undefined}
                  onClick={() => goToDoctor(index)}
                  className={cn(
                    "relative h-2 rounded-full outline-none transition-all duration-300 before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-[''] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep",
                    current ? "w-7 bg-accent-strong" : "w-2 bg-white/35 hover:bg-white/60",
                  )}
                />
              );
            })}
          </div>

          <button type="button" aria-label={tc("next")} aria-controls={id} onClick={() => swiper?.slideNext()} className={CONTROL_BUTTON}>
            <NextIcon className="size-5" aria-hidden />
          </button>

          {!reducedMotion ? (
            <button
              type="button"
              aria-label={paused ? t("play") : t("pause")}
              onClick={() => setPaused((value) => !value)}
              className={cn(CONTROL_BUTTON, "ms-1 sm:ms-2")}
            >
              {paused ? <RiPlayLine className="size-5" aria-hidden /> : <RiPauseLine className="size-5" aria-hidden />}
            </button>
          ) : null}
        </div> */}
      </div>
    </div>
  );
}
