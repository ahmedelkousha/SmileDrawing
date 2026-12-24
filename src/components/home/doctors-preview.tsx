import { getTranslations } from "next-intl/server";
import { RiArrowRightLine } from "react-icons/ri";
import { DoctorCard } from "@/components/cards/doctor-card";
import { Carousel } from "@/components/carousels/carousel";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Doctor } from "@/types";

/** Home doctors carousel. */
export async function DoctorsPreview({
  doctors,
  whatsappNumber,
}: {
  doctors: Doctor[];
  whatsappNumber: string;
}) {
  if (doctors.length === 0) return null;
  const t = await getTranslations("home.doctors");
  const td = await getTranslations("doctors");

  return (
    <section className="section-pad">
      <div className="container-shell">

        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("subtitle")}
            action={
              <Link href="/doctors" className={cn(buttonVariants({ variant: "outline", size: "md" }))}>
                {t("cta")}
                <RiArrowRightLine className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            }
          />
        </Reveal>
        <Reveal className="mt-8">
          <Carousel
            ariaLabel={td("hero.title")}
            perView={{ base: 1, sm: 2, lg: 3 }}
            items={doctors.map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} whatsappNumber={whatsappNumber} />
            ))}
          />
        </Reveal>
      </div>
    </section>
  );
}
