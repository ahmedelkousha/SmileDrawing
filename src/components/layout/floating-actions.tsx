"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { RiArrowUpLine } from "react-icons/ri";
import { buildGeneralInquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

/** Floating WhatsApp shortcut and back-to-top button; both appear after scrolling. */
export function FloatingActions({ whatsappNumber }: { whatsappNumber: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("floating");
  const [showWhatsApp, setShowWhatsApp] = useState(false);
const [showTop, setShowTop] = useState(false);

useEffect(() => {
  const onScroll = () => {
    setShowWhatsApp(window.scrollY > 420);
    setShowTop(window.scrollY > 820);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []);

  const whatsappHref = buildWhatsAppLink({
    phone: whatsappNumber,
    message: buildGeneralInquiryMessage(locale),
  });

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  // `invisible` also removes the buttons from clicks and keyboard focus
 const reveal = (show: boolean) =>
  show
    ? "pointer-events-auto visible translate-y-0 opacity-100"
    : "invisible translate-y-3 opacity-0";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex items-center justify-between px-4">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("whatsapp")}
        className={cn(
          "relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-float transition-all duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
          reveal(showWhatsApp),
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.6s] motion-reduce:hidden"
        />
        <FaWhatsapp className="size-7" aria-hidden />
      </a>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t("scrollTop")}
        className={cn(
          "grid size-11 place-items-center rounded-full border border-border bg-card text-navy shadow-soft transition-all duration-300 hover:border-sky hover:text-sky-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
          reveal(showTop),
        )}
      >
        <RiArrowUpLine className="size-5" aria-hidden />
      </button>
    </div>
  );
}