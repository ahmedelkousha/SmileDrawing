import { cache } from "react";
import { collection, getDocs } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase/client";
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
  GalleryItem,
  LocalizedList,
  LocalizedString,
  Post,
  Service,
  SiteSettings,
  Testimonial,
} from "@/types";

/**
 * Server-side data access:
 * - Static from seed files: `settings`, `services`, `testimonials`, `faqs`.
 * - Dynamic from Firestore (with seed fallback): `doctors`, `gallery`, `posts`.
 */

const READ_TIMEOUT_MS = 2500;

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

export function normalizeDoctor(raw: Raw): Doctor | null {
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

export function normalizeGalleryItem(raw: Raw): GalleryItem | null {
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

export function normalizePost(raw: Raw): Post | null {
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
    coverImageUrl: text(raw.coverImageUrl, "/images/services/clinic-interior.jpg"),
    category,
    published: raw.published !== false,
    publishedAt,
    readingTimeMinutes: Math.max(1, num(raw.readingTimeMinutes, 4)),
    seo,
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

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

/* -------------------------------------------------------------------------- */
/*                                 Public API                                 */
/* -------------------------------------------------------------------------- */

export const getSiteData = cache(async (): Promise<SiteData> => {
  const [doctors, gallery, posts] = await Promise.all([
    readCollection("doctors", normalizeDoctor, seedDoctors),
    readCollection("gallery", normalizeGalleryItem, seedGallery),
    readCollection("posts", normalizePost, seedPosts),
  ]);

  return {
    settings: seedSettings,
    services: byOrder(seedServices.filter((item) => item.active)),
    doctors: byOrder(doctors.filter((item) => item.active)),
    gallery: byOrder(gallery.filter((item) => item.active)),
    testimonials: byOrder(seedTestimonials.filter((item) => item.approved)),
    posts: posts.filter((item) => item.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    faqs: byOrder(seedFaqs.filter((item) => item.active)),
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
