import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/constants";
import { getDoctors, getPosts, getServices } from "@/lib/data";
import { locales } from "@/i18n/routing";

const STATIC_PATHS: { path: string; changeFrequency: "daily" | "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/doctors", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
  { path: "/book", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/testimonials", changeFrequency: "monthly", priority: 0.6 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const [services, doctors, posts] = await Promise.all([getServices(), getDoctors(), getPosts()]);
  const entries: MetadataRoute.Sitemap = [];

  const add = (
    path: string,
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly",
    priority: number,
    lastModified?: string,
  ) => {
    const languages: Record<string, string> = {};
    for (const locale of locales) languages[locale] = `${base}/${locale}${path}`;
    languages["x-default"] = `${base}/ar${path}`;
    for (const locale of locales) {
      entries.push({
        url: `${base}/${locale}${path}`,
        alternates: { languages },
        changeFrequency,
        priority,
        lastModified: lastModified ? new Date(lastModified) : undefined,
      });
    }
  };

  for (const item of STATIC_PATHS) add(item.path, item.changeFrequency, item.priority);
  for (const service of services) add(`/services/${service.slug}`, "weekly", 0.8);
  for (const doctor of doctors) add(`/doctors/${doctor.slug}`, "monthly", 0.6);
  for (const post of posts) add(`/blog/${post.slug}`, "monthly", 0.6, post.publishedAt);

  return entries;
}
