import { useLocale } from "next-intl";
import { FaQuoteLeft } from "react-icons/fa6";
import { StarRating } from "@/components/ui/star-rating";
import type { Locale, Testimonial } from "@/types";

/** Patient review card with rating, quote, name and the service received. */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const locale = useLocale() as Locale;
  const name = testimonial.name[locale];
  const initial = name.trim().charAt(0) || "•";

  return (
    <figure className="flex h-full w-full flex-col rounded-3xl border border-border/70 bg-card p-7 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-sky-pale text-sky-strong">
          <FaQuoteLeft className="size-4" aria-hidden />
        </span>
        <StarRating rating={testimonial.rating} />
      </div>

      <blockquote className="mt-5 flex-1 text-[0.95rem] leading-8 text-foreground/85">
        “{testimonial.text[locale]}”
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg text-accent-strong"
        >
          {initial}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">{name}</span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">{testimonial.service[locale]}</span>
        </span>
      </figcaption>
    </figure>
  );
}
