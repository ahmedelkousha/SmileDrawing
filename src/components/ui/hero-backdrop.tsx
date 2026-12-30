import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

/** Decorative gradient orbs + dotted texture for dark hero bands. */
export function HeroBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-28 -end-24 size-[26rem] rounded-full bg-sky/25 blur-3xl" />
      <div className="absolute -bottom-36 -start-24 size-[22rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:38px_38px] opacity-[0.07]" />
    </div>
  );
}

/** Inner-page hero band shown under the fixed transparent header. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = "start",
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "start" | "center";
}) {
  return (
    <section className="relative overflow-hidden bg-hero pb-7 pt-36 sm:pb-16 text-white md:pt-44 md:pb-24">
      <HeroBackdrop />
      <div className="container-shell text-center sm:text-start relative z-10">
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="font-heading mt-5 text-[2.1rem] text-white sm:text-5xl md:text-[3.5rem]">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-2xl hidden sm:block text-base leading-8 text-white/80 md:text-lg">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
