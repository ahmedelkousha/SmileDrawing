import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { Carousel } from "@/components/carousels/carousel";
import { Reveal } from "@/components/motion/reveal";
import { CategoryCard, CategoryCtaCard } from "@/components/services/category-card";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { getServiceCategoryCards } from "@/lib/service-category-cards";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";
import { ServicesGrid } from "../services/services-grid";
import { ServicesHero } from "../services/services-hero";
import { ServicesHeroHome } from "../services/services-hero-home";

/**
 * Home services carousel: the same numbered category cards (01 → 07) and dark
 * WhatsApp CTA tile used on the services page grid, presented as slides.
 */
export async function ServicesPreview({
  services,
  whatsappNumber,
  whatsappUrl,
}: {
  services: Service[];
  whatsappNumber: string;
  whatsappUrl: string;
}) {
  if (services.length === 0) return null;
  const { locale, cards, cta } = await getServiceCategoryCards(services, whatsappNumber);
  if (cards.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "services.hero" });

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          {/* <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("subtitle")}
            action={
              <Link href="/services" className={cn(buttonVariants({ variant: "outline", size: "md" }))}>
                {t("cta")}
                <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            }
          /> */}
          <ServicesHeroHome
                  locale={locale}
                  titleLine1={t("titleLine1")}
                  titleLine2={t("titleLine2")}
                  description={t("subtitle")}
                />
        </Reveal>

        <Reveal className="mt-8">
          <ServicesGrid services={services} whatsappNumber={whatsappNumber} whatsappUrl={whatsappUrl} />
        </Reveal>
      </div>
    </section>
  );
}
