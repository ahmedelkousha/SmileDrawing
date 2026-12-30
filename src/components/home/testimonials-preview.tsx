import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Carousel } from "@/components/carousels/carousel";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

/** Home patient reviews carousel on a soft sky band. */
export async function TestimonialsPreview({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;
  const t = await getTranslations("home.testimonials");
  const tt = await getTranslations("testimonials");

  return (
    <section className="section-pad border-y border-border/60 bg-cta">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("subtitle")}
            tone="dark"
            action={
              <Link href="/testimonials" className={cn(buttonVariants({ variant: "outline", size: "md" }))}>
                {t("cta")}
                <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            }
          />
        </Reveal>

        <Reveal className="mt-8">
          <Carousel
            ariaLabel={tt("hero.title")}
            perView={{ base: 1, sm: 2, lg: 3 }}
            items={testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          />
        </Reveal>
      </div>
    </section>
  );
}
