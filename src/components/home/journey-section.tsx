import { getTranslations } from "next-intl/server";
import { RiBookOpenLine, RiCalendarLine, RiHeart3Line, RiStethoscopeLine } from "react-icons/ri";
import { Stagger } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  { icon: RiCalendarLine, tile: "bg-pastel-sky" },
  { icon: RiStethoscopeLine, tile: "bg-pastel-peach" },
  { icon: RiBookOpenLine, tile: "bg-pastel-lemon" },
  { icon: RiHeart3Line, tile: "bg-pastel-mint" },
] as const;

/** Patient journey: four pastel step cards with numbered order. */
export async function JourneySection() {
  const t = await getTranslations("home.journey");

  return (
    <section className="section-pad">
      <div className="container-shell">
        <SectionHeading align="center" eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, tile }, index) => (
            <article
              key={t(`steps.s${index + 1}.title`)}
              className={`relative h-full overflow-hidden rounded-3xl p-6 text-navy ${tile}`}
            >
              <span
                aria-hidden
                className="font-heading absolute -top-2 end-4 text-6xl leading-none text-navy/10 select-none"
              >
                0{index + 1}
              </span>
              <span className="relative grid size-13 place-items-center rounded-2xl bg-white/65 text-navy">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="font-heading relative mt-6 text-xl text-navy">{t(`steps.s${index + 1}.title`)}</h3>
              <p className="relative mt-2.5 text-sm leading-7 text-navy/75">{t(`steps.s${index + 1}.text`)}</p>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
