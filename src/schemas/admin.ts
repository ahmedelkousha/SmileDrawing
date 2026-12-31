import { z } from 'zod';

const today = () => new Date().toLocaleDateString('en-CA');

const nonEmpty = z.string().trim().min(1);
const localizedString = z.object({
  ar: nonEmpty,
  en: nonEmpty,
});

const imageUrl = z
  .string()
  .trim()
  .refine((value) => /^https?:\/\//i.test(value) || value.startsWith('/'), {
    message: 'Must be an https:// URL or a site-relative / path',
  });

export const doctorPayloadSchema = z.object({
  slug: nonEmpty.regex(
    /^[a-z0-9-]+$/,
    'Slug must contain lowercase letters, numbers, or hyphens'
  ),
  name: localizedString,
  specialty: localizedString,
  bio: localizedString,
  education: localizedString,
  cases: z
    .object({
      ar: z.array(nonEmpty),
      en: z.array(nonEmpty),
    })
    .optional(),
  photoUrl: imageUrl,
  yearsExperience: z.number().int().min(0).max(80),
  active: z.boolean().default(true),
  order: z.number().int().min(0).default(1),
});

export const galleryPayloadSchema = z.object({
  serviceSlug: nonEmpty,
  caption: localizedString,
  beforeImageUrl: imageUrl,
  afterImageUrl: imageUrl,
  placeholder: z.boolean().optional(),
  active: z.boolean().default(true),
  order: z.number().int().min(0).default(1),
});

export const postPayloadSchema = z.object({
  slug: nonEmpty.regex(
    /^[a-z0-9-]+$/,
    'Slug must contain lowercase letters, numbers, or hyphens'
  ),
  title: localizedString,
  excerpt: localizedString,
  content: localizedString,
  category: localizedString,
  coverImageUrl: imageUrl,
  published: z.boolean().default(true),
  publishedAt: z.iso
    .date('Date must be YYYY-MM-DD')
    .refine((date) => date <= today(), 'Date cannot be in the future'),
  readingTimeMinutes: z.number().int().min(1).max(60).default(4),
});

export type ManagedCollection = 'doctors' | 'gallery' | 'posts';
