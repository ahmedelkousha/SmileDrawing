import { getLocale, getTranslations } from "next-intl/server";
import {
  serviceCategoryCards,
  type ServiceCategoryCardData,
  type ServiceCategoryCtaData,
} from "@/lib/categories";
import { buildConsultationInquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import type { Locale, Service } from "@/types";

/**
 * Builds the localized numbered category cards (01 → 07) and dark CTA tile
 * shared by the services page grid and the home services carousel. A card is
 * kept when at least one of its tag phrases maps to an available service.
 */
export async function getServiceCategoryCards(
  services: Service[],
  whatsappNumber: string,
): Promise<{ locale: Locale; cards: ServiceCategoryCardData[]; cta: ServiceCategoryCtaData }> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("services");
  const availableSlugs = new Set(services.map((service) => service.slug));

  const cards = serviceCategoryCards.flatMap(({ key, tagSlugs }, cardIndex) => {
    const rawTags: unknown = t.raw(`cards.${key}.tags`);
    if (!Array.isArray(rawTags)) return [];

    const tags = tagSlugs.flatMap((slug, tagIndex) => {
      const label = rawTags[tagIndex];
      if (typeof label !== "string" || !availableSlugs.has(slug)) return [];
      return [{ slug, label }];
    });
    if (tags.length === 0) return [];

    const title = t(`cards.${key}.title`);
    return [
      {
        key,
        number: String(cardIndex + 1).padStart(2, "0"),
        title,
        description: t(`cards.${key}.description`),
        tags,
        whatsappUrl: buildWhatsAppLink({
          phone: whatsappNumber,
          message: buildConsultationInquiryMessage(locale, title),
        }),
        bookCta: t("bookCta"),
        tagsAriaLabel: t("tagsLabel", { title }),
      },
    ];
  });

  return {
    locale,
    cards,
    cta: {
      title: t("ctaCard.title"),
      text: t("ctaCard.text"),
      button: t("ctaCard.button"),
    },
  };
}
