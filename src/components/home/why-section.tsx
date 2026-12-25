import { getTranslations } from "next-intl/server";
import {
  PiChatsCircleDuotone,
  PiClipboardTextDuotone,
  PiHeartbeatDuotone,
  PiToothDuotone,
  PiUsersThreeDuotone,
} from "react-icons/pi";
import { Stagger } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const FEATURES = [
  PiChatsCircleDuotone,
  PiClipboardTextDuotone,
  PiToothDuotone,
  PiUsersThreeDuotone,
  PiHeartbeatDuotone,
];

/** "Why Smile Drawing?" — five cards sharing the stats section's card style. */
export async function WhySection() {
  const t = await getTranslations("home.why");

  return (
    <section className="section-pad border-y border-border/70 bg-card">
      <div className="container-shell">
        <SectionHeading align="center" eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

        <Stagger
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-12"
          itemClassName="sm:col-span-6 sm:[&:last-child]:col-start-4 lg:col-span-4 lg:[&:last-child]:col-start-auto lg:[&:nth-child(4)]:col-start-3"
        >
          {FEATURES.map((Icon, index) => (
            <article
              key={index}
              className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-white/15 bg-navy-deep px-6 py-8 text-center text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card md:py-10"
            >
              <span
                aria-hidden
                className="absolute inset-x-8 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent-strong to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />
              <span
                aria-hidden
                className="grid size-14 place-items-center rounded-full border border-accent-strong/40 text-accent-strong"
              >
                <Icon className="size-7" />
              </span>
              <span aria-hidden className="font-heading mt-5 text-5xl opacity-90 leading-none text-white tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span aria-hidden className="mt-4 h-px w-10 bg-accent-strong/60" />
              <h3 className="font-heading mt-4 text-xl text-white">
                {t(`features.f${index + 1}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/75">
                {t(`features.f${index + 1}.text`)}
              </p>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}