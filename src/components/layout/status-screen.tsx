import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { HeroBackdrop } from "@/components/ui/hero-backdrop";

/** Standalone gradient screen used by the localized 404 and error pages. */
export function StatusScreen({
  eyebrow,
  title,
  text,
  actions,
}: {
  eyebrow: string;
  title: string;
  text: string;
  actions: ReactNode;
}) {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-hero px-5 py-16 text-white">
      <HeroBackdrop />
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <Link
          href="/"
          aria-label="Smile Drawing"
          className="mb-10 inline-flex rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
        >
          <Image
            src="/images/brand/logo-white.png"
            alt=""
            width={1536}
            height={1024}
            priority
            className="h-auto w-44 md:w-52"
          />
        </Link>

        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <span aria-hidden className="size-1.5 rounded-full bg-accent-strong" />
          {eyebrow}
        </span>
        <h1 className="font-heading mt-5 text-4xl text-white sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-white/75 md:text-lg">{text}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">{actions}</div>
      </div>
    </section>
  );
}
