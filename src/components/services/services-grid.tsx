import { getServiceCategoryCards } from "@/lib/service-category-cards";
import type { Service } from "@/types";
import { CategoryCard, CategoryCtaCard } from "./category-card";

/**
 * Services page grid: seven numbered category cards (01 → 07) plus the dark
 * WhatsApp call-to-action tile as the eighth cell (RTL-mirrored 4×2 grid on
 * desktop, 2-up on tablet, stacked on phones).
 */
export async function ServicesGrid({
  services,
  whatsappNumber,
  whatsappUrl,
}: {
  services: Service[];
  whatsappNumber: string;
  whatsappUrl: string;
}) {
  const { locale, cards, cta } = await getServiceCategoryCards(services, whatsappNumber);

  return (
    <ul className="grid gap-1.5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:gap-2">
      {cards.map((card) => (
        <li key={card.key} className="flex">
          <CategoryCard card={card} locale={locale} />
        </li>
      ))}
      <li className="flex">
        <CategoryCtaCard locale={locale} cta={cta} whatsappUrl={whatsappUrl} />
      </li>
    </ul>
  );
}
