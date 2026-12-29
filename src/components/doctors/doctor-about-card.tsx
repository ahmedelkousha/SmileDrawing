"use client";

import { useEffect, useRef, useState } from "react";
import { RiBookOpenLine, RiCheckLine } from "react-icons/ri";
import { Typewriter } from "@/components/motion/typewriter";

/** Doctor bio and cases cards with sequenced Typewriter animation. */
export function DoctorAboutCard({
  aboutTitle,
  bio,
  casesTitle,
  cases,
}: {
  aboutTitle: string;
  bio: string;
  casesTitle?: string;
  cases?: string[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [aboutTitleDone, setAboutTitleDone] = useState(false);
  const [bioDone, setBioDone] = useState(false);
  const [casesTitleDone, setCasesTitleDone] = useState(false);
  const [casesDoneCount, setCasesDoneCount] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="space-y-6">
      <article className="card-surface p-7 sm:p-9">
        <span className="grid size-12 place-items-center rounded-2xl bg-pastel-sky text-navy">
          <RiBookOpenLine className="size-6" aria-hidden />
        </span>
        <h2 className="font-heading mt-5 text-2xl text-foreground sm:text-[2rem]">
          <Typewriter
            text={aboutTitle}
            start={inView}
            speed={30}
            onDone={() => setAboutTitleDone(true)}
          />
        </h2>
        <p className="mt-4 text-base leading-9 text-foreground/80">
          <Typewriter
            text={bio}
            start={aboutTitleDone}
            speed={25}
            onDone={() => setBioDone(true)}
          />
        </p>
      </article>

      {cases?.length && casesTitle ? (
        <article className="card-surface p-7 sm:p-9">
          <h2 className="font-heading text-2xl text-foreground sm:text-[1.75rem]">
            <Typewriter
              text={casesTitle}
              start={bioDone}
              speed={30}
              onDone={() => setCasesTitleDone(true)}
            />
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {cases.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-7 text-foreground/85"
              >
                <RiCheckLine
                  className="mt-1 size-4 shrink-0 text-accent-strong"
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <Typewriter
                    text={item}
                    start={casesTitleDone && casesDoneCount >= index}
                    speed={25}
                    onDone={() =>
                      setCasesDoneCount((prev) => Math.max(prev, index + 1))
                    }
                  />
                </span>
              </li>
            ))}
          </ul>
        </article>
      ) : null}
    </div>
  );
}
