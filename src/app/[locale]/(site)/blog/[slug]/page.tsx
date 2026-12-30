import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { RiArrowLeftLine, RiCalendarLine, RiTimeLine } from "react-icons/ri";
import { PostBody } from "@/components/blog/post-body";
import { ShareButtons } from "@/components/blog/share-buttons";
import { PostCard } from "@/components/cards/post-card";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { HeroBackdrop } from "@/components/ui/hero-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { Link } from "@/i18n/navigation";
import { getPostBySlug, getSiteData } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { generalWhatsAppUrl } from "@/lib/links";
import {
  absoluteUrl,
  buildPageMetadata,
  getBlogPostingJsonLd,
  getBreadcrumbJsonLd,
  localePath,
  serializeJsonLd,
} from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    locale: l,
    path: `/blog/${post.slug}`,
    title: post.seo?.title[l] ?? post.title[l],
    description: post.seo?.description[l] ?? post.excerpt[l],
    image: post.coverImageUrl,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const data = await getSiteData();
  const post = data.posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "blog.post" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const title = post.title[locale];
  const shareUrl = absoluteUrl(localePath(locale, `/blog/${post.slug}`));
  const related = [
    ...data.posts.filter((item) => item.slug !== post.slug && item.category.en === post.category.en),
    ...data.posts.filter((item) => item.slug !== post.slug && item.category.en !== post.category.en),
  ].slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-hero pt-32 pb-16 text-white md:pt-40 md:pb-20">
        <HeroBackdrop />
        <div className="container-shell relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70">
            <Link href="/" className="transition-colors hover:text-accent-strong">
              {tc("home")}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <Link href="/blog" className="transition-colors hover:text-accent-strong">
              {tn("blog")}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <span aria-current="page" className="line-clamp-1 max-w-60 text-white sm:max-w-md">
              {title}
            </span>
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <span aria-hidden className="size-1.5 rounded-full bg-accent-strong" />
              {post.category[locale]}
            </span>
            <h1 className="font-heading mt-6 text-[2.05rem] leading-tight text-white sm:text-5xl md:text-[3.2rem]">
              {title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/75">
              <span className="inline-flex items-center gap-2">
                <RiCalendarLine className="size-4 text-accent-strong" aria-hidden />
                <time dateTime={post.publishedAt}>
                  {t("publishedOn", { date: formatDate(post.publishedAt, locale, "d MMMM yyyy") })}
                </time>
              </span>
              <span className="inline-flex items-center gap-2">
                <RiTimeLine className="size-4 text-accent-strong" aria-hidden />
                {tc("minRead", { minutes: post.readingTimeMinutes })}
              </span>
            </div>
          </div>

          <Reveal className="relative mx-auto mt-10 max-w-4xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/15 bg-surface shadow-float md:rounded-[2.5rem]">
              <SmartImage
                src={post.coverImageUrl}
                alt={title}
                fill
                priority
                sizes="(min-width: 1024px) 896px, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <article className="card-surface mx-auto max-w-3xl p-7 sm:p-10 md:p-12">
            <PostBody content={post.content[locale]} />

            <div className="mt-10 border-t border-border/70 pt-7">
              <ShareButtons url={shareUrl} title={title} />
            </div>
          </article>

          <div className="mx-auto mt-8 max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-strong transition-colors hover:text-navy"
            >
              <RiArrowLeftLine className="size-4 rtl:rotate-180" aria-hidden />
              {t("back")}
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-pad border-t border-border/70 bg-card">
          <div className="container-shell">
            <Reveal>
              <SectionHeading eyebrow={t("relatedEyebrow")} title={t("relatedTitle")} />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{
          label: t("ctaButton"),
          href: generalWhatsAppUrl(data.settings, locale),
          external: true,
        }}
        secondary={{ label: tc("bookNow"), href: "/book" }}
        artwork={false}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            getBlogPostingJsonLd(locale, post, data.settings),
            getBreadcrumbJsonLd(locale, [
              { name: tc("home"), path: "" },
              { name: tn("blog"), path: "/blog" },
              { name: title, path: `/blog/${post.slug}` },
            ]),
          ]),
        }}
      />
    </>
  );
}
