import { getTranslations } from "next-intl/server";
import { CtaBanner } from "@/components/sections/cta-banner";

/** Final home call-to-action: book via WhatsApp or explore services. */
export async function HomeCta({ whatsappUrl }: { whatsappUrl: string }) {
  const t = await getTranslations("home.cta");

  return (
    <CtaBanner
      // eyebrow={t("eyebrow")}
      title={t("title")}
      text={t("text")}
      primary={{ label: t("primary"), href: whatsappUrl, external: true }}
      secondary={{ label: t("secondary"), href: "/services" }}
    />
  );
}
