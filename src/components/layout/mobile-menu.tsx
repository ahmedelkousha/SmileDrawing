"use client";

import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { RiCalendarLine, RiPhoneLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { buttonVariants } from "@/components/ui/button";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  pathname: string;
  bookHref: string;
  onNavigate: () => void;
};

/** Full-screen sliding navigation panel for small screens (rendered under the fixed header). */
export function MobileMenu({ open, pathname, bookHref, onNavigate }: MobileMenuProps) {
  const { settings, whatsappUrl } = useSiteSettings();
  const t = useTranslations("nav");
  const tc = useTranslations("common");

  if (!open) return null;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t("menu")}
      className="fixed inset-0 z-40 overflow-y-auto bg-hero pt-24 pb-10 text-white xl:hidden"
    >
      <nav aria-label={t("menu")} className="container-shell">
        <ul className="flex flex-col gap-1">
          {mainNav.map((item, index) => (
            <li
              key={item.href}
              className="animate-rise border-b border-white/10"
              style={{ animationDelay: `${index * 35}ms` }}
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between py-3.5 font-heading text-2xl transition-colors hover:text-accent-strong",
                  isActive(item.href) ? "text-accent-strong" : "text-white",
                )}
              >
                {t(item.key)}
                <span aria-hidden className="text-sm text-white/35">
                  0{index + 1}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3">
          <Link href={bookHref} onClick={onNavigate} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
            <RiCalendarLine className="size-5" aria-hidden />
            {t("bookNow")}
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "w-full")}
          >
            <FaWhatsapp className="size-5" aria-hidden />
            {tc("whatsapp")}
          </a>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/60">
          <RiPhoneLine className="size-4" aria-hidden />
          <span dir="ltr">{settings.phones[0]}</span>
        </p>
      </nav>
    </div>
  );
}
