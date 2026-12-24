import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { ServicesGrid } from "@/components/services/services-grid";
import { ServicesHero } from "@/components/services/services-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { EmptyState } from "@/components/ui/states";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "services.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/services",
    title: `${t("titleLine1")} ${t("titleLine2")}`,
    description: t("subtitle"),
    image: "/images/services/smile-design.jpg",
  });
}

export default async function ServicesPage() {
  const data = await getSiteData();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "services.hero" });
  const th = await getTranslations({ locale, namespace: "home.cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const whatsappUrl = generalWhatsAppUrl(data.settings, locale);

  return (
    <>
      <ServicesHero
        locale={locale}
        eyebrow={t("eyebrow")}
        titleLine1={t("titleLine1")}
        titleLine2={t("titleLine2")}
        description={t("subtitle")}
      />

      <section className="pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="container-shell">
          {data.services.length > 0 ? (
            <ServicesGrid
              services={data.services}
              whatsappNumber={data.settings.whatsappNumber}
              whatsappUrl={whatsappUrl}
            />
          ) : (
            <EmptyState
              icon={<span aria-hidden>🦷</span>}
              title={tc("emptyTitle")}
              text={tc("emptyText")}
              action={
                <Link href="/book" className={buttonVariants({ variant: "navy" })}>
                  {tc("bookNow")}
                </Link>
              }
            />
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={th("title")}
        text={th("text")}
        primary={{ label: th("primary"), href: whatsappUrl, external: true }}
        secondary={{ label: tc("bookNow"), href: "/book" }}
      />
    </>
  );
}
