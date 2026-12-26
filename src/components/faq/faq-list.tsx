"use client";

import { Accordion } from "@base-ui/react/accordion";
import { useLocale } from "next-intl";
import { RiAddLine } from "react-icons/ri";
import { Stagger } from "@/components/motion/reveal";
import type { Faq, Locale } from "@/types";

/** Localized FAQ accordion (one answer open at a time, first item expanded by default). */
export function FaqList({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  const locale = useLocale() as Locale;
  if (faqs.length === 0) return null;

  return (
    <Accordion.Root multiple={false} defaultValue={openFirst ? [faqs[0].id] : []}>
      <Stagger className="flex flex-col gap-3">
        {faqs.map((faq, index) => (
          <Accordion.Item
            key={faq.id}
            value={faq.id}
            className="group/item relative overflow-hidden rounded-md border border-border/60 bg-card shadow-soft transition-all duration-300 hover:border-accent/30 hover:shadow-card data-[open]:border-white/15 data-[open]:bg-navy-deep data-[open]:shadow-float"
          >
            {/* Champagne hairline on the open card */}
            <span
              aria-hidden
              className="absolute inset-x-8 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent-strong to-transparent transition-transform duration-700 group-data-[open]/item:scale-x-100"
            />

            <Accordion.Header>
              <Accordion.Trigger className="group/trigger flex w-full items-center gap-4 p-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-4">
                <span
                  aria-hidden
                  className="font-heading text-2xl leading-none text-accent/60 tabular-nums transition-colors duration-500 group-data-[open]/item:text-accent-strong"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="flex-1 text-xs text-center font-bold leading-7 text-foreground transition-colors duration-500 group-data-[open]/item:text-white sm:text-sm">
                  {faq.question[locale]}
                </span>

                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/40 text-accent-strong transition-all duration-500 group-data-[open]/item:rotate-[135deg] group-data-[open]/item:border-accent group-data-[open]/item:bg-accent group-data-[open]/item:text-accent-foreground">
                  <RiAddLine aria-hidden className="size-5" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>

            <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height,opacity] duration-500 ease-out data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0 motion-reduce:transition-none">
              <p className="mx-5 border-t text-center border-white/10 pt-4 pb-6 text-sm leading-8 text-white/80 sm:mx-7">
                {faq.answer[locale]}
              </p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Stagger>
    </Accordion.Root>
  );
}