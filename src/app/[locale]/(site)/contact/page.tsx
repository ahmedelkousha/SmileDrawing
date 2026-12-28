import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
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
import { RiExternalLinkLine, RiMailLine, RiMapPin2Line, RiTimeLine } from "react-icons/ri";
import { CopyPhoneButton } from "@/components/contact/copy-phone-button";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/ui/hero-backdrop";
import { telHref } from "@/lib/constants";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale, SocialLinks } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

const SOCIALS: { key: keyof SocialLinks; label: string; Icon: IconType }[] = [
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "snapchat", label: "Snapchat", Icon: FaSnapchat },
  { key: "tiktok", label: "TikTok", Icon: FaTiktok },
  { key: "x", label: "X", Icon: FaXTwitter },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "contact.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/contact",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/services/clinic-interior.jpeg",
  });
}

export default async function ContactPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "contact" });
  const data = await getSiteData();
  const settings = data.settings;
  const whatsappUrl = generalWhatsAppUrl(settings, locale);
  const socials = SOCIALS.filter(({ key }) => Boolean(settings.socials[key]));

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Form */}
            <div className="card-surface relative overflow-hidden p-6 sm:p-8 md:p-10 lg:col-span-7">
              {/* <div aria-hidden className="pointer-events-none absolute -top-20 -start-20 size-56 rounded-full bg-sky-pale blur-2xl" /> */}
              <div className="relative">
                {/* <span className="inline-flex items-center gap-2 rounded-full bg-sky-pale px-3.5 py-1.5 text-xs font-semibold text-sky-strong">
                  <span aria-hidden className="size-1.5 rounded-full bg-sky" />
                  {t("form.eyebrow")}
                </span> */}
                <h2 className="font-heading mt-4 text-2xl text-foreground sm:text-[2rem]">{t("form.title")}</h2>
                <p className="mt-3 text-sm leading-8 text-muted-foreground">{t("form.text")}</p>
                <div className="mt-8">
                  <ContactForm whatsappNumber={settings.whatsappNumber} />
                </div>
              </div>
            </div>

            {/* Contact details */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="card-surface p-6 sm:p-8">
                {/* <span className="inline-flex items-center gap-2 rounded-full bg-sky-pale px-3.5 py-1.5 text-xs font-semibold text-sky-strong">
                  <span aria-hidden className="size-1.5 rounded-full bg-sky" />
                  {t("info.eyebrow")}
                </span> */}
                <h2 className="font-heading mt-4 text-2xl text-foreground sm:text-[2rem]">{t("info.title")}</h2>

                <ul className="mt-7 space-y-6">
                  <li className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pastel-sky text-navy">
                      <FaWhatsapp className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground">{t("info.whatsapp")}</h3>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-sky-strong transition-colors hover:text-navy"
                      >
                        {settings.whatsappNumber.replace(/^(\d{3})/, "+$1 ")}
                        <RiExternalLinkLine className="size-3.5" aria-hidden />
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pastel-lemon text-navy">
                      <RiMailLine className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground">{t("info.email")}</h3>
                      <a
                        href={`mailto:${settings.email}`}
                        dir="ltr"
                        className="mt-1 inline-block text-sm font-medium break-all text-sky-strong transition-colors hover:text-navy"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pastel-peach text-navy">
                      <RiMapPin2Line className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground">{t("info.address")}</h3>
                      <p className="mt-1 text-sm leading-7 text-muted-foreground">{settings.address[locale]}</p>
                      <a
                        href={settings.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-strong transition-colors hover:text-navy"
                      >
                        {t("info.directions")}
                        <RiExternalLinkLine className="size-3.5" aria-hidden />
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pastel-mint text-navy">
                      <RiTimeLine className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground">{t("info.hours")}</h3>
                      <p className="mt-1 text-sm leading-7 font-semibold text-navy">{settings.workingHours[locale]}</p>
                      <p className="mt-1 text-xs leading-6 text-muted-foreground">{settings.workingHoursNote[locale]}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-border/70 pt-6">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {t("info.phone")}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {settings.phones.map((phone) => (
                      <li
                        key={phone}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background px-4 py-2.5"
                      >
                        <a
                          href={telHref(phone)}
                          dir="ltr"
                          className="text-start text-base font-semibold tracking-wide text-navy transition-colors hover:text-sky-strong"
                        >
                          {phone}
                        </a>
                        <CopyPhoneButton value={phone} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {socials.length > 0 ? (
                <div className="card-surface p-6 sm:p-7">
                  <h2 className="font-heading text-xl text-foreground">{t("info.socialTitle")}</h2>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {socials.map(({ key, label, Icon }) => (
                      <li key={key}>
                        <a
                          href={settings.socials[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={label}
                          className="grid size-11 place-items-center rounded-full border border-border bg-background text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <Icon className="size-[1.1rem]" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>

          {/* Map */}
          <div className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading flex items-center gap-2.5 text-2xl text-foreground">
                <RiMapPin2Line className="size-6 text-sky-strong" aria-hidden />
                {t("info.mapTitle")}
              </h2>
              <a
                href={settings.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-strong transition-colors hover:text-navy"
              >
                {t("info.directions")}
                <RiExternalLinkLine className="size-4" aria-hidden />
              </a>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-surface shadow-card md:rounded-[2.5rem]">
              <iframe
                src={settings.mapEmbedUrl}
                title={t("info.mapLabel")}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 md:h-[440px]"
              />
            </div>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">{settings.address[locale]}</p>
          </div>
        </div>
      </section>
    </>
  );
}
