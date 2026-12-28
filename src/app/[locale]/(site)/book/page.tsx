import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { FaWhatsapp } from "react-icons/fa6";
import {
  RiCalendarCheckLine,
  RiCheckboxCircleLine,
  RiMapPin2Line,
  RiSendPlaneLine,
  RiSmartphoneLine,
  RiTimeLine,
} from "react-icons/ri";
import { BookingForm } from "@/components/forms/booking-form";
import { Stagger } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/ui/hero-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { telHref } from "@/lib/constants";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const STEP_ICONS = [RiCalendarCheckLine, RiSendPlaneLine, RiCheckboxCircleLine, RiSmartphoneLine];
const STEP_TILES = ["bg-pastel-sky", "bg-pastel-peach", "bg-pastel-lemon", "bg-pastel-mint"];
const HOW_STEPS = ["s1", "s2", "s3", "s4"] as const;

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "book.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/book",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/services/clinic-interior.jpg",
  });
}

export default async function BookPage({ searchParams }: PageProps) {
  const locale = (await getLocale()) as Locale;
  const query = await searchParams;
  const t = await getTranslations({ locale, namespace: "book" });
  const tin = await getTranslations({ locale, namespace: "contact.info" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const data = await getSiteData();
  const settings = data.settings;
  const whatsappUrl = generalWhatsAppUrl(settings, locale);

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      {/* How booking works */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading align="center" eyebrow={t("how.eyebrow")} title={t("how.title")} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <article
                  key={step}
                  className={cn("relative h-full overflow-hidden rounded-3xl p-6 text-navy", STEP_TILES[index])}
                >
                  <span
                    aria-hidden
                    className="font-heading absolute -top-2 end-4 text-6xl leading-none text-navy/10 select-none"
                  >
                    0{index + 1}
                  </span>
                  <span className="relative grid size-13 place-items-center rounded-2xl bg-white/65 text-navy">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="font-heading relative mt-6 text-xl text-navy">{t(`how.steps.${step}.title`)}</h3>
                  <p className="relative mt-2.5 text-sm leading-7 text-navy/75">{t(`how.steps.${step}.text`)}</p>
                </article>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Form + clinic info */}
      <section className="pb-16 md:pb-24">
        <div className="container-shell grid items-start gap-8 lg:grid-cols-12">
          <div className="card-surface relative overflow-hidden p-6 sm:p-8 md:p-10 lg:col-span-8">
            {/* <div aria-hidden className="pointer-events-none absolute -top-20 -end-20 size-56 rounded-full bg-sky-pale blur-2xl" /> */}
            <div className="relative">
              {/* <span className="inline-flex items-center gap-2 rounded-full bg-sky-pale px-3.5 py-1.5 text-xs font-semibold text-sky-strong">
                <span aria-hidden className="size-1.5 rounded-full bg-sky" />
                {t("form.eyebrow")}
              </span> */}
              <h2 className="font-heading mt-4 text-2xl text-foreground sm:text-[2rem]">{t("form.title")}</h2>

              <div className="mt-8">
                <BookingForm
                  services={data.services.map((service) => ({ slug: service.slug, title: service.title[locale] }))}
                  doctors={data.doctors.map((doctor) => ({ slug: doctor.slug, name: doctor.name[locale] }))}
                  whatsappNumber={settings.whatsappNumber}
                  defaultService={firstParam(query.service)}
                  defaultDoctor={firstParam(query.doctor)}
                />
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <article className="card-surface relative overflow-hidden p-6 sm:p-7">
              {/* <Image
                src="/images/tooth-crown.png"
                alt=""
                aria-hidden
                width={1024}
                height={1536}
                sizes="160px"
                className="pointer-events-none absolute -end-6 -bottom-8 h-44 w-auto object-contain opacity-90 mix-blend-multiply select-none"
              /> */}
              <div className="relative z-10 max-w-[75%]">
                <span className="grid size-11 place-items-center rounded-2xl bg-pastel-sky text-navy">
                  <RiTimeLine className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading mt-4 text-xl text-foreground">{t("aside.hoursTitle")}</h3>
                <p className="mt-2 text-sm leading-8 font-semibold text-navy">{settings.workingHours[locale]}</p>
                <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{settings.workingHoursNote[locale]}</p>
              </div>
            </article>

            <article className="card-surface p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-pastel-lemon text-navy">
                <RiMapPin2Line className="size-5" aria-hidden />
              </span>
              <h3 className="font-heading mt-4 text-xl text-foreground">{t("aside.addressTitle")}</h3>
              <p className="mt-2 text-sm leading-8 text-muted-foreground">{settings.address[locale]}</p>
              <a
                href={settings.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-sky-strong underline-offset-4 transition-colors hover:text-navy hover:underline"
              >
                {tin("directions")}
              </a>
            </article>

            <article className="card-surface p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-pastel-mint text-navy">
                <RiSmartphoneLine className="size-5" aria-hidden />
              </span>
              <h3 className="font-heading mt-4 text-xl text-foreground">{t("aside.callTitle")}</h3>
              <div className="mt-2 flex flex-col gap-1.5">
                {settings.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    dir="ltr"
                    className="text-start text-base font-semibold text-navy transition-colors hover:text-sky-strong"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </article>

            <article className="relative overflow-hidden rounded-3xl bg-cta p-6 text-white shadow-float sm:p-7">
              <div aria-hidden className="pointer-events-none absolute -top-12 -end-12 size-40 rounded-full bg-sky/25 blur-2xl" />
              <div className="relative z-10">
                <h3 className="font-heading text-xl text-white">{t("aside.directTitle")}</h3>
                <p className="mt-2 text-sm leading-7 text-white/75">{t("aside.directText")}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "md" }), "mt-5 w-full")}
                >
                  <FaWhatsapp className="size-5" aria-hidden />
                  {tc("whatsapp")}
                </a>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </>
  );
}
