import { getLocale, getTranslations } from "next-intl/server";
import { RiArrowRightLine, RiDragMove2Line } from "react-icons/ri";
import { Carousel } from "@/components/carousels/carousel";
import { BeforeAfterSlider } from "@/components/gallery/before-after-slider";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Chip } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { GalleryItem, Locale, Service } from "@/types";

/** Featured before/after cases on a dark gradient band, inside a Swiper carousel. */
export async function ResultsSection({ gallery, services }: { gallery: GalleryItem[]; services: Service[] }) {
  if (gallery.length === 0) return null;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "home.results" });
  const tg = await getTranslations({ locale, namespace: "gallery" });
  const serviceTitle = (slug: string) => services.find((service) => service.slug === slug)?.title[locale] ?? slug;

  return (
    <section className="section-pad relative overflow-hidden bg-cta text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -end-24 size-[24rem] rounded-full bg-sky/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:36px_36px] opacity-[0.06]" />
      </div>

      <div className="container-shell relative z-10">
        <Reveal>
          <SectionHeading
            tone="dark"
            // eyebrow={t("eyebrow")}
            title={t("title")}
            // description={t("subtitle")}
            // action={
            //   <Link href="/gallery" className={cn(buttonVariants({ variant: "outline-light", size: "md" }))}>
            //     {t("cta")}
            //     <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
            //   </Link>
            // }
          />
        </Reveal>

        <Reveal className="mt-8">
          <Carousel
            tone="light"
            ariaLabel={tg("hero.title")}
            perView={{ base: 1, sm: 2, lg: 3 }}
            items={gallery.map((item) => (
              <article
                key={item.id}
                className="flex h-full w-full flex-col rounded-3xl bg-card p-3 text-foreground shadow-float"
              >
                <BeforeAfterSlider
                  beforeImageUrl={item.beforeImageUrl}
                  afterImageUrl={item.afterImageUrl}
                  caption={item.caption[locale]}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                />
                <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
                  <Chip className="self-center">{serviceTitle(item.serviceSlug)}</Chip>
                  {/* <p className="font-heading mt-3 text-lg leading-snug text-foreground">{item.caption[locale]}</p> */}
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <RiDragMove2Line className="size-4 text-sky-strong" aria-hidden />
                    {t("hint")}
                  </p>
                </div>
              </article>
            ))}
          />
        </Reveal>
      </div>
    </section>
  );
}
