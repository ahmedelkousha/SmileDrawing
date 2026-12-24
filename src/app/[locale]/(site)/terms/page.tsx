import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalPage } from "@/components/legal/legal-page";
import { PageHero } from "@/components/ui/hero-backdrop";
import { termsDocument } from "@/content/legal";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "terms.hero" });
  return buildPageMetadata({ locale: l, path: "/terms", title: t("title"), description: t("subtitle") });
}

export default async function TermsPage() {
  const t = await getTranslations("terms.hero");

  return (
    <>
      <PageHero align="center" eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />
      <LegalPage doc={termsDocument} namespace="terms" />
    </>
  );
}
