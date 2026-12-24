"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { RiHome5Line, RiRefreshLine } from "react-icons/ri";
import { StatusScreen } from "@/components/layout/status-screen";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      eyebrow={t("eyebrow")}
      title={t("title")}
      text={t("text")}
      actions={
        <>
          <button type="button" onClick={reset} className={buttonVariants({ size: "lg" })}>
            <RiRefreshLine className="size-5" aria-hidden />
            {t("retry")}
          </button>
          <Link href="/" className={cn(buttonVariants({ variant: "outline-light", size: "lg" }))}>
            <RiHome5Line className="size-5" aria-hidden />
            {t("home")}
          </Link>
        </>
      }
    />
  );
}
