import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { BlogExplorer } from "@/components/blog/blog-explorer";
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
  const t = await getTranslations({ locale: l, namespace: "blog.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/blog",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/hero-desktop.webp",
  });
}

export default async function BlogPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "blog.hero" });
  const th = await getTranslations({ locale, namespace: "home.cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const data = await getSiteData();

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          {data.posts.length > 0 ? (
            <BlogExplorer posts={data.posts} />
          ) : (
            <EmptyState title={tc("emptyTitle")} text={tc("emptyText")} />
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={th("title")}
        text={th("text")}
        primary={{ label: th("primary"), href: generalWhatsAppUrl(data.settings, locale), external: true }}
        secondary={{ label: th("secondary"), href: "/services" }}
      />
    </>
  );
}
