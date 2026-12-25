import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { DoctorsCarousel } from "@/components/carousels/doctors-carousel";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Link } from "@/i18n/navigation";
import type { Doctor } from "@/types";

/**
 * Home doctors section: headline → dark center-stage carousel → "meet our
 * doctors" block with the decorated link to the full doctors page.
 */
export async function DoctorsPreview({ doctors }: { doctors: Doctor[] }) {
  if (doctors.length === 0) return null;
  const t = await getTranslations("home.doctors");

  return (
    <section className="pt-16 pb-16 md:pt-24 md:pb-24" aria-labelledby="home-doctors-title">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="home-doctors-title" className="font-heading mt-4 text-3xl text-foreground sm:text-4xl md:text-[2.7rem]">
            {t("headline")}
          </h2>
        </Reveal>
      </div>

      <Reveal className="mt-10 md:mt-12" y={20}>
        <DoctorsCarousel doctors={doctors} />
      </Reveal>

      <div className="container-shell">
        <Reveal className="mx-auto mt-10 flex max-w-2xl flex-col items-center text-center md:mt-12">
          <h3 className="font-heading text-2xl text-foreground sm:text-3xl md:text-[2.05rem]">{t("title")}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">{t("subtitle")}</p>
          <Link
            href="/doctors"
            className="group mt-6 inline-flex items-center gap-2.5 rounded-md text-base font-semibold text-foreground outline-none transition-colors duration-300 hover:text-sky-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 md:text-[1.05rem]"
          >
            <span className="relative inline-block pb-2">
              {t("cta")}
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-card text-navy shadow-soft transition-all duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
              <RiArrowRightLine
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
