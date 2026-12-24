import { getLocale, getTranslations } from "next-intl/server";
import { RiHome5Line, RiToothLine } from "react-icons/ri";
import { StatusScreen } from "@/components/layout/status-screen";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

export default async function NotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <StatusScreen
      eyebrow={t("eyebrow")}
      title={t("title")}
      text={t("text")}
      actions={
        <>
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            <RiHome5Line className="size-5" aria-hidden />
            {t("home")}
          </Link>
          <Link href="/services" className={cn(buttonVariants({ variant: "outline-light", size: "lg" }))}>
            <RiToothLine className="size-5" aria-hidden />
            {t("services")}
          </Link>
        </>
      }
    />
  );
}
