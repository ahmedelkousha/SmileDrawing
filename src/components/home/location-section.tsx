import { getLocale, getTranslations } from 'next-intl/server';
import {
  RiMapPinLine,
  RiPhoneLine,
  RiTimeLine,
  RiWhatsappLine,
} from 'react-icons/ri';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { buildGeneralInquiryMessage, buildWhatsAppLink } from '@/lib/whatsapp';
import type { Locale, LocalizedString } from '@/types';

type LocationSectionProps = {
  clinicName: LocalizedString;
  address: LocalizedString;
  workingHours: LocalizedString;
  workingHoursNote: LocalizedString;
  phone: string;
  whatsappNumber: string;
  mapEmbedUrl: string;
  mapLink: string;
};

/** Clinic location: address, hours, booking actions and map. */
export async function LocationSection({
  clinicName,
  address,
  workingHours,
  workingHoursNote,
  phone,
  whatsappNumber,
  mapEmbedUrl,
  mapLink,
}: LocationSectionProps) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('home.location');
  const whatsappUrl = buildWhatsAppLink({
    phone: whatsappNumber,
    message: buildGeneralInquiryMessage(locale),
  });

  const details = [
    {
      icon: RiMapPinLine,
      label: t('location'),
      title: clinicName[locale],
      text: address[locale],
    },
    {
      icon: RiTimeLine,
      label: t('hours'),
      title: workingHours[locale],
      text: workingHoursNote[locale],
    },
  ];

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <div className="rounded-[2.5rem] bg-cta p-5 text-white shadow-card sm:p-8 md:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid flex-1 gap-6 md:grid-cols-2">
                {details.map(({ icon: Icon, label, title, text }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-accent-strong/40 text-accent-strong">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-accent-strong">
                        {label}
                      </p>
                      <h3 className="font-heading mt-1 text-sm font-bold text-white sm:text-lg">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs leading-7 text-white/70">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'accent', size: 'md' })
                  )}
                >
                  <RiWhatsappLine className="size-5" aria-hidden />
                  {t('book')}
                </a>
                <a
                  href={`tel:${phone}`}
                  className={cn(
                    buttonVariants({ variant: 'outline-light', size: 'md' })
                  )}
                >
                  <RiPhoneLine className="size-5" aria-hidden />
                  {t('call')}
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-accent-strong/25 p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3">
                <h2 className="font-heading text-lg text-white sm:text-xl">
                  {t('title')}
                </h2>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-accent-strong underline-offset-4 hover:underline"
                >
                  {t('directions')}
                </a>
              </div>
              <iframe
                src={mapEmbedUrl}
                title={t('title')}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-72 w-full rounded-2xl border-0 bg-white md:h-96"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
