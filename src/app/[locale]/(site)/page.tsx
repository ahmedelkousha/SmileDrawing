import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { BlogPreview } from '@/components/home/blog-preview';
import { DoctorsPreview } from '@/components/home/doctors-preview';
import { FaqPreview } from '@/components/home/faq-preview';
import { HeroSection } from '@/components/home/hero-section';
import { HomeCta } from '@/components/home/home-cta';
import { JourneySection } from '@/components/home/journey-section';
import { ResultsSection } from '@/components/home/results-section';
import { ServicesPreview } from '@/components/home/services-preview';
import { StatsSection } from '@/components/home/stats-section';
import { TestimonialsPreview } from '@/components/home/testimonials-preview';
import { WhySection } from '@/components/home/why-section';
import { getSiteData } from '@/lib/data';
import { generalWhatsAppUrl } from '@/lib/links';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';
import { LocationSection } from '@/components/home/location-section';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const { settings } = await getSiteData();
  return buildPageMetadata({
    locale: l,
    path: '/',
    title: settings.seoDefaults.title[l],
    description: settings.seoDefaults.description[l],
    image: '/images/family.webp',
  });
}

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const data = await getSiteData();
  const whatsappUrl = generalWhatsAppUrl(data.settings, locale);

  return (
    <>
      <HeroSection settings={data.settings} whatsappUrl={whatsappUrl} />
      <StatsSection stats={data.settings.stats} />
      <ServicesPreview
        services={data.services}
        whatsappNumber={data.settings.whatsappNumber}
        whatsappUrl={whatsappUrl}
      />
      <DoctorsPreview doctors={data.doctors.slice(0, 6)} />
      <ResultsSection
        gallery={data.gallery.slice(0, 6)}
        services={data.services}
      />
      <WhySection />
      {/* <JourneySection /> */}
      <TestimonialsPreview testimonials={data.testimonials.slice(0, 8)} />
      <FaqPreview faqs={data.faqs} />
      <BlogPreview posts={data.posts} />
      <LocationSection
        clinicName={data.settings.clinicName}
        address={data.settings.address}
        workingHours={data.settings.workingHours}
        workingHoursNote={data.settings.workingHoursNote}
        phone={data.settings.phones[0]}
        whatsappNumber={data.settings.whatsappNumber}
        mapEmbedUrl={data.settings.mapEmbedUrl}
        mapLink={data.settings.mapLink}
      />
      {/* <HomeCta whatsappUrl={whatsappUrl} /> */}
    </>
  );
}
