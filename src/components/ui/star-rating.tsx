import { useTranslations } from "next-intl";
import { RiStarFill } from "react-icons/ri";
import { cn } from "@/lib/utils";

/** Five-star rating row with an accessible label. */
export function StarRating({ rating, className }: { rating: number; className?: string }) {
  const t = useTranslations("common");
  return (
    <span
      role="img"
      aria-label={t("ratingAria", { rating: Math.round(rating) })}
      className={cn("inline-flex items-center gap-0.5 text-star", className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <RiStarFill
          key={index}
          aria-hidden
          className={cn("size-4", index < Math.round(rating) ? "opacity-100" : "opacity-25")}
        />
      ))}
    </span>
  );
}
