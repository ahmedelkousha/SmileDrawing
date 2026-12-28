import { useLocale, useTranslations } from "next-intl";
import { RiArrowRightLine, RiCalendarLine, RiTimeLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/ui/smart-image";
import { formatDate } from "@/lib/format";
import type { Locale, Post } from "@/types";

/** Blog post card with a "Read now" bar that slides up on hover or focus. */
export function PostCard({ post }: { post: Post }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("blog");
  const tc = useTranslations("common");
  const title = post.title[locale];

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:border-accent hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <SmartImage
          src={post.coverImageUrl}
          alt={title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-700"
        />
        <span className="absolute start-4 top-4 rounded-full bg-card/95 px-3 py-1 text-[0.7rem] font-semibold text-navy shadow-soft backdrop-blur">
          {post.category[locale]}
        </span>
      </div>

      {/* Extra bottom space on hover devices, so the bar doesn't cover the excerpt */}
      <div className="flex flex-1 flex-col p-5 [@media(hover:hover)]:pb-16">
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
            className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">{post.excerpt[locale]}</p>
      </div>

      {/* Slide-up bar: the card link sits on top, so clicking it opens the post */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 flex h-14 translate-y-full items-center justify-center gap-2 bg-accent text-sm font-bold text-accent-foreground transition-transform duration-500 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none"
      >
        {t("readMore")}
        <RiArrowRightLine className="size-4 rtl:rotate-180" />
      </div>
    </article>
  );
}