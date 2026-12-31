import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { getServices } from "@/lib/data";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "admin" });
  return {
    title: t("title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminPage() {
  const locale = (await getLocale()) as Locale;
  const services = await getServices();
  const serviceOptions = services.map((service) => ({
    slug: service.slug,
    title: service.title[locale],
  }));

  return <AdminDashboard serviceOptions={serviceOptions} />;
}
