import { useLocale, useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { RiArrowRightLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/ui/smart-image";
import { getCategoryTitle } from "@/lib/categories";
import { buildServiceInquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import type { Locale, Service } from "@/types";

/**
 * Service card used for related services on service detail pages.
 * Cards show no prices; the WhatsApp button opens a prefilled booking message.
 */
export function ServiceCard({ service, whatsappNumber }: { service: Service; whatsappNumber: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("services");
  const tc = useTranslations("common");
  const title = service.title[locale];
  const category = getCategoryTitle(service.category, locale);
  const whatsappUrl = buildWhatsAppLink({
    phone: whatsappNumber,
    message: buildServiceInquiryMessage(locale, title),
  });

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <SmartImage
          src={service.imageUrl}
          alt={title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy/55 via-navy/5 to-transparent" />
        <span className="absolute start-4 top-4 rounded-full bg-card/95 px-3 py-1 text-[0.7rem] font-semibold text-navy shadow-soft backdrop-blur">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl text-foreground md:text-[1.4rem]">
          <Link
            href={`/services/${service.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-0 focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{service.shortDescription[locale]}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-strong transition-colors group-hover:text-navy">
            {t("cardLink")}
            <RiArrowRightLine
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${tc("bookService")}: ${title}`}
            className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-sky-pale text-sky-strong shadow-soft transition-all duration-300 hover:scale-105 hover:bg-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <FaWhatsapp className="size-[1.15rem]" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
