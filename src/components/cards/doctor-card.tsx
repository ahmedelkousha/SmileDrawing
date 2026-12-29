import { useLocale, useTranslations } from "next-intl";
import { RiArrowRightLine, RiGraduationCapLine } from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/ui/smart-image";
import type { Doctor, Locale } from "@/types";

/**
 * Doctor card: official portrait + specialty + education + profile link.
 * The whole card is one link to the doctor page; the portrait is decorative
 * because the doctor's name labels the link.
 */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("doctors");
  const tc = useTranslations("common");
  const name = doctor.name[locale];

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card transition-all duration-300 hover:border-sky/40">
      <div className="relative aspect-[9/10] overflow-hidden bg-sky-pale">
        <SmartImage
          src={doctor.photoUrl}
          alt=""
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw"
          className="scale-90 object-cover object-top transition-transform duration-700 group-hover:scale-[0.94]"
        />
        <span className="absolute end-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[0.7rem] leading-none font-semibold text-sky-strong shadow-soft backdrop-blur">
          <span className="font-heading text-[0.7rem] sm:text-xs lg:text-sm leading-none text-navy">{doctor.yearsExperience}</span>{" "}
          {tc("yearsLabel", { count: doctor.yearsExperience })}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 md:p-3">
        <p className="text-[0.7rem] sm:text-xs leading-6 font-semibold text-sky-strong">{doctor.specialty[locale]}</p>
        <h3 className="font-heading mt-1.5 text-sm sm:text-xl text-foreground">
          <Link
            href={`/doctors/${doctor.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {name}
          </Link>
        </h3>

        {/* <div className="mt-5 flex items-start gap-3 border-t border-border/70 pt-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sky-pale text-sky-strong">
            <RiGraduationCapLine className="size-[1.15rem]" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[0.7rem] font-semibold text-muted-foreground">{t("educationTitle")}</p>
            <p className="mt-1 text-sm leading-6 text-foreground/85">{doctor.education[locale]}</p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-strong transition-colors duration-300 group-hover:text-navy">
            {t("profileCta")}
            <RiArrowRightLine
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </span>
        </div> */}
      </div>
    </article>
  );
}
