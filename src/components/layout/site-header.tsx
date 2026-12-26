"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { RiCalendarLine, RiCloseLine, RiMenuLine } from "react-icons/ri";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { Locale, LocalizedString } from "@/types";
import { HeaderTopBar, type SocialLinks } from "./header-top-bar";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";

type SiteHeaderProps = {
  logoUrl: string;
  logoWhiteUrl: string;
  clinicName: LocalizedString;
  phone: string;
  whatsappUrl: string;
  hours: LocalizedString;
  socials: SocialLinks;
  address: LocalizedString;
  mapLink: string;
};

const CONTROL_BASE =
  "grid size-11 shrink-0 place-items-center transition-colors";

/** Fixed header: transparent over dark heroes, solid card background after scrolling. */
export function SiteHeader({ logoUrl, logoWhiteUrl, clinicName, phone, whatsappUrl, hours, socials, address, mapLink }: SiteHeaderProps) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the menu when the route changes (state adjustment during render, no effect needed).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const logoSizes = "(min-width: 768px) 176px, 144px";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid ? "bg-card/95 shadow-soft backdrop-blur-xl" : "bg-transparent",
        )}
      >
<HeaderTopBar
  hours={hours[locale]}
  address={address[locale]}
  mapLink={mapLink}
  socials={socials}
  collapsed={solid}
/>
        <div className="container-shell flex h-20 items-center justify-between gap-3 lg:h-[5.5rem]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="relative block h-20 w-22 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring md:w-30"
            aria-label={t("home")}
          >
            <Image
              src={logoUrl}
              alt={clinicName[locale]}
              fill
              sizes={logoSizes}
              priority
              className={cn(
                "object-contain object-left transition-opacity duration-300 rtl:object-right",
                solid ? "opacity-100" : "opacity-0",
              )}
            />
            <Image
              src={logoWhiteUrl}
              alt=""
              aria-hidden
              fill
              sizes={logoSizes}
              priority
              className={cn(
                "object-contain object-left transition-opacity duration-300 rtl:object-right",
                solid ? "opacity-0" : "opacity-100",
              )}
            />
          </Link>

          <nav aria-label={t("menu")} className="hidden items-center gap-0.5 xl:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  solid
                    ? "text-navy/75 hover:text-navy"
                    : "text-white/85 hover:text-white",
                  isActive(item.href) && (solid ? "bg-black/6 text-navy/90" : "bg-white/15 text-white"),
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LocaleSwitcher solid={solid} />

            <Link href="/book" className={cn(buttonVariants({ size: "md" }), "hidden sm:inline-flex")}>
              <RiCalendarLine className="size-4" aria-hidden />
              <span className="whitespace-nowrap">{t("bookNow")}</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("closeMenu") : t("openMenu")}
              className={cn(
                CONTROL_BASE,
                "xl:hidden",
                solid
                  ? "text-navy"
                  : "text-white",
              )}
            >
              {open ? <RiCloseLine className="size-7" aria-hidden /> : <RiMenuLine className="size-7" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={open}
        pathname={pathname}
        phone={phone}
        whatsappUrl={whatsappUrl}
        bookHref="/book"
        onNavigate={() => setOpen(false)}
      />
    </>
  );
}