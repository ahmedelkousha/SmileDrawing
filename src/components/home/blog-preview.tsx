import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { PostCard } from "@/components/cards/post-card";
import { Carousel } from "@/components/carousels/carousel";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Post } from "@/types";

/** Home latest articles carousel. */
export async function BlogPreview({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  const t = await getTranslations("home.blog");
  const tb = await getTranslations("blog");

  return (
    <section className="section-pad border-t border-border/70 bg-cta">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            // eyebrow={t("eyebrow")}
            title={t("title")}
            // description={t("subtitle")}
            tone="dark"
            action={
              <Link href="/blog" className={cn(buttonVariants({ variant: "outline", size: "md" }))}>
                {t("cta")}
                <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            }
          />
        </Reveal>

        <Reveal className="mt-8">
          <Carousel
          equalHeight
            ariaLabel={tb("hero.title")}
            perView={{ base: 1, sm: 2, lg: 3 }}
            items={posts.slice(0, 6).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          />
        </Reveal>
      </div>
    </section>
  );
}
