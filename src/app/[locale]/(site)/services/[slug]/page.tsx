import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { FaWhatsapp } from "react-icons/fa6";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiMapPin2Line,
  RiPhoneLine,
  RiTimeLine,
} from "react-icons/ri";
import { FaqList } from "@/components/faq/faq-list";
import { BeforeAfterSlider } from "@/components/gallery/before-after-slider";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { ServiceCard } from "@/components/cards/service-card";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HeroBackdrop } from "@/components/ui/hero-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { Link } from "@/i18n/navigation";
import { getCategoryTitle } from "@/lib/categories";
import { telHref } from "@/lib/constants";
import { getServiceBySlug, getSiteData } from "@/lib/data";
import { serviceWhatsAppUrl } from "@/lib/links";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getFaqPageJsonLd,
  getServiceJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

const STEP_TILES = ["bg-pastel-sky", "bg-pastel-peach", "bg-pastel-lemon", "bg-pastel-mint"];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    locale: l,
    path: `/services/${service.slug}`,
    title: service.title[l],
    description: service.shortDescription[l],
    image: service.imageUrl,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const data = await getSiteData();
  const service = data.services.find((item) => item.slug === slug);
  if (!service) notFound();

  const t = await getTranslations({ locale, namespace: "serviceDetail" });
  const tb = await getTranslations({ locale, namespace: "book.aside" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const tbook = await getTranslations({ locale, namespace: "book.hero" });
  const tg = await getTranslations({ locale, namespace: "gallery" });

  const title = service.title[locale];
  const category = getCategoryTitle(service.category, locale);
  const whatsappUrl = serviceWhatsAppUrl(data.settings, locale, title);
  const benefits = service.benefits[locale];
  const steps = service.processSteps;
  const faqs = data.faqs.filter((faq) => faq.serviceSlugs?.includes(service.slug));
  const gallery = data.gallery.filter((item) => item.serviceSlug === service.slug);
  const related = [
    ...data.services.filter((item) => item.category === service.category && item.slug !== service.slug),
    ...data.services.filter((item) => item.category !== service.category && item.slug !== service.slug && item.featured),
  ].slice(0, 3);

  return (
    <>
      {/* Dark split hero */}
      <section className="relative overflow-hidden bg-hero pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <HeroBackdrop />
        <div className="container-shell relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70">
            <Link href="/" className="transition-colors hover:text-accent-strong">
              {tc("home")}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <Link href="/services" className="transition-colors hover:text-accent-strong">
              {t("breadcrumb")}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <span aria-current="page" className="text-white">
              {title}
            </span>
          </nav>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow tone="dark">{category}</Eyebrow>
                <h1 className="font-heading mt-5 text-[2.2rem] text-white sm:text-5xl md:text-[3.3rem]">{title}</h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/80 md:text-lg">
                  {service.shortDescription[locale]}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
                  >
                    <FaWhatsapp className="size-5" aria-hidden />
                    {t("ctaButton")}
                  </a>
                  <Link
                    href={`/book?service=${service.slug}`}
                    className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "w-full sm:w-auto")}
                  >
                    {tc("bookNow")}
                    <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal direction="end" delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-white/15 bg-surface shadow-float">
                  <SmartImage
                    src={service.imageUrl}
                    alt={title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 92vw"
                    className="object-cover"
                  />
                </div>
                {/* <span className="glass absolute -bottom-4 start-6 rounded-2xl px-4 py-2.5 text-xs font-semibold text-white shadow-float">
                  <span className="text-accent-strong">{t("categoryLabel")}:</span> {category}
                </span> */}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview + sidebar */}
      <section className="section-pad">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-14 lg:col-span-8">
            <Reveal>
              <Eyebrow>{t("overviewEyebrow")}</Eyebrow>
              <h2 className="font-heading mt-4 text-3xl text-foreground sm:text-[2.3rem]">{t("overviewTitle")}</h2>
              <p className="mt-5 text-base leading-9 text-foreground/80 md:text-lg">{service.fullDescription[locale]}</p>
            </Reveal>

            {benefits.length > 0 ? (
              <Reveal>
                <div className="rounded-[2rem] border border-border/70 bg-card p-7 shadow-card sm:p-9">
                  <Eyebrow>{t("benefitsEyebrow")}</Eyebrow>
                  <h2 className="font-heading mt-4 text-2xl text-foreground sm:text-[2rem]">{t("benefitsTitle")}</h2>
                  <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                    {benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 rounded-2xl bg-background p-4 text-sm leading-7 text-foreground/85">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                          <RiCheckLine className="size-3.5" aria-hidden />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}

            {steps.length > 0 ? (
              <Reveal>
                <Eyebrow>{t("stepsEyebrow")}</Eyebrow>
                <h2 className="font-heading mt-4 text-3xl text-foreground sm:text-[2.3rem]">{t("stepsTitle")}</h2>
                <ol className="mt-7 space-y-4">
                  {steps.map((step, index) => (
                    <li
                      key={step.title.en}
                      className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6 shadow-soft sm:flex-row sm:items-start sm:gap-6"
                    >
                      <span
                        className={cn(
                          "font-heading grid size-13 shrink-0 place-items-center rounded-2xl text-2xl leading-none text-navy",
                          STEP_TILES[index % STEP_TILES.length],
                        )}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-xl text-foreground">{step.title[locale]}</h3>
                        <p className="mt-2 text-sm leading-8 text-muted-foreground">{step.description[locale]}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ) : null}

            {faqs.length > 0 ? (
              <Reveal>
                <Eyebrow>{t("faqsEyebrow")}</Eyebrow>
                <h2 className="font-heading mt-4 mb-7 text-3xl text-foreground sm:text-[2.3rem]">{t("faqsTitle")}</h2>
                <FaqList faqs={faqs} openFirst={false} />
              </Reveal>
            ) : null}

            {gallery.length > 0 ? (
              <Reveal>
                <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
                    <h2 className="font-heading mt-4 text-3xl text-foreground sm:text-[2.3rem]">{t("galleryTitle")}</h2>
                  </div>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-strong transition-colors hover:text-navy"
                  >
                    {t("galleryCta")}
                    <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
                  </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {gallery.map((item) => (
                    <figure key={item.id} className="rounded-3xl border border-border/70 bg-card p-3 shadow-card">
                      <BeforeAfterSlider
                        beforeImageUrl={item.beforeImageUrl}
                        afterImageUrl={item.afterImageUrl}
                        caption={item.caption[locale]}
                        sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 92vw"
                      />
                      <figcaption className="px-3 pt-4 pb-2 text-sm leading-7 text-foreground/85">
                        {item.caption[locale]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                {gallery.some((item) => item.placeholder) ? (
                  <p className="mt-4 text-xs leading-6 text-muted-foreground">{tg("placeholderNote")}</p>
                ) : null}
              </Reveal>
            ) : null}
          </div>

          {/* Sticky booking card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="space-y-6 rounded-[2rem] border border-border/70 bg-card p-6 shadow-card sm:p-7">
              <div>
                <Eyebrow>{tbook("eyebrow")}</Eyebrow>
                <h2 className="font-heading mt-4 text-2xl text-foreground">{tc("bookNow")}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{tb("directText")}</p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "w-full")}
                >
                  <FaWhatsapp className="size-5" aria-hidden />
                  {t("ctaButton")}
                </a>
                <Link href={`/book?service=${service.slug}`} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
                  {tc("bookNow")}
                </Link>
              </div>

              <ul className="space-y-5 border-t border-border/70 pt-6 text-sm">
                <li className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-pale text-sky-strong">
                    <RiTimeLine className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{tb("hoursTitle")}</span>
                    <span className="mt-1 block leading-7 text-muted-foreground">{data.settings.workingHours[locale]}</span>
                    <span className="mt-1 block text-xs leading-6 text-muted-foreground">{data.settings.workingHoursNote[locale]}</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-pale text-sky-strong">
                    <RiPhoneLine className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{tb("callTitle")}</span>
                    <span className="mt-1 flex flex-col gap-0.5">
                      {data.settings.phones.map((phone) => (
                        <a key={phone} href={telHref(phone)} dir="ltr" className="text-start text-muted-foreground transition-colors hover:text-sky-strong">
                          {phone}
                        </a>
                      ))}
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-pale text-sky-strong">
                    <RiMapPin2Line className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{tb("addressTitle")}</span>
                    <span className="mt-1 block leading-7 text-muted-foreground">{data.settings.address[locale]}</span>
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-pad border-t border-border/70 bg-card">
          <div className="container-shell">
            <Reveal>
              <SectionHeading eyebrow={t("relatedEyebrow")} title={t("relatedTitle")} />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} whatsappNumber={data.settings.whatsappNumber} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        eyebrow={t("breadcrumb")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ label: t("ctaButton"), href: whatsappUrl, external: true }}
        secondary={{ label: tc("bookNow"), href: `/book?service=${service.slug}` }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            getServiceJsonLd(locale, service),
            getBreadcrumbJsonLd(locale, [
              { name: tc("home"), path: "" },
              { name: t("breadcrumb"), path: "/services" },
              { name: title, path: `/services/${service.slug}` },
            ]),
            ...(faqs.length > 0 ? [getFaqPageJsonLd(locale, faqs)] : []),
          ]),
        }}
      />
    </>
  );
}
