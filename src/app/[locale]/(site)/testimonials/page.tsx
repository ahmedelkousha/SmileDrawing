import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { RiChatSmile2Line } from "react-icons/ri";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Stagger } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/hero-backdrop";
import { StarRating } from "@/components/ui/star-rating";
import { EmptyState } from "@/components/ui/states";
import { getSiteData } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { reviewInviteWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "testimonials.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/testimonials",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/hero-desktop.webp",
  });
}

export default async function TestimonialsPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "testimonials" });
  const th = await getTranslations({ locale, namespace: "home.testimonials" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const data = await getSiteData();
  const testimonials = data.testimonials;
  const average = testimonials.length
    ? testimonials.reduce((sum, item) => sum + item.rating, 0) / testimonials.length
    : 0;

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          {testimonials.length === 0 ? (
            <EmptyState icon={<RiChatSmile2Line aria-hidden />} title={t("emptyTitle")} text={t("emptyText")} />
          ) : (
            <>
              <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-[2.5rem] border border-border/70 bg-card p-7 text-center shadow-card sm:flex-row sm:p-9 sm:text-start">
                <div className="flex shrink-0 flex-col items-center rounded-3xl bg-cta px-8 py-6 text-white shadow-float">
                  <span className="font-heading text-6xl leading-none text-accent-strong">
                    {formatNumber(average, locale, 1)}
                  </span>
                  <span className="mt-2 text-xs font-medium text-white/70">{t("outOf")}</span>
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <StarRating rating={average} className="[&_svg]:size-5" />
                  <p className="font-heading mt-3 text-2xl text-foreground">{t("average")}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t("basedOn", { count: testimonials.length })}</p>
                </div>
              </div>

              <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                ))}
              </Stagger>
            </>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ label: t("ctaButton"), href: reviewInviteWhatsAppUrl(data.settings, locale), external: true }}
        secondary={{ label: tc("bookNow"), href: "/book" }}
        artwork={false}
      />
    </>
  );
}
