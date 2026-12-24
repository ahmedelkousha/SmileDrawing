import { getTranslations } from "next-intl/server";
import {
  RiChatHeartLine,
  RiFileList3Line,
  RiHeartPulseLine,
  RiStethoscopeLine,
  RiTeamLine,
} from "react-icons/ri";
import { Stagger } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const FEATURES = [
  { icon: RiChatHeartLine, tile: "bg-pastel-sky" },
  { icon: RiFileList3Line, tile: "bg-pastel-lemon" },
  { icon: RiStethoscopeLine, tile: "bg-pastel-mint" },
  { icon: RiTeamLine, tile: "bg-pastel-peach" },
  { icon: RiHeartPulseLine, tile: "bg-pastel-sky" },
] as const;

/**
 * "Why Smile Drawing?" — five feature cards on a white band. The row wraps in
 * a centered 3 + 2 layout on desktop (2 + 2 + 1 on tablet, stacked on phones).
 */
export async function WhySection() {
  const t = await getTranslations("home.why");

  return (
    <section className="section-pad border-y border-border/70 bg-card">
      <div className="container-shell">
        <SectionHeading align="center" eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

        <Stagger
          className="mt-12 flex flex-wrap justify-center gap-5"
          itemClassName="w-full sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)]"
        >
          {FEATURES.map(({ icon: Icon, tile }, index) => (
            <article
              key={t(`features.f${index + 1}.title`)}
              className="h-full rounded-3xl border border-border/70 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-card"
            >
              <span className={`grid size-13 place-items-center rounded-2xl text-navy ${tile}`}>
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="font-heading mt-5 text-xl text-foreground">{t(`features.f${index + 1}.title`)}</h3>
              <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{t(`features.f${index + 1}.text`)}</p>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
