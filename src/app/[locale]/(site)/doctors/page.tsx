import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { DoctorCard } from "@/components/cards/doctor-card";
import { Stagger } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/hero-backdrop";
import { EmptyState } from "@/components/ui/states";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "doctors.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/doctors",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/services/clinic-interior.jpg",
  });
}

export default async function DoctorsPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "doctors.hero" });
  const th = await getTranslations({ locale, namespace: "home.cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const data = await getSiteData();
  const whatsappUrl = generalWhatsAppUrl(data.settings, locale);

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          {data.doctors.length > 0 ? (
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.doctors.map((doctor) => (
                <DoctorCard key={doctor.slug} doctor={doctor} whatsappNumber={data.settings.whatsappNumber} />
              ))}
            </Stagger>
          ) : (
            <EmptyState title={tc("emptyTitle")} text={tc("emptyText")} />
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={th("title")}
        text={th("text")}
        primary={{ label: th("primary"), href: whatsappUrl, external: true }}
        secondary={{ label: th("secondary"), href: "/services" }}
      />
    </>
  );
}
