"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { RiCheckLine, RiLinksLine } from "react-icons/ri";
import { buildWhatsAppShareLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const buttonClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-sky hover:text-sky-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function ShareLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={buttonClass}>
      {children}
    </a>
  );
}

/** Share buttons for blog articles: WhatsApp, X, Facebook, LinkedIn + copy link. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const t = useTranslations("blog.post");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard permission denied — select the URL so the visitor can copy manually.
      window.prompt(t("copyLink"), url);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="me-1 text-sm font-semibold text-foreground">{t("shareTitle")}:</span>
      <ShareLink href={buildWhatsAppShareLink(`${title}\n${url}`)} label={t("shareWhatsapp")}>
        <FaWhatsapp className="size-[1.1rem]" aria-hidden />
      </ShareLink>
      <ShareLink
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        label={t("shareX")}
      >
        <FaXTwitter className="size-4" aria-hidden />
      </ShareLink>
      <ShareLink href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} label={t("shareFacebook")}>
        <FaFacebookF className="size-4" aria-hidden />
      </ShareLink>
      <ShareLink
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        label={t("shareLinkedin")}
      >
        <FaLinkedinIn className="size-4" aria-hidden />
      </ShareLink>
      <button
        type="button"
        onClick={copy}
        aria-label={t("copyLink")}
        title={copied ? t("copied") : t("copyLink")}
        className={cn(buttonClass, copied && "border-sky bg-sky-pale text-sky-strong")}
      >
        {copied ? <RiCheckLine className="size-4" aria-hidden /> : <RiLinksLine className="size-4" aria-hidden />}
      </button>
      <span role="status" aria-live="polite" className={cn("text-xs font-semibold text-sky-strong", !copied && "sr-only")}>
        {copied ? t("copied") : ""}
      </span>
    </div>
  );
}
