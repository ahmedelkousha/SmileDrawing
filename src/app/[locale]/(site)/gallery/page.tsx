import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { GalleryExplorer } from "@/components/gallery/gallery-explorer";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/hero-backdrop";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "gallery.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/gallery",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/gallery/case-1-after.webp",
  });
}

export default async function GalleryPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "gallery" });
  const th = await getTranslations({ locale, namespace: "home.cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const data = await getSiteData();

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          {data.gallery.length > 0 ? (
            <GalleryExplorer gallery={data.gallery} services={data.services} />
          ) : (
            <p className="text-center text-base text-muted-foreground">{t("emptyText")}</p>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ label: t("ctaButton"), href: generalWhatsAppUrl(data.settings, locale), external: true }}
        secondary={{ label: tc("bookNow"), href: "/book" }}
      />
    </>
  );
}
