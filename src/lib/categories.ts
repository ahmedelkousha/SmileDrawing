import type { LocalizedString, ServiceCategory } from "@/types";

/** Service categories used for filters and badges across the site. */
export const serviceCategories: { key: ServiceCategory; title: LocalizedString }[] = [
  { key: "prevention", title: { ar: "الفحص والتشخيص والوقاية", en: "Examination, Diagnosis & Prevention" } },
  { key: "restorative", title: { ar: "علاج الأسنان واللثة", en: "Dental & Gum Treatment" } },
  { key: "prosthetics", title: { ar: "التركيبات وتعويض الأسنان", en: "Prosthetics & Tooth Replacement" } },
  { key: "implants", title: { ar: "زراعة الأسنان", en: "Dental Implants" } },
  { key: "orthodontics", title: { ar: "تقويم الأسنان", en: "Orthodontics" } },
  { key: "cosmetic", title: { ar: "تجميل الأسنان والابتسامة", en: "Cosmetic & Smile Dentistry" } },
  { key: "pediatric", title: { ar: "طب أسنان الأطفال", en: "Pediatric Dentistry" } },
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
    tagSlugs: ["dental-implants", "implant-restorations", "implant-evaluation"],
  },
  {
    key: "prosthetics",
    tagSlugs: ["crowns", "bridges", "dentures", "implant-prosthetics"],
  },
  {
    key: "orthodontics",
    tagSlugs: ["orthodontics", "clear-aligners", "traditional-braces", "orthodontic-retention"],
  },
  {
    key: "cosmetic",
    tagSlugs: [
      "teeth-whitening",
      "veneers",
      "hollywood-smile",
      "cosmetic-fillings",
      "tooth-reshaping",
      "gap-closure",
      "smile-design",
      "cosmetic-crowns",
    ],
  },
  {
    key: "restorative",
    tagSlugs: [
      "dental-fillings",
      "root-canal",
      "gum-treatment",
      "tooth-extraction",
      "wisdom-tooth-extraction",
      "broken-tooth-repair",
    ],
  },
  {
    key: "pediatric",
    tagSlugs: [
      "pediatric-dentistry",
      "pediatric-decay-treatment",
      "pediatric-prevention",
      "dental-growth-monitoring",
    ],
  },
  {
    key: "prevention",
    tagSlugs: [
      "exam-and-diagnosis",
      "diagnostic-imaging",
      "teeth-cleaning",
      "teeth-polishing",
      "fluoride-and-sealants",
      "oral-hygiene-education",
    ],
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
