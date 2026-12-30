"use client";

import { useEffect, useId, useState } from 'react';
import { RiArrowDownSLine, RiArrowRightLine } from 'react-icons/ri';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import type {
  ServiceCategoryCardData,
  ServiceCategoryCtaData,
} from '@/lib/categories';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

const headingLead = (locale: Locale) =>
  locale === 'ar' ? 'leading-[1.45]' : 'leading-[1.18]';

type HeadingLevel = 'h2' | 'h3';

/**
 * Numbered services category card (01 → 07). Used in the services page grid
 * (h2 headings) and in the home services carousel (h3, nested under the home
 * section heading) so both share the same card language.
 */
export function CategoryCard({
  card,
  locale,
  headingLevel = 'h2',
}: {
  card: ServiceCategoryCardData;
  locale: Locale;
  headingLevel?: HeadingLevel;
}) {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const panelId = useId();
  const Heading = headingLevel;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const expanded = isDesktop || open;

  return (
    <article
      className={cn(
        'flex h-full w-full flex-col rounded-2xl border p-3 sm:p-6 text-start transition-transform duration-300',
        open && !isDesktop
          ? 'border-sky/45 bg-cta shadow-soft'
          : 'border-border/70 bg-card hover:border-sky/35',
      )}
    >
      <button
        type="button"
        onClick={() => {
          if (!isDesktop) setOpen((prev) => !prev);
        }}
        aria-expanded={isDesktop ? undefined : open}
        aria-controls={panelId}
        disabled={isDesktop}
        className="group/trigger flex w-full items-center justify-between gap-3 rounded-lg text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:cursor-default"
      >
        <Heading
          className={cn(
            'relative font-heading text-[0.95rem] sm:text-[1.2rem]',
            headingLead(locale), expanded && !isDesktop ? "text-white" : "text-accent-foreground"
          )}
        >
          {card.title}
        </Heading>

        <span className="flex shrink-0 items-center gap-1.5">
          <RiArrowDownSLine
            aria-hidden
            className={cn(
              'size-5 text-secondary/70 transition-transform duration-300 group-hover/trigger:text-primary sm:hidden',
              open && 'rotate-180 text-accent',
            )}
          />
          <span className="min-w-7 min-h-7 text-sm flex items-center justify-center sm:text-[1rem] text-center text-white bg-primary rounded-full">
            {card.number}
          </span>
          
        </span>
      </button>

      <div
        id={panelId}
        aria-hidden={!expanded}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out sm:grid-rows-[1fr] sm:opacity-100 sm:visible',
          expanded ? 'grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <ul
            aria-label={card.tagsAriaLabel}
            className="mt-3 flex flex-col flex-wrap items-start gap-x-1 gap-y-0.5 text-[0.65rem] sm:text-xs leading-6 text-muted-foreground"
          >
            {card.tags.map((tag, index) => (
              <li
                key={`${tag.slug}-${index}`}
                className="group inline-flex items-center gap-x-1"
              >
                <span className={`text-sm ${expanded && !isDesktop ? 'text-white' : 'text-accent-foreground' }`}>●</span>
                <Link
                  href={`/services/${tag.slug}`}
                  tabIndex={expanded ? undefined : -1}
                  className={`relative px-1 py-0.5 rounded-full underline-offset-4 hover:underline transition-colors ${expanded && !isDesktop ? 'text-white' : 'text-muted-foreground/90' } hover:text-sky-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}
                >
                  {tag.label}
                </Link>
                <RiArrowRightLine
                  aria-hidden
                  className={cn("size-4 transition-transform duration-700 group-hover:text-primary group-hover:rtl:rotate-225 sm:hidden group-hover:ltr:-rotate-45 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5", expanded&& !isDesktop? "text-white" : "text-accent")}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <a
          href={card.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${card.bookCta} — ${card.title}`}
          className="group/link relative isolate flex min-h-12 w-full items-center gap-2.5 overflow-hidden rounded-md bg-accent-foreground py-1.5 ps-4 pe-1.5 text-[0.7rem] font-bold text-accent hover:text-accent-foreground hover:bg-accent shadow-soft transition-all duration-300 hover:shadow-float active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm"
        >
          {/* Light sweep on hover */}
          {/* <span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 -z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-[left] duration-700 ease-out group-hover/link:left-[120%] motion-reduce:hidden"
          /> */}
          {/* <RiWhatsappLine
      aria-hidden
      className="size-5 shrink-0 transition-transform duration-300 group-hover/link:-rotate-12 group-hover/link:scale-110"
    /> */}
          <span className="flex-1 text-start">{card.bookCta}</span>
          <span className="size-7 grid shrink-0 place-items-center rounded-full bg-white text-secondary">
            <RiArrowRightLine
              aria-hidden
              className="size-4 transition-transform duration-300 text-accent-foreground group-hover:text-primary group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5"
            />
          </span>
        </a>
      </div>
    </article>
  );
}

/** Dark teal WhatsApp call-to-action tile that closes the category card set. */
export function CategoryCtaCard({
  locale,
  cta,
  whatsappUrl,
  headingLevel = 'h2',
}: {
  locale: Locale;
  cta: ServiceCategoryCtaData;
  whatsappUrl: string;
  headingLevel?: HeadingLevel;
}) {
  const Heading = headingLevel;

  return (
    <article className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-cta p-3 sm:p-6 text-start text-white shadow-card">
      {/* <div
        aria-hidden
        className="pointer-events-none absolute -top-14 -end-12 size-44 rounded-full bg-sky/25 blur-2xl"
      /> */}
      <div className="relative flex flex-1 flex-col">
        <Heading
          className={cn(
            'font-heading text-[1.3rem] text-white',
            headingLead(locale)
          )}
        >
          {cta.title}
        </Heading>
        <p className="mt-2.5 max-w-[16rem] text-xs sm:text-[0.95rem] leading-7 text-white/85">
          {cta.text}
        </p>
        <div className="mt-auto pt-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: 'white', size: 'sm' }),
              'h-12 w-full'
            )}
          >
            {cta.button}
          </a>
        </div>
      </div>
    </article>
  );
}
