import { getLocale, getTranslations } from "next-intl/server";
import type { Locale, StatItem } from "@/types";
import { StatsTimeline } from "./stats-timeline";

export async function StatsSection({ stats }: { stats: StatItem[] }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "home.stats" });

  return (
    <section className="section-pad bg-white">
      <StatsTimeline title={t("title")} stats={stats} locale={locale} />
    </section>
  );
}