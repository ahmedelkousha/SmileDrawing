import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { FaqList } from "@/components/faq/faq-list";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Faq } from "@/types";

/** Home FAQ preview: intro + link on the start side, compact accordion on the end side. */
export async function FaqPreview({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  const t = await getTranslations("home.faq");

  return (
    <section className="section-pad">
      <div className="container-shell grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5 text-center sm:text-start">
          {/* <Eyebrow>{t("eyebrow")}</Eyebrow> */}
          <h2 className="font-heading mt-4 text-3xl text-foreground sm:text-4xl md:text-[2.7rem]">{t("title")}</h2>
          {/* <p className="mt-4 text-base leading-8 text-muted-foreground md:text-lg">{t("subtitle")}</p> */}
          <Link href="/faq" className={cn(buttonVariants({ variant: "outline", size: "md" }), "mt-7")}>
            {t("cta")}
            <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-7">
          <FaqList faqs={faqs.slice(0, 5)} />
        </Reveal>
      </div>
    </section>
  );
}
