import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type CtaAction = {
  label: string;
  href: string;
  /** Opens in a new tab (WhatsApp / external links). */
  external?: boolean;
};

type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  text: string;
  primary: CtaAction;
  secondary?: CtaAction;
  /** Decorative glowing tooth artwork on the end side (default true). */
  artwork?: boolean;
};

/** Reusable dark gradient call-to-action band used at the bottom of public pages. */
export function CtaBanner({ eyebrow, title, text, primary, secondary, artwork = true }: CtaBannerProps) {
  const primaryClass = cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto");
  const secondaryClass = cn(buttonVariants({ variant: "outline-light", size: "lg" }), "w-full sm:w-auto");

  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-cta px-6 py-12 text-white shadow-float sm:px-10 md:rounded-[2.75rem] md:px-14 md:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -start-20 size-72 rounded-full bg-sky/25 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:34px_34px] opacity-[0.08]" />
          </div>

          {/* {artwork ? (
            <Image
              src="/images/tooth-crown.png"
              alt=""
              aria-hidden
              width={1024}
              height={1536}
              sizes="(min-width: 1024px) 360px, 360px"
              className="pointer-events-none absolute -end-10 -bottom-24 h-[135%] w-auto object-cover opacity-40 select-none md:block"
            />
          ) : null} */}

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
            <h2 className="font-heading mt-5 text-3xl text-white sm:text-4xl md:text-[2.75rem]">{title}</h2>
            <p className="mt-4 text-sm sm:text-base leading-8 text-white/75 md:text-lg">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center sm:flex-wrap">
              {primary.external ? (
                <a href={primary.href} target="_blank" rel="noopener noreferrer" className={primaryClass}>
                  {primary.label}
                </a>
              ) : (
                <Link href={primary.href} className={primaryClass}>
                  {primary.label}
                </Link>
              )}
              {secondary ? (
                secondary.external ? (
                  <a href={secondary.href} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                    {secondary.label}
                  </a>
                ) : (
                  <Link href={secondary.href} className={secondaryClass}>
                    {secondary.label}
                  </Link>
                )
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
