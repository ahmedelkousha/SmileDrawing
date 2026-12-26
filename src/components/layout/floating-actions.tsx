'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaWhatsapp } from 'react-icons/fa6';
import { RiArrowUpLine } from 'react-icons/ri';
import { buildGeneralInquiryMessage, buildWhatsAppLink } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

/** Floating WhatsApp shortcut + back-to-top button that appears after scrolling. */
export function FloatingActions({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('floating');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppLink({
    phone: whatsappNumber,
    message: buildGeneralInquiryMessage(locale),
  });

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="fixed w-full px-4 bottom-5 z-40 flex flex-row justify-between items-center">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp')}
        className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-float transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.6s]"
        />
        <FaWhatsapp className="size-7" aria-hidden />
      </a>
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t('scrollTop')}
        tabIndex={visible ? 0 : -1}
        className={cn(
          'grid size-11 place-items-center rounded-full border border-border bg-card text-navy shadow-soft transition-all duration-300 hover:border-sky hover:text-sky-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        )}
      >
        <RiArrowUpLine className="size-5" aria-hidden />
      </button>
    </div>
  );
}
