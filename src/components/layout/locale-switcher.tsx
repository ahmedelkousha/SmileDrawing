"use client";

import { useLocale, useTranslations } from "next-intl";
import { RiGlobalLine } from "react-icons/ri";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** Switches between /ar and /en while staying on the current page. */
export function LocaleSwitcher({ solid }: { solid: boolean }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const target = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={target}
      aria-label={t("switchLanguage")}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-md border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        solid
          ? "border-border bg-card text-navy hover:border-sky hover:text-sky-strong focus-visible:ring-ring"
          : "border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20 focus-visible:ring-white",
      )}
    >
      <RiGlobalLine className="size-4" aria-hidden />
      <span>{t("languageName")}</span>
    </Link>
  );
}
