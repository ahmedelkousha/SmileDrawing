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
  const t = await getTranslations("home.services");
  const { locale, cards, cta } = await getServiceCategoryCards(services, whatsappNumber);
  if (cards.length === 0) return null;

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("subtitle")}
            action={
              <Link href="/services" className={cn(buttonVariants({ variant: "outline", size: "md" }))}>
                {t("cta")}
                <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            }
          />
        </Reveal>

        <Reveal className="mt-8">
          <Carousel
            ariaLabel={t("title")}
            perView={{ base: 1, sm: 2, lg: 3 }}
            equalHeight
            items={[
              ...cards.map((card) => (
                <CategoryCard key={card.key} card={card} locale={locale} headingLevel="h3" />
              )),
              <CategoryCtaCard key="cta" locale={locale} cta={cta} whatsappUrl={whatsappUrl} headingLevel="h3" />,
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
