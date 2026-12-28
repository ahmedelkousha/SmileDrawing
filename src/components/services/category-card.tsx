import { RiArrowRightLine, RiWhatsappLine } from 'react-icons/ri';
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
  const Heading = headingLevel;

  return (
    <article className="group flex h-full w-full flex-col rounded-2xl border border-border/70 bg-card p-3 sm:p-6 text-start transition-all duration-300 hover:border-sky/35 hover:border">
      {/* <img className="absolute inset-0 opacity-10 bg-cover" src="/images/brand/logo-transparent.png" alt="" />   */}

      <div className="mt-2 flex flex-row items-center justify-between">
        <Heading
          className={cn(
            'relative font-heading text-[1rem] sm:text-[1.3rem] text-secondary',
            headingLead(locale)
          )}
        >
          {card.title}
        </Heading>

        <span className="w-7 h-7 text-center text-white bg-primary rounded-full">
          {card.number}
        </span>
      </div>
      {/* <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-7 text-muted-foreground md:leading-8">
        {card.description}
      </p> */}

      <ul
        aria-label={card.tagsAriaLabel}
        className="mt-3 flex flex-col flex-wrap items-start gap-x-1 gap-y-0.5 text-[0.65rem] sm:text-xs leading-6 text-muted-foreground"
      >
        {card.tags.map((tag, index) => (
          <li
            key={`${tag.slug}-${index}`}
            className="inline-flex items-center gap-x-1"
          >
            ●
            <Link
              href={`/services/${tag.slug}`}
              className="relative underline px-1 py-0.5 rounded-full underline-offset-4 transition-colors hover:text-sky-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {tag.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <a
          href={card.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${card.bookCta} — ${card.title}`}
          className="group/link relative isolate flex min-h-12 w-full items-center gap-2.5 overflow-hidden rounded-md bg-accent hover:bg-primary py-1.5 ps-4 pe-1.5 text-[0.7rem] font-bold hover:text-white text-accent-foreground shadow-soft transition-all duration-300 hover:shadow-float active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm"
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
              className="size-4 transition-transform duration-300 text-accent group-hover:text-primary group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5"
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
