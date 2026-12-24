"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { RiArrowLeftLine } from "react-icons/ri";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

const REDIRECT_DELAY_MS = 2000;

/**
 * Shown after a valid form submit: explains that WhatsApp is opening, then opens
 * the prefilled wa.me link in a new tab. Keeps a manual link and a way back.
 */
export function RedirectOverlay({ url, onBack }: { url: string; onBack: () => void }) {
  const t = useTranslations("forms");
  const manualRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    manualRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onBack();
    };
    document.addEventListener("keydown", onKeyDown);

    // Open WhatsApp after a short pause so the visitor sees what is happening.
    // A programmatic anchor click keeps `noopener` semantics (window.open + noopener returns null).
    const timer = window.setTimeout(() => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [url, onBack]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="redirect-title"
      aria-describedby="redirect-text"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/85 p-4 backdrop-blur-sm"
    >
      <div className="animate-rise relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-card p-7 text-center shadow-float sm:p-9">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-sky-pale to-transparent"
        />

        <div className="relative mx-auto grid size-18 place-items-center">
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp/30 [animation-duration:1.8s]" />
          <span className="relative grid size-18 place-items-center rounded-full bg-whatsapp text-white shadow-soft">
            <FaWhatsapp className="size-9" aria-hidden />
          </span>
        </div>

        <Eyebrow className="relative mt-6">{t("redirecting.eyebrow")}</Eyebrow>
        <h2 id="redirect-title" className="font-heading relative mt-4 text-2xl text-foreground sm:text-3xl">
          {t("redirecting.title")}
        </h2>
        <p id="redirect-text" className="relative mt-3 text-sm leading-7 text-muted-foreground">
          {t("redirecting.text")}
        </p>

        <div className="relative mt-7 flex flex-col gap-3">
          <a
            ref={manualRef}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "w-full")}
          >
            <FaWhatsapp className="size-5" aria-hidden />
            {t("redirecting.manual")}
          </a>
          <button type="button" onClick={onBack} className={cn(buttonVariants({ variant: "ghost", size: "md" }), "w-full")}>
            <RiArrowLeftLine className="size-4 rtl:rotate-180" aria-hidden />
            {t("redirecting.back")}
          </button>
        </div>
      </div>
    </div>
  );
}
