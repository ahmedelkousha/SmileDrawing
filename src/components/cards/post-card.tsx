import { useLocale, useTranslations } from "next-intl";
import { RiArrowRightLine, RiCalendarLine, RiTimeLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/ui/smart-image";
import { formatDate } from "@/lib/format";
import type { Locale, Post } from "@/types";

/** Blog post card: cover, category chip, date + reading time, title and excerpt. */
export function PostCard({ post }: { post: Post }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("blog");
  const tc = useTranslations("common");
  const title = post.title[locale];

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <SmartImage
          src={post.coverImageUrl}
          alt={title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute start-4 top-4 rounded-full bg-card/95 px-3 py-1 text-[0.7rem] font-semibold text-navy shadow-soft backdrop-blur">
          {post.category[locale]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <RiCalendarLine className="size-3.5 text-sky" aria-hidden />
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale, "d MMMM yyyy")}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RiTimeLine className="size-3.5 text-sky" aria-hidden />
            {tc("minRead", { minutes: post.readingTimeMinutes })}
          </span>
        </div>

        <h3 className="font-heading mt-3 text-xl leading-snug text-foreground md:text-[1.35rem]">
          <Link
            href={`/blog/${post.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-0 focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-muted-foreground">{post.excerpt[locale]}</p>

        <span className="mt-6 inline-flex items-center gap-2 border-t border-border/70 pt-4 text-sm font-semibold text-sky-strong transition-colors group-hover:text-navy">
          {t("readMore")}
          <RiArrowRightLine
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          />
        </span>
      </div>
    </article>
  );
}
