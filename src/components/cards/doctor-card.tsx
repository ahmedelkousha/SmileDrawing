import { useLocale, useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { RiArrowRightLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/ui/smart-image";
import { buildDoctorInquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import type { Doctor, Locale } from "@/types";

/** Doctor card: official portrait + specialty + WhatsApp booking shortcut. */
export function DoctorCard({ doctor, whatsappNumber }: { doctor: Doctor; whatsappNumber: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("doctors");
  const tc = useTranslations("common");
  const name = doctor.name[locale];
  const whatsappUrl = buildWhatsAppLink({
    phone: whatsappNumber,
    message: buildDoctorInquiryMessage(locale, name),
  });

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1.5">
      <Link
        href={`/doctors/${doctor.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-sky-pale outline-none after:absolute after:inset-0 after:z-10 focus-visible:after:ring-2 focus-visible:after:ring-ring"
        tabIndex={-1}
        aria-hidden
      >
        <SmartImage
          src={doctor.photoUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover object-top transition-transform duration-700 scale-90"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl text-foreground md:text-[1.35rem]">
              <Link
                href={`/doctors/${doctor.slug}`}
                className="outline-none after:absolute after:inset-0 after:z-0 focus-visible:after:ring-2 focus-visible:after:ring-ring"
              >
                {name}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-6 font-semibold text-sky-strong">{doctor.specialty[locale]}</p>
          </div>
          <span className="shrink-0 rounded-2xl bg-sky-pale px-3 py-2 text-center text-sky-strong">
            <span className="block font-heading text-xl leading-none">{doctor.yearsExperience}</span>
            <span className="mt-1 block text-[0.62rem] leading-tight font-semibold">{tc("yearsLabel")}</span>
          </span>
        </div>

        <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-border/70 pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-strong transition-colors group-hover:text-navy">
            {t("profileCta")}
            <RiArrowRightLine
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("bookCta")}: ${name}`}
            className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground shadow-soft transition-all duration-300 hover:scale-105 hover:bg-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <FaWhatsapp className="size-[1.15rem]" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
