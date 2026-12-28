import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import {
  RiAwardLine,
  RiBookOpenLine,
  RiCheckLine,
  RiCompassesLine,
  RiEyeLine,
  RiFocus3Line,
  RiHandHeartLine,
  RiHeart3Line,
  RiHospitalLine,
  RiMicroscopeLine,
  RiShieldCheckLine,
  RiTeamLine,
} from "react-icons/ri";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHero } from "@/components/ui/hero-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { getSiteData } from "@/lib/data";
import { generalWhatsAppUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace: "about.hero" });
  return buildPageMetadata({
    locale: l,
    path: "/about",
    title: t("title"),
    description: t("subtitle"),
    image: "/images/services/clinic-interior.jpeg",
  });
}

const VALUE_ICONS = [RiHandHeartLine, RiFocus3Line, RiHeart3Line, RiShieldCheckLine, RiBookOpenLine];
const VALUE_TILES = ["bg-pastel-sky", "bg-pastel-lemon", "bg-pastel-peach", "bg-pastel-mint", "bg-pastel-sky"];

const FACILITY_KEYS = ["f1", "f2", "f3", "f4"] as const;
const FACILITY_ICONS = [RiHospitalLine, RiMicroscopeLine, RiShieldCheckLine, RiTeamLine];
const FACILITY_TILES = ["bg-pastel-sky", "bg-pastel-lemon", "bg-pastel-mint", "bg-pastel-peach"];

const TECH_KEYS = ["t1", "t2", "t3", "t4"] as const;
const CERT_KEYS = ["c1", "c2", "c3", "c4"] as const;

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "about" });
  const { settings } = await getSiteData();
  const whatsappUrl = generalWhatsAppUrl(settings, locale);
  const about = settings.about;

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.subtitle")} />

      {/* Story + vision & mission */}
      <section className="section-pad">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="start" className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-surface shadow-float">
                <SmartImage
                  src="/images/services/clinic-interior.jpeg"
                  alt={settings.clinicName[locale]}
                  fill
                  sizes="(min-width: 1024px) 460px, 92vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" />
              </div>
              {/* <div className="glass absolute -bottom-6 start-5 rounded-2xl px-5 py-4 shadow-float sm:start-8">
                <p className="font-heading text-3xl leading-none text-white">1447</p>
                <p className="mt-2 max-w-40 text-xs leading-5 text-white/80">{settings.tagline[locale]}</p>
              </div> */}
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{t("story.eyebrow")}</Eyebrow>
              <h2 className="font-heading mt-4 text-3xl text-foreground sm:text-4xl md:text-[2.7rem]">{t("story.title")}</h2>
              <p className="mt-5 text-base leading-9 text-muted-foreground md:text-lg">{about.story[locale]}</p>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.1}>
                <article className="h-full rounded-3xl border border-sky/25 bg-sky-pale p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-card text-sky-strong shadow-soft">
                    <RiEyeLine className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-heading mt-4 text-xl text-navy">{t("vision.title")}</h3>
                  <p className="mt-2.5 text-sm leading-8 text-navy/75">{about.vision[locale]}</p>
                </article>
              </Reveal>
              <Reveal delay={0.18}>
                <article className="h-full rounded-3xl border border-accent-strong/40 bg-pastel-lemon/60 p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-card text-navy shadow-soft">
                    <RiCompassesLine className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-heading mt-4 text-xl text-navy">{t("mission.title")}</h3>
                  <p className="mt-2.5 text-sm leading-8 text-navy/75">{about.mission[locale]}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad border-y border-border/70 bg-card">
        <div className="container-shell">
          <SectionHeading align="center" eyebrow={t("values.eyebrow")} title={t("values.title")} description={t("values.subtitle")} />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((value, index) => {
              const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
              const lastOdd = index === about.values.length - 1 && about.values.length % 2 === 1;
              return (
                <article
                  key={value.title.en}
                  className={`h-full rounded-3xl border border-border/70 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-card ${
                    lastOdd ? "lg:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid size-13 place-items-center rounded-2xl text-navy ${VALUE_TILES[index % VALUE_TILES.length]}`}>
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span aria-hidden className="font-heading text-4xl leading-none text-navy/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading mt-5 text-xl text-foreground">{value.title[locale]}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{value.description[locale]}</p>
                </article>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow={t("facilities.eyebrow")}
            title={t("facilities.title")}
            description={t("facilities.subtitle")}
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_KEYS.map((key, index) => {
              const Icon = FACILITY_ICONS[index];
              return (
                <article key={key} className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-card">
                  <span className={`grid size-13 place-items-center rounded-2xl text-navy ${FACILITY_TILES[index]}`}>
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="font-heading mt-5 text-lg leading-snug text-foreground">
                    {t(`facilities.items.${key}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{t(`facilities.items.${key}.text`)}</p>
                </article>
              );
            })}
          </Stagger>

          {/* Technology + certifications */}
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="relative h-full overflow-hidden rounded-[2.5rem] bg-cta p-8 text-white sm:p-10">
                <Image
                  src="/images/tooth-crown.png"
                  alt=""
                  aria-hidden
                  width={1024}
                  height={1536}
                  sizes="240px"
                  className="pointer-events-none absolute -end-8 -bottom-16 hidden h-[115%] w-auto object-contain opacity-25 mix-blend-screen select-none sm:block"
                />
                <div className="relative z-10">
                  <Eyebrow tone="dark">{t("technology.eyebrow")}</Eyebrow>
                  <h3 className="font-heading mt-5 max-w-md text-2xl text-white sm:text-[1.9rem]">{t("technology.title")}</h3>
                  <ul className="mt-7 space-y-4">
                    {TECH_KEYS.map((key) => (
                      <li key={key} className="flex items-start gap-3 text-sm leading-7 text-white/85 sm:text-base">
                        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                          <RiCheckLine className="size-4" aria-hidden />
                        </span>
                        <span>{t(`technology.items.${key}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="h-full rounded-[2.5rem] border border-border/70 bg-card p-8 shadow-card sm:p-10">
                <Eyebrow>{t("certifications.eyebrow")}</Eyebrow>
                <h3 className="font-heading mt-5 text-2xl text-foreground sm:text-[1.9rem]">{t("certifications.title")}</h3>
                <ul className="mt-7 space-y-4">
                  {CERT_KEYS.map((key) => (
                    <li key={key} className="flex items-start gap-3 text-sm leading-7 text-foreground/85 sm:text-base">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-sky-pale text-sky-strong">
                        <RiAwardLine className="size-4" aria-hidden />
                      </span>
                      <span>{t(`certifications.items.${key}`)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow={t("hero.eyebrow")}
        title={t("cta.title")}
        text={t("cta.text")}
        primary={{ label: t("cta.primary"), href: "/doctors" }}
        secondary={{ label: t("cta.secondary"), href: whatsappUrl, external: true }}
      />
    </>
  );
}
