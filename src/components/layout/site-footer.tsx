import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaSnapchat,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { RiArrowRightLine, RiMailLine, RiMapPin2Line, RiPhoneLine, RiTimeLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { internationalPhone, telHref } from "@/lib/constants";
import { mainNav } from "@/lib/navigation";
import { buildGeneralInquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { Locale, Service, SiteSettings, SocialLinks } from "@/types";

const SOCIALS: { key: keyof SocialLinks; label: string; Icon: IconType }[] = [
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "snapchat", label: "Snapchat", Icon: FaSnapchat },
  { key: "tiktok", label: "TikTok", Icon: FaTiktok },
  { key: "x", label: "X", Icon: FaXTwitter },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
];

const footerLinkClass = "text-sm text-white/70 transition-colors hover:text-accent-strong";

/** Navy gradient footer: huge white logo, quick links, top services, contact + hours and socials. */
export async function SiteFooter({
  settings,
  services,
  locale,
}: {
  settings: SiteSettings;
  services: Service[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const year = new Date().getFullYear();
  const socials = SOCIALS.filter(({ key }) => Boolean(settings.socials[key]));
  const topServices = services.slice(0, 6);
  const whatsappUrl = buildWhatsAppLink({
    phone: settings.whatsappNumber,
    message: buildGeneralInquiryMessage(locale),
  });

  return (
    <footer className="relative overflow-hidden bg-footer text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -end-24 size-[26rem] rounded-full bg-sky/20 blur-3xl" />
        <div className="absolute -bottom-40 -start-24 size-[24rem] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container-shell relative">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Image
              src={settings.logoWhiteUrl}
              alt={t("logoAlt")}
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 320px, 260px"
              className="h-auto w-22 md:w-34"
            />
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">{t("about")}</p>

            {socials.length > 0 ? (
              <div className="mt-7">
                <p className="text-xs font-semibold tracking-wide text-white/50">{t("followUs")}</p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {socials.map(({ key, label, Icon }) => (
                    <li key={key}>
                      <a
                        href={settings.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                      >
                        <Icon className="size-4" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <nav aria-label={t("quickLinks")} className="lg:col-span-2">
            <h2 className="font-heading text-lg text-white">{t("quickLinks")}</h2>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {tn(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("servicesTitle")} className="lg:col-span-3">
            <h2 className="font-heading text-lg text-white">{t("servicesTitle")}</h2>
            <ul className="mt-5 space-y-3">
              {topServices.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={footerLinkClass}>
                    {service.title[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong transition-colors hover:text-white"
                >
                  {tn("services")}
                  <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-lg text-white">{t("contactTitle")}</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <RiMapPin2Line className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
                <span className="leading-7">{settings.address[locale]}</span>
              </li>
              <li className="flex gap-3">
                <RiPhoneLine className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
                <span className="flex flex-col gap-1">
                  {settings.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      dir="ltr"
                      className="text-start transition-colors hover:text-white"
                      aria-label={`${tn("contact")}: ${internationalPhone(phone)}`}
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <RiMailLine className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
                <a href={`mailto:${settings.email}`} dir="ltr" className="text-start transition-colors hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-3">
                <RiTimeLine className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden />
                <span className="leading-7">
                  {settings.workingHours[locale]}
                  <span className="mt-1 block text-xs text-white/50">{settings.workingHoursNote[locale]}</span>
                </span>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "md" }), "mt-6 w-full sm:w-auto")}
            >
              <FaWhatsapp className="size-5" aria-hidden />
              {t("bookCta")}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.clinicName[locale]} — {t("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
