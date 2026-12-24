"use client";

import { useLocale } from "next-intl";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq, Locale } from "@/types";

/** Localized FAQ accordion (one answer open at a time, first item expanded by default). */
export function FaqList({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  const locale = useLocale() as Locale;
  if (faqs.length === 0) return null;

  return (
    <Accordion multiple={false} defaultValue={openFirst ? [faqs[0].id] : []}>
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id}>
          <AccordionTrigger>{faq.question[locale]}</AccordionTrigger>
          <AccordionPanel>{faq.answer[locale]}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
