"use client";

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { RiDragMove2Line } from "react-icons/ri";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeImageUrl: string;
  afterImageUrl: string;
  /** Short description of the case, used in image alt text. */
  caption: string;
  className?: string;
  sizes?: string;
};

const STEP = 4;

/**
 * Before/after comparison with a draggable divider. "Before" sits on the reading-start
 * side (left in LTR, right in RTL). Works with pointer drag and keyboard arrows.
 */
export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  caption,
  className,
  sizes = "(min-width: 1024px) 400px, 92vw",
}: BeforeAfterSliderProps) {
  const locale = useLocale();
  const t = useTranslations("gallery");
  const rtl = locale === "ar";
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(50);

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = rtl ? (rect.right - clientX) / rect.width : (clientX - rect.left) / rect.width;
    setPosition(Math.min(100, Math.max(0, ratio * 100)));
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Keep Swiper and other parents from hijacking the drag.
    event.stopPropagation();
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) updateFromClientX(event.clientX);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    const visualStep = STEP * (rtl ? -1 : 1);
    if (event.key === "ArrowRight") next = position + visualStep;
    else if (event.key === "ArrowLeft") next = position - visualStep;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 100;
    if (next === null) return;
    event.preventDefault();
    setPosition(Math.min(100, Math.max(0, next)));
  };

  // Keep the "before" layer as the base and show the "after" layer on the end side of the divider.
  const afterClip = rtl ? `inset(0 ${position}% 0 0)` : `inset(0 0 0 ${position}%)`;

  return (
    <div
      ref={trackRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn(
        "swiper-no-swiping relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-2xl bg-navy select-none",
        className,
      )}
    >
      <SmartImage
        src={beforeImageUrl}
        alt={`${t("before")} — ${caption}`}
        fill
        draggable={false}
        sizes={sizes}
        className="pointer-events-none object-cover"
      />
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: afterClip }}>
        <SmartImage
          src={afterImageUrl}
          alt={`${t("after")} — ${caption}`}
          fill
          draggable={false}
          sizes={sizes}
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute start-3 top-3 z-10 rounded-full bg-navy/70 px-3 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
        {t("before")}
      </span>
      <span className="pointer-events-none absolute end-3 top-3 z-10 rounded-full bg-accent/95 px-3 py-1 text-[0.7rem] font-semibold text-accent-foreground shadow-soft">
        {t("after")}
      </span>

      <div
        role="slider"
        tabIndex={0}
        aria-label={t("sliderAria")}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}%`}
        onKeyDown={onKeyDown}
        style={{ insetInlineStart: `${position}%` }}
        className="group/slider absolute inset-y-0 z-20 w-11 -translate-x-1/2 cursor-ew-resize touch-none rounded-full outline-none rtl:translate-x-1/2 focus-visible:outline-none"
      >
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-white shadow-soft" />
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-float ring-2 ring-white/60 transition-transform duration-200 group-focus-visible/slider:scale-110 group-focus-visible/slider:ring-4 group-focus-visible/slider:ring-accent"
        >
          <RiDragMove2Line className="size-5" />
        </span>
      </div>
    </div>
  );
}