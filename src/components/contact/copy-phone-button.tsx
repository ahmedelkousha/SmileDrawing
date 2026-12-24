"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { RiCheckLine, RiFileCopyLine } from "react-icons/ri";
import { cn } from "@/lib/utils";

/** Small icon button that copies a phone number to the clipboard with a check-mark confirmation. */
export function CopyPhoneButton({ value, className }: { value: string; className?: string }) {
  const t = useTranslations("contact.info");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context / permission) — nothing to confirm.
    }
  };

  const label = copied ? t("copied") : t("copyPhone");

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${label}: ${value}`}
      title={label}
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        copied
          ? "border-sky bg-sky-pale text-sky-strong"
          : "border-border bg-background text-muted-foreground hover:border-sky hover:text-sky-strong",
        className,
      )}
    >
      {copied ? <RiCheckLine className="size-4" aria-hidden /> : <RiFileCopyLine className="size-4" aria-hidden />}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t("copied") : ""}
      </span>
    </button>
  );
}
