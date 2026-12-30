"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { RiCloseLine, RiInformationLine, RiZoomInLine } from "react-icons/ri";
import { BeforeAfterSlider } from "@/components/gallery/before-after-slider";
import { Chip } from "@/components/ui/eyebrow";
import { SmartImage } from "@/components/ui/smart-image";
import { EmptyState } from "@/components/ui/states";
import { serviceCategories } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { GalleryItem, Locale, Service, ServiceCategory } from "@/types";

type Filter = "all" | ServiceCategory;

const pillBase =
  "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const pillActive = "border-navy bg-navy text-white shadow-soft";
const pillIdle = "border-border bg-card text-foreground hover:border-sky hover:text-sky-strong";

/** Interactive gallery: filter by service, compare before/after, enlarge any case in a lightbox. */
export function GalleryExplorer({ gallery, services }: { gallery: GalleryItem[]; services: Service[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("gallery");
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Only offer filters that actually have cases, ordered like the services categories.
  const filters = useMemo(() => {
    const usedCategories = new Set(
      gallery
        .map((item) => services.find((service) => service.slug === item.serviceSlug)?.category)
        .filter((category): category is ServiceCategory => Boolean(category)),
    );
    const list: { key: Filter; label: string }[] = [{ key: "all", label: t("all") }];
    for (const category of serviceCategories) {
      if (usedCategories.has(category.key)) list.push({ key: category.key, label: category.title[locale] });
    }
    return list;
  }, [gallery, services, locale, t]);

  const serviceTitle = (slug: string) => services.find((service) => service.slug === slug)?.title[locale] ?? slug;
  const categoryOf = (slug: string) => services.find((service) => service.slug === slug)?.category;

  const visible = filter === "all" ? gallery : gallery.filter((item) => categoryOf(item.serviceSlug) === filter);
  const hasPlaceholders = gallery.some((item) => item.placeholder);

  useEffect(() => {
    if (!lightbox) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [lightbox]);

  return (
    <div>
      {/* {hasPlaceholders ? (
        <p className="mb-8 flex items-start gap-3 rounded-2xl border border-sky/25 bg-sky-pale px-5 py-4 text-sm leading-7 text-navy">
          <RiInformationLine className="mt-1 size-5 shrink-0 text-sky-strong" aria-hidden />
          <span>{t("placeholderNote")}</span>
        </p>
      ) : null} */}

      <div role="group" aria-label={t("filterLabel")} className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={cn(pillBase, filter === item.key ? pillActive : pillIdle)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          className="mt-10"
          title={t("emptyTitle")}
          text={t("emptyText")}
          action={
            <button type="button" onClick={() => setFilter("all")} className={cn(pillBase, pillActive)}>
              {t("reset")}
            </button>
          }
        />
      ) : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.id}>
              <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-3 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
                <div role="group" aria-label={t("compareAria", { caption: item.caption[locale] })}>
                  <BeforeAfterSlider
                    beforeImageUrl={item.beforeImageUrl}
                    afterImageUrl={item.afterImageUrl}
                    caption={item.caption[locale]}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
                  <Chip className="self-start">{serviceTitle(item.serviceSlug)}</Chip>
                  {/* <p className="font-heading mt-3 text-lg leading-snug text-foreground">{item.caption[locale]}</p> */}
                  <div className="mt-4 flex flex-1 items-end justify-between gap-3 border-t border-border/70 pt-3">
                    <span className="text-xs text-muted-foreground">{t("hint")}</span>
                    <button
                      type="button"
                      onClick={() => setLightbox(item)}
                      aria-label={`${t("viewImage")}: ${item.caption[locale]}`}
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-sky-pale text-sky-strong transition-colors hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <RiZoomInLine className="size-5" aria-hidden />
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("lightboxLabel")}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightbox(null);
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t("lightboxLabel")}
            className="absolute end-4 top-4 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:end-8 sm:top-8"
          >
            <RiCloseLine className="size-6" aria-hidden />
          </button>
          <figure className="flex w-full max-w-4xl flex-col items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy shadow-float">
              <SmartImage
                src={lightbox.afterImageUrl}
                alt={`${t("after")} — ${lightbox.caption[locale]}`}
                fill
                sizes="(min-width: 1024px) 900px, 94vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-white/85 md:text-base">
              <span className="font-semibold text-accent-strong">{serviceTitle(lightbox.serviceSlug)}</span>
              <span className="mx-2 text-white/35">•</span>
              {lightbox.caption[locale]}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
