import type { LocalizedString, ServiceCategory } from "@/types";

/** Service categories used for filters and badges across the site. */
export const serviceCategories: { key: ServiceCategory; title: LocalizedString }[] = [
  { key: "prevention", title: { ar: "الفحص والتشخيص", en: "Exams & Diagnosis" } },
  { key: "restorative", title: { ar: "علاج الأسنان واللثة", en: "Dental & Gum Treatment" } },
  { key: "prosthetics", title: { ar: "التركيبات", en: "Prosthetics" } },
  { key: "implants", title: { ar: "زراعة الأسنان", en: "Dental Implants" } },
  { key: "orthodontics", title: { ar: "تقويم الأسنان", en: "Orthodontics" } },
  { key: "cosmetic", title: { ar: "تجميل الأسنان", en: "Cosmetic Dentistry" } },
  { key: "pediatric", title: { ar: "أسنان الأطفال", en: "Pediatric Dentistry" } },
];

export const serviceCategoryKeys = serviceCategories.map((category) => category.key);

/**
 * Numbered category cards in display order (01 → 07) and the service detail
 * page each tag phrase links to. Card titles, descriptions and tag labels live
 * in `services.cards.*` in the message catalogs. Shared by the services page
 * grid and the home services carousel.
 */
export const serviceCategoryCards: { key: ServiceCategory; tagSlugs: string[] }[] = [
  {
    key: "implants",
    tagSlugs: ["dental-implants", "dental-implants", "exam-and-diagnosis"],
  },
  {
    key: "prosthetics",
    tagSlugs: ["crowns-and-bridges", "crowns-and-bridges", "dentures"],
  },
  {
    key: "orthodontics",
    tagSlugs: ["clear-aligners", "orthodontics", "orthodontics"],
  },
  {
    key: "cosmetic",
    tagSlugs: ["teeth-whitening", "veneers", "smile-design"],
  },
  {
    key: "restorative",
    tagSlugs: ["dental-fillings", "root-canal", "gum-treatment", "tooth-extraction"],
  },
  {
    key: "pediatric",
    tagSlugs: ["pediatric-dentistry", "pediatric-dentistry", "pediatric-dentistry"],
  },
  {
    key: "prevention",
    tagSlugs: ["exam-and-diagnosis", "exam-and-diagnosis", "teeth-cleaning", "teeth-cleaning"],
  },
];

export type ServiceCategoryCardTag = { slug: string; label: string };

/** Localized data for one numbered category card (see `getServiceCategoryCards`). */
export type ServiceCategoryCardData = {
  key: ServiceCategory;
  number: string;
  title: string;
  description: string;
  tags: ServiceCategoryCardTag[];
  whatsappUrl: string;
  bookCta: string;
  tagsAriaLabel: string;
};

/** Localized copy for the dark WhatsApp tile that closes the card set. */
export type ServiceCategoryCtaData = {
  title: string;
  text: string;
  button: string;
};

export function getCategoryTitle(key: ServiceCategory, locale: "ar" | "en") {
  const found = serviceCategories.find((category) => category.key === key);
  return found ? found.title[locale] : key;
}
