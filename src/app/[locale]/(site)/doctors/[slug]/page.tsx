import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  RiArrowRightLine,
  RiBookOpenLine,
  RiCheckLine,
  RiGraduationCapLine,
  RiStethoscopeLine,
} from 'react-icons/ri';
import { DoctorCard } from '@/components/cards/doctor-card';
import { Reveal, Stagger } from '@/components/motion/reveal';
import { CtaBanner } from '@/components/sections/cta-banner';
import { buttonVariants } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';
import { HeroBackdrop } from '@/components/ui/hero-backdrop';
import { SectionHeading } from '@/components/ui/section-heading';
import { SmartImage } from '@/components/ui/smart-image';
import { Link } from '@/i18n/navigation';
import { getDoctorBySlug, getSiteData } from '@/lib/data';
import { doctorWhatsAppUrl, generalWhatsAppUrl } from '@/lib/links';
import { buildPageMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) return {};
  return buildPageMetadata({
    locale: l,
    path: `/doctors/${doctor.slug}`,
    title: `${doctor.name[l]} — ${doctor.specialty[l]}`,
    description: doctor.bio[l],
    image: doctor.photoUrl,
  });
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const data = await getSiteData();
  const doctor = data.doctors.find((item) => item.slug === slug);
  if (!doctor) notFound();

  const t = await getTranslations({ locale, namespace: 'doctors' });
  const tn = await getTranslations({ locale, namespace: 'nav' });
  const tc = await getTranslations({ locale, namespace: 'common' });
  const th = await getTranslations({ locale, namespace: 'home.cta' });
  const name = doctor.name[locale];
  const whatsappUrl = doctorWhatsAppUrl(data.settings, locale, name);
  const others = data.doctors
    .filter((item) => item.slug !== doctor.slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-hero pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <HeroBackdrop />
        <div className="container-shell relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70"
          >
            <Link
              href="/"
              className="transition-colors hover:text-accent-strong"
            >
              {tc('home')}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <Link
              href="/doctors"
              className="transition-colors hover:text-accent-strong"
            >
              {tn('doctors')}
            </Link>
            <span aria-hidden className="text-white/35">
              /
            </span>
            <span aria-current="page" className="text-white">
              {name}
            </span>
          </nav>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="start" className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[400px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/15 bg-navy shadow-float">
                  <SmartImage
                    src={doctor.photoUrl}
                    alt={name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 400px, 88vw"
                    className="object-cover object-top"
                  />
                </div>
                {/* Physical left keeps the badge clear of the clinic mark printed on the poster's top-right corner in both locales. */}
                {/* <span className="glass absolute top-4 left-4 rounded-2xl px-4 py-2 text-xs font-semibold text-white shadow-float">
                  <span aria-hidden className="me-2 inline-block size-1.5 rounded-full bg-accent-strong align-middle" />
                  {t("heroCardBadge")}
                </span> */}
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal direction="end">
                <Eyebrow tone="dark">{t('hero.eyebrow')}</Eyebrow>
                <h1 className="font-heading mt-5 text-[2.3rem] text-white sm:text-5xl md:text-[3.4rem]">
                  {name}
                </h1>
                <p className="mt-4 text-base font-semibold text-accent-strong md:text-lg">
                  {doctor.specialty[locale]}
                </p>

                {/* <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
                    <span className="font-heading text-4xl leading-none text-accent-strong">{doctor.yearsExperience}</span>
                    <span className="max-w-28 text-xs leading-5 text-white/80">{t("experienceLabel")}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
                    <RiGraduationCapLine className="size-6 shrink-0 text-accent-strong" aria-hidden />
                    <span className="max-w-64 text-xs leading-6 text-white/85">{doctor.education[locale]}</span>
                  </div>
                </div> */}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: 'lg' }),
                      'w-full sm:w-auto'
                    )}
                  >
                    <FaWhatsapp className="size-5" aria-hidden />
                    {t('bookButton')}
                  </a>
                  <Link
                    href={`/book?doctor=${doctor.slug}`}
                    className={cn(
                      buttonVariants({ variant: 'outline-light', size: 'lg' }),
                      'w-full sm:w-auto'
                    )}
                  >
                    {tc('bookNow')}
                    <RiArrowRightLine
                      className="size-4 rtl:rotate-180"
                      aria-hidden
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Reveal>
              <article className="card-surface p-7 sm:p-9">
                <span className="grid size-12 place-items-center rounded-2xl bg-pastel-sky text-navy">
                  <RiBookOpenLine className="size-6" aria-hidden />
                </span>
                <h2 className="font-heading mt-5 text-2xl text-foreground sm:text-[2rem]">
                  {t('aboutTitle')}
                </h2>
                <p className="mt-4 text-base leading-9 text-foreground/80">
                  {doctor.bio[locale]}
                </p>
              </article>
            </Reveal>

            {doctor.cases?.[locale].length ? (
              <Reveal delay={0.04}>
                <article className="card-surface p-7 sm:p-9">
                  <h2 className="font-heading text-2xl text-foreground sm:text-[1.75rem]">
                    {t('casesTitle')}
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {doctor.cases[locale].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-7 text-foreground/85"
                      >
                        <RiCheckLine
                          className="mt-1 size-4 shrink-0 text-accent-strong"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ) : null}

            <Reveal delay={0.08}>
              <div className="grid gap-6 sm:grid-cols-2">
                <article className="card-surface h-full p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-pastel-lemon text-navy">
                    <RiGraduationCapLine className="size-6" aria-hidden />
                  </span>
                  <h2 className="font-heading mt-5 text-xl text-foreground">
                    {t('educationTitle')}
                  </h2>
                  <p className="mt-3 text-sm leading-8 text-muted-foreground">
                    {doctor.education[locale]}
                  </p>
                </article>
                <article className="card-surface h-full p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-pastel-mint text-navy">
                    <RiStethoscopeLine className="size-6" aria-hidden />
                  </span>
                  <h2 className="font-heading mt-5 text-xl text-foreground">
                    {t('specialtyLabel')}
                  </h2>
                  <p className="mt-3 text-sm leading-8 text-muted-foreground">
                    {doctor.specialty[locale]}
                  </p>
                </article>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] bg-cta p-7 text-white shadow-float sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute -top-16 -end-16 size-48 rounded-full bg-sky/25 blur-3xl" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:30px_30px] opacity-[0.07]" />
                </div>
                <div className="relative z-10">
                  {/* <Eyebrow tone="dark">{t('hero.eyebrow')}</Eyebrow> */}
                  <h2 className="font-heading mt-4 text-2xl leading-snug text-white">
                    {t('bookTitle', { name })}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/75">
                    {t('bookText')}
                  </p>
                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
                    >
                      <FaWhatsapp className="size-5" aria-hidden />
                      {t('bookButton')}
                    </a>
                    <Link
                      href={`/book?doctor=${doctor.slug}`}
                      className={cn(
                        buttonVariants({
                          variant: 'outline-light',
                          size: 'lg',
                        }),
                        'w-full'
                      )}
                    >
                      {t('bookCta')}
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {others.length > 0 ? (
        <section className="section-pad border-t border-border/70 bg-card">
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow={t('othersEyebrow')}
                title={t('othersTitle')}
                action={
                  <Link
                    href="/doctors"
                    className={cn(
                      buttonVariants({ variant: 'outline', size: 'md' })
                    )}
                  >
                    {t('backToDoctors')}
                    <RiArrowRightLine
                      className="size-4 rtl:rotate-180"
                      aria-hidden
                    />
                  </Link>
                }
              />
            </Reveal>
            <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <DoctorCard key={item.slug} doctor={item} />
              ))}
            </Stagger>
          </div>
        </section>
      ) : null}

      <CtaBanner
        eyebrow={th('eyebrow')}
        title={th('title')}
        text={th('text')}
        primary={{
          label: th('primary'),
          href: generalWhatsAppUrl(data.settings, locale),
          external: true,
        }}
        secondary={{ label: th('secondary'), href: '/services' }}
      />
    </>
  );
}
