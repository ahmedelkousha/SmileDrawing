import { getLocale, getTranslations } from "next-intl/server";
import type { LegalDocument } from "@/content/legal";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/types";

/** Renders one legal document (privacy policy / terms) with a last-updated line. */
export async function LegalPage({ doc, namespace }: { doc: LegalDocument; namespace: "privacy" | "terms" }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace });
  const updated = formatDate(doc.lastUpdated, locale, "d MMMM yyyy");

  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground shadow-soft">
            <span aria-hidden className="size-1.5 rounded-full bg-sky" />
            {t("updated", { date: updated })}
          </p>

          <div className="card-surface mt-7 space-y-10 p-7 sm:p-10 md:p-12">
            {doc.sections.map((section, index) => (
              <section key={section.heading.en} aria-labelledby={`legal-section-${index}`}>
                <h2
                  id={`legal-section-${index}`}
                  className="font-heading flex items-baseline gap-3 text-xl leading-snug text-navy sm:text-2xl"
                >
                  <span aria-hidden className="font-sans text-sm font-bold text-sky">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.heading[locale]}</span>
                </h2>

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="mt-4 text-[0.95rem] leading-8 text-foreground/80">
                    {paragraph[locale]}
                  </p>
                ))}

                {section.bullets ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets[locale].map((item, itemIndex) => (
                      <li key={itemIndex} className="flex gap-3 text-[0.95rem] leading-8 text-foreground/80">
                        <span aria-hidden className="mt-3.5 size-2 shrink-0 rounded-full bg-sky" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
