export type Locale = "ar" | "en";

/** Every user-facing text field stored in Firestore is bilingual. */
export type LocalizedString = {
  ar: string;
  en: string;
};

export type LocalizedList = {
  ar: string[];
  en: string[];
};

export type LocalizedStep = {
  title: LocalizedString;
  description: LocalizedString;
};

export type SocialLinks = {
  instagram?: string;
  snapchat?: string;
  tiktok?: string;
  x?: string;
  youtube?: string;
  facebook?: string;
};

export type StatItem = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: LocalizedString;
};

export type SiteSettings = {
  clinicName: LocalizedString;
  tagline: LocalizedString;
  logoUrl: string;
  logoWhiteUrl: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  address: LocalizedString;
  workingHours: LocalizedString;
  workingHoursNote: LocalizedString;
  mapLink: string;
  mapEmbedUrl: string;
  socials: SocialLinks;
  stats: StatItem[];
  hero: {
    eyebrow: LocalizedString;
    titleLine1: LocalizedString;
    titleLine2: LocalizedString;
    subtitle: LocalizedString;
  };
  about: {
    story: LocalizedString;
    vision: LocalizedString;
    mission: LocalizedString;
    values: { title: LocalizedString; description: LocalizedString }[];
  };
  seoDefaults: {
    title: LocalizedString;
    description: LocalizedString;
  };
};

export type ServiceCategory =
  | "prevention"
  | "restorative"
  | "prosthetics"
  | "implants"
  | "orthodontics"
  | "cosmetic"
  | "pediatric";

export type Service = {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  benefits: LocalizedList;
  processSteps: LocalizedStep[];
  imageUrl: string;
  featured?: boolean;
  active: boolean;
  order: number;
};

export type Doctor = {
  id: string;
  slug: string;
  name: LocalizedString;
  specialty: LocalizedString;
  bio: LocalizedString;
  education: LocalizedString;
  cases?: LocalizedList;
  photoUrl: string;
  yearsExperience: number;
  active: boolean;
  order: number;
};

export type GalleryItem = {
  id: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  serviceSlug: string;
  caption: LocalizedString;
  /** True while before/after visuals are illustrative samples (TODO in seed). */
  placeholder?: boolean;
  active: boolean;
  order: number;
};

export type Testimonial = {
  id: string;
  name: LocalizedString;
  service: LocalizedString;
  text: LocalizedString;
  rating: number;
  approved: boolean;
  order: number;
};

export type Post = {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  /** Light markdown: paragraphs, "## " headings and "- " bullet lists. */
  content: LocalizedString;
  coverImageUrl: string;
  category: LocalizedString;
  published: boolean;
  publishedAt: string;
  readingTimeMinutes: number;
  seo?: {
    title: LocalizedString;
    description: LocalizedString;
  };
};

export type FaqCategory = "appointments" | "treatments" | "payment" | "aftercare";

export type Faq = {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  category: FaqCategory;
  /** Optional service slugs so an FAQ can also appear on a service page. */
  serviceSlugs?: string[];
  active: boolean;
  order: number;
};
