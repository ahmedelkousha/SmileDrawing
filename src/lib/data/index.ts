import { cache } from "react";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
import { serviceCategoryKeys } from "@/lib/categories";
import {
  seedDoctors,
  seedFaqs,
  seedGallery,
  seedPosts,
  seedServices,
  seedSettings,
  seedTestimonials,
} from "@/lib/seed";
import type {
  Doctor,
  Faq,
  FaqCategory,
  GalleryItem,
  LocalizedList,
  LocalizedStep,
  LocalizedString,
  Post,
  Service,
  ServiceCategory,
  SiteSettings,
  StatItem,
  Testimonial,
} from "@/types";

/**
 * Server-side data access. Every getter reads the `settings/site` document and the
 * six public collections from Firestore using the client SDK, with a short timeout.
 * If Firebase is not configured, unreachable, or contains incomplete/corrupted docs,
 * we fall back to the bilingual seed data so the site never renders empty or broken.
 */

const READ_TIMEOUT_MS = 2500;
const FAQ_CATEGORIES: FaqCategory[] = ["appointments", "treatments", "payment", "aftercare"];

export type SiteData = {
  settings: SiteSettings;
  services: Service[];
  doctors: Doctor[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  posts: Post[];
  faqs: Faq[];
};

/* -------------------------------------------------------------------------- */
/*                                 Normalizers                               */
/* -------------------------------------------------------------------------- */

type Raw = Record<string, unknown>;

function isRecord(value: unknown): value is Raw {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && !value.includes("\uFFFD");
}

function localized(value: unknown): LocalizedString | null {
  if (!isRecord(value) || !cleanText(value.ar) || !cleanText(value.en)) return null;
  return { ar: value.ar, en: value.en };
}

function localizedList(value: unknown): LocalizedList | null {
  if (!isRecord(value)) return null;
  const { ar, en } = value;
  if (!Array.isArray(ar) || !Array.isArray(en)) return null;
  if (!ar.every(cleanText) || !en.every(cleanText)) return null;
  return { ar: ar as string[], en: en as string[] };
}

function localizedSteps(value: unknown): LocalizedStep[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = localized(item.title);
    const description = localized(item.description);
    return title && description ? [{ title, description }] : [];
  });
}

function text(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function num(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function isoDate(value: unknown): string {
  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) return value.slice(0, 10);
  if (isRecord(value) && typeof value.toDate === "function") {
    const date = (value.toDate as () => Date)();
    if (date instanceof Date && !Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }
  return "";
}

function normalizeService(raw: Raw): Service | null {
  const title = localized(raw.title);
  const shortDescription = localized(raw.shortDescription);
  const fullDescription = localized(raw.fullDescription);
  if (!cleanText(raw.slug) || !title || !shortDescription || !fullDescription) return null;
  if (!serviceCategoryKeys.includes(raw.category as ServiceCategory)) return null;
  return {
    id: text(raw.id, raw.slug),
    slug: raw.slug,
    category: raw.category as ServiceCategory,
    title,
    shortDescription,
    fullDescription,
    benefits: localizedList(raw.benefits) ?? { ar: [], en: [] },
    processSteps: localizedSteps(raw.processSteps),
    imageUrl: text(raw.imageUrl, "/images/services/clinic-interior.jpeg"),
    featured: raw.featured === true,
    active: raw.active !== false,
    order: num(raw.order),
  };
}

function normalizeDoctor(raw: Raw): Doctor | null {
  const name = localized(raw.name);
  const specialty = localized(raw.specialty);
  const bio = localized(raw.bio);
  const education = localized(raw.education);
  if (!cleanText(raw.slug) || !name || !specialty || !bio || !education) return null;
  const cases = localizedList(raw.cases);
  return {
    id: text(raw.id, raw.slug),
    slug: raw.slug,
    name,
    specialty,
    bio,
    education,
    ...(cases ? { cases } : {}),
    photoUrl: text(raw.photoUrl, "/images/brand/logo-transparent.png"),
    yearsExperience: num(raw.yearsExperience),
    active: raw.active !== false,
    order: num(raw.order),
  };
}

function normalizeGalleryItem(raw: Raw): GalleryItem | null {
  const caption = localized(raw.caption);
  if (!cleanText(raw.beforeImageUrl) || !cleanText(raw.afterImageUrl) || !cleanText(raw.serviceSlug) || !caption) {
    return null;
  }
  return {
    id: text(raw.id, raw.serviceSlug),
    beforeImageUrl: raw.beforeImageUrl,
    afterImageUrl: raw.afterImageUrl,
    serviceSlug: raw.serviceSlug,
    caption,
    placeholder: raw.placeholder === true,
    active: raw.active !== false,
    order: num(raw.order),
  };
}

function normalizeTestimonial(raw: Raw): Testimonial | null {
  const name = localized(raw.name);
  const service = localized(raw.service);
  const body = localized(raw.text);
  if (!name || !service || !body) return null;
  return {
    id: text(raw.id),
    name,
    service,
    text: body,
    rating: Math.min(5, Math.max(1, num(raw.rating, 5))),
    approved: raw.approved !== false,
    order: num(raw.order),
  };
}

function normalizePost(raw: Raw): Post | null {
  const title = localized(raw.title);
  const excerpt = localized(raw.excerpt);
  const content = localized(raw.content);
  const category = localized(raw.category);
  const publishedAt = isoDate(raw.publishedAt);
  if (!cleanText(raw.slug) || !title || !excerpt || !content || !category || !publishedAt) return null;
  const seo = isRecord(raw.seo)
    ? {
        title: localized(raw.seo.title) ?? title,
        description: localized(raw.seo.description) ?? excerpt,
      }
    : undefined;
  return {
    id: text(raw.id, raw.slug),
    slug: raw.slug,
    title,
    excerpt,
    content,
    coverImageUrl: text(raw.coverImageUrl, "/images/services/clinic-interior.jepg"),
    category,
    published: raw.published !== false,
    publishedAt,
    readingTimeMinutes: Math.max(1, num(raw.readingTimeMinutes, 4)),
    seo,
  };
}

function normalizeFaq(raw: Raw): Faq | null {
  const question = localized(raw.question);
  const answer = localized(raw.answer);
  if (!question || !answer || !FAQ_CATEGORIES.includes(raw.category as FaqCategory)) return null;
  return {
    id: text(raw.id),
    question,
    answer,
    category: raw.category as FaqCategory,
    serviceSlugs: Array.isArray(raw.serviceSlugs) ? raw.serviceSlugs.filter((s): s is string => typeof s === "string") : [],
    active: raw.active !== false,
    order: num(raw.order),
  };
}

function pickLocalized(value: unknown, fallback: LocalizedString): LocalizedString {
  return localized(value) ?? fallback;
}

function pickRecord(value: unknown): Raw {
  return isRecord(value) ? value : {};
}

function normalizeStats(value: unknown): StatItem[] | null {
  if (!Array.isArray(value) || value.length === 0) return null;
  const stats: StatItem[] = [];
  for (const item of value) {
    if (!isRecord(item)) return null;
    const label = localized(item.label);
    if (!label || typeof item.value !== "number" || !Number.isFinite(item.value)) return null;
    stats.push({
      value: item.value,
      label,
      suffix: typeof item.suffix === "string" ? item.suffix : undefined,
      decimals: typeof item.decimals === "number" ? item.decimals : undefined,
    });
  }
  return stats;
}

/** Field-level merge over the seed defaults, so partial or stale settings docs stay safe. */
function normalizeSettings(raw: Raw): SiteSettings {
  const fb = seedSettings;
  const hero = pickRecord(raw.hero);
  const about = pickRecord(raw.about);
  const seo = pickRecord(raw.seoDefaults);
  const socialsRaw = pickRecord(raw.socials);
  const socials = { ...fb.socials };
  for (const key of Object.keys(socials) as (keyof typeof socials)[]) {
    const candidate = socialsRaw[key];
    if (cleanText(candidate) && /^https:\/\//.test(candidate)) socials[key] = candidate;
  }
  const valuesRaw = about.values ?? raw.values;
  const values =
    Array.isArray(valuesRaw) && valuesRaw.length > 0
      ? valuesRaw.flatMap((item) => {
          if (!isRecord(item)) return [];
          const title = localized(item.title);
          const description = localized(item.description);
          return title && description ? [{ title, description }] : [];
        })
      : [];
  const phones = Array.isArray(raw.phones) ? raw.phones.filter(cleanText) : [];

  return {
    clinicName: pickLocalized(raw.clinicName, fb.clinicName),
    tagline: pickLocalized(raw.tagline, fb.tagline),
    logoUrl: cleanText(raw.logoUrl) ? raw.logoUrl : fb.logoUrl,
    logoWhiteUrl: cleanText(raw.logoWhiteUrl) ? raw.logoWhiteUrl : fb.logoWhiteUrl,
    phones: phones.length ? phones : fb.phones,
    whatsappNumber: cleanText(raw.whatsappNumber) ? raw.whatsappNumber.replace(/\D/g, "") : fb.whatsappNumber,
    email: cleanText(raw.email) ? raw.email : fb.email,
    address: pickLocalized(raw.address, fb.address),
    workingHours: pickLocalized(raw.workingHours, fb.workingHours),
    workingHoursNote: pickLocalized(raw.workingHoursNote, fb.workingHoursNote),
    mapLink: cleanText(raw.mapLink) ? raw.mapLink : fb.mapLink,
    mapEmbedUrl: cleanText(raw.mapEmbedUrl) ? raw.mapEmbedUrl : fb.mapEmbedUrl,
    socials,
    stats: normalizeStats(raw.stats) ?? fb.stats,
    hero: {
      eyebrow: pickLocalized(hero.eyebrow, fb.hero.eyebrow),
      titleLine1: pickLocalized(hero.titleLine1, fb.hero.titleLine1),
      titleLine2: pickLocalized(hero.titleLine2, fb.hero.titleLine2),
      subtitle: pickLocalized(hero.subtitle, fb.hero.subtitle),
    },
    about: {
      story: pickLocalized(about.story, fb.about.story),
      vision: pickLocalized(about.vision, fb.about.vision),
      mission: pickLocalized(about.mission, fb.about.mission),
      values: values.length ? values : fb.about.values,
    },
    seoDefaults: {
      title: pickLocalized(seo.title, fb.seoDefaults.title),
      description: pickLocalized(seo.description, fb.seoDefaults.description),
    },
  };
}

/* -------------------------------------------------------------------------- */
/*                                  Firestore                                 */
/* -------------------------------------------------------------------------- */

async function withTimeout<T>(promise: Promise<T>, fallback: T, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((resolve) => {
        timer = setTimeout(() => {
          console.warn(`[data] ${label} timed out after ${READ_TIMEOUT_MS}ms — using fallback.`);
          resolve(fallback);
        }, READ_TIMEOUT_MS);
      }),
    ]);
  } catch (error) {
    console.warn(`[data] ${label} failed — using fallback.`, error);
    return fallback;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function readCollection<T>(
  name: string,
  normalize: (raw: Raw) => T | null,
  fallback: T[],
): Promise<T[]> {
  const db = await withTimeout(getFirebaseDb(), null, `connect (${name})`);
  if (!db) return fallback;
  const snapshot = await withTimeout(getDocs(collection(db, name)), null, name);
  if (!snapshot) return fallback;

  const items: T[] = [];
  let invalid = 0;
  snapshot.forEach((docSnap) => {
    const data = docSnap.data() as Raw;
    const normalized = normalize({ ...data, id: cleanText(data.id) ? data.id : docSnap.id });
    if (normalized) items.push(normalized);
    else invalid += 1;
  });
  // Mixed or stale data (e.g. missing bilingual fields) → prefer the complete seed set.
  return items.length > 0 && invalid === 0 ? items : fallback;
}

async function readSettings(): Promise<SiteSettings> {
  const db = await withTimeout(getFirebaseDb(), null, "connect (settings)");
  if (!db) return seedSettings;
  const snapshot = await withTimeout(getDoc(doc(db, "settings", "site")), null, "settings/site");
  if (!snapshot || !snapshot.exists()) return seedSettings;
  return normalizeSettings(snapshot.data() as Raw);
}

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

/* -------------------------------------------------------------------------- */
/*                                 Public API                                 */
/* -------------------------------------------------------------------------- */

export const getSiteData = cache(async (): Promise<SiteData> => {
  const [settings, services, doctors, gallery, testimonials, posts, faqs] = await Promise.all([
    readSettings(),
    readCollection("services", normalizeService, seedServices),
    readCollection("doctors", normalizeDoctor, seedDoctors),
    readCollection("gallery", normalizeGalleryItem, seedGallery),
    readCollection("testimonials", normalizeTestimonial, seedTestimonials),
    readCollection("posts", normalizePost, seedPosts),
    readCollection("faqs", normalizeFaq, seedFaqs),
  ]);

  return {
    settings,
    services: byOrder(services.filter((item) => item.active)),
    doctors: byOrder(doctors.filter((item) => item.active)),
    gallery: byOrder(gallery.filter((item) => item.active)),
    testimonials: byOrder(testimonials.filter((item) => item.approved)),
    posts: posts.filter((item) => item.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    faqs: byOrder(faqs.filter((item) => item.active)),
  };
});

export const getSettings = async () => (await getSiteData()).settings;
export const getServices = async () => (await getSiteData()).services;
export const getDoctors = async () => (await getSiteData()).doctors;
export const getGallery = async () => (await getSiteData()).gallery;
export const getTestimonials = async () => (await getSiteData()).testimonials;
export const getPosts = async () => (await getSiteData()).posts;
export const getFaqs = async () => (await getSiteData()).faqs;

export async function getServiceBySlug(slug: string) {
  return (await getServices()).find((service) => service.slug === slug) ?? null;
}

export async function getDoctorBySlug(slug: string) {
  return (await getDoctors()).find((doctor) => doctor.slug === slug) ?? null;
}

export async function getPostBySlug(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug) ?? null;
}
