import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { RiCalendarCheckLine, RiHeartPulseLine, RiQuestionAnswerLine, RiWallet3Line } from "react-icons/ri";
import { FaqList } from "@/components/faq/faq-list";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/hero-backdrop";
import { EmptyState } from "@/components/ui/states";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata, getFaqPageJsonLd, serializeJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { FaqCategory, Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

const CATEGORY_ORDER: FaqCategory[] = ["appointments", "treatments", "payment", "aftercare"];
const CATEGORY_ICONS = [RiCalendarCheckLine, RiHeartPulseLine, RiWallet3Line, RiQuestionAnswerLine];
const CATEGORY_TILES = ["bg-pastel-sky", "bg-pastel-peach", "bg-pastel-lemon", "bg-pastel-mint"];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "faq.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/faq",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/services/exam-and-diagnosis.jpg",
  });
}

export default async function FaqPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "faq" });
  const th = await getTranslations({ locale, namespace: "home.cta" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const data = await getSiteData();

  const groups = CATEGORY_ORDER.map((category, index) => ({
    category,
    index,
    items: data.faqs.filter((faq) => faq.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      <section className="section-pad">
        <div className="container-shell">
          {groups.length === 0 ? (
            <EmptyState title={t("emptyTitle")} text={t("emptyText")} />
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <aside className="lg:sticky lg:top-28 lg:col-span-4">
                <nav
                  aria-label={t("hero.eyebrow")}
                  className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-card"
                >
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t("hero.eyebrow")}</p>
                  <ul className="mt-4 space-y-2">
                    {groups.map((group) => (
                      <li key={group.category}>
                        <a
                          href={`#faq-${group.category}`}
                          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-sky-pale hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>{t(`categories.${group.category}`)}</span>
                          <span className="rounded-full bg-background px-2.5 py-0.5 text-xs text-sky-strong">
                            {group.items.length}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>

              <div className="space-y-14 lg:col-span-8">
                {groups.map((group) => {
                  const Icon = CATEGORY_ICONS[group.index];
                  return (
                    <section key={group.category} id={`faq-${group.category}`} className="scroll-mt-32">
                      <div className="mb-6 flex items-center gap-4">
                        <span
                          className={cn(
                            "grid size-12 shrink-0 place-items-center rounded-2xl text-navy",
                            CATEGORY_TILES[group.index],
                          )}
                        >
                          <Icon className="size-6" aria-hidden />
                        </span>
                        <h2 className="font-heading text-2xl text-foreground sm:text-[1.9rem]">
                          {t(`categories.${group.category}`)}
                        </h2>
                      </div>
                      <FaqList faqs={group.items} openFirst={group.index === 0} />
                    </section>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow={th("eyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ label: t("ctaButton"), href: generalWhatsAppUrl(data.settings, locale), external: true }}
        secondary={{ label: tn("contact"), href: "/contact" }}
      />
      {data.faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getFaqPageJsonLd(locale, data.faqs)),
          }}
        />
      ) : null}
    </>
  );
}
