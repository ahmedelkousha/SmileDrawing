"use client";

import { useDeferredValue, useState } from "react";
import { useTranslations } from "next-intl";
import { RiArrowLeftSLine, RiArrowRightSLine, RiSearchLine } from "react-icons/ri";
import { PostCard } from "@/components/cards/post-card";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";
import type { Post } from "@/types";

const PAGE_SIZE = 6;

/** Blog listing with keyword search and client-side pagination. */
export function BlogExplorer({ posts }: { posts: Post[] }) {
  const t = useTranslations("blog");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const deferredQuery = useDeferredValue(query);

  const onSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const needle = deferredQuery.trim().toLowerCase();
  const filtered = needle
    ? posts.filter((post) =>
        [post.title.ar, post.title.en, post.excerpt.ar, post.excerpt.en, post.category.ar, post.category.en].some((text) =>
          text.toLowerCase().includes(needle),
        ),
      )
    : posts;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const reset = () => {
    setQuery("");
    setPage(1);
  };

  return (
    <div>
      <div className="relative mx-auto w-full max-w-xl">
        <label htmlFor="blog-search" className="sr-only">
          {t("searchLabel")}
        </label>
        <RiSearchLine
          aria-hidden
          className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(event) => onSearch(event.target.value)}
          placeholder={t("searchPlaceholder")}
          className="h-13 w-full rounded-full border border-border bg-card px-12 text-sm text-foreground shadow-soft outline-none transition-colors placeholder:text-muted-foreground focus:border-sky focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      </div>

      <p className="mt-8 text-sm font-medium text-muted-foreground" aria-live="polite">
        {t("resultsCount", { count: filtered.length })}
      </p>

      {visible.length === 0 ? (
        <EmptyState
          className="mt-6"
          icon={<RiSearchLine aria-hidden />}
          title={t("noResultsTitle")}
          text={t("noResultsText")}
          action={
            <button type="button" onClick={reset} className={buttonVariants({ variant: "navy" })}>
              {t("reset")}
            </button>
          }
        />
      ) : (
        <>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <li key={post.slug} className="flex">
                <PostCard post={post} />
              </li>
            ))}
          </ul>

          {totalPages > 1 ? (
            <nav aria-label={t("pageOf", { page: currentPage, total: totalPages })} className="mt-12 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setPage(Math.max(1, currentPage - 1))}
                disabled={currentPage <= 1}
                aria-label={t("prevPage")}
                className={buttonVariants({ variant: "outline", size: "icon" })}
              >
                <RiArrowLeftSLine className="size-5 rtl:rotate-180" aria-hidden />
              </button>
              <span className="min-w-28 text-center text-sm font-semibold text-foreground" aria-current="page">
                {t("pageOf", { page: currentPage, total: totalPages })}
              </span>
              <button
                type="button"
                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage >= totalPages}
                aria-label={t("nextPage")}
                className={buttonVariants({ variant: "outline", size: "icon" })}
              >
                <RiArrowRightSLine className="size-5 rtl:rotate-180" aria-hidden />
              </button>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
