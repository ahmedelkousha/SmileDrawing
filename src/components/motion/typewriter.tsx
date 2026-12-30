"use client";

import { useEffect, useRef, useState } from "react";

/** Types `text` out when `start` becomes true, then calls `onDone`. */
export function Typewriter({
  text,
  start,
  onDone,
  delay = 0,
  speed = 45,
}: {
  text: string;
  start: boolean;
  onDone?: () => void;
  delay?: number; // ms before typing starts
  speed?: number; // ms per character
}) {
  const [count, setCount] = useState(0);
  const chars = Array.from(text);
  const total = chars.length;
  const done = useRef(onDone);

  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    if (!start) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let interval: number | undefined;

    const timeout = window.setTimeout(
      () => {
        let i = 0;
        interval = window.setInterval(() => {
          i = instant ? total : i + 1;
          setCount(i);
          if (i >= total) {
            window.clearInterval(interval);
            done.current?.();
          }
        }, instant ? 0 : speed);
      },
      instant ? 0 : delay,
    );

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [start, total, delay, speed]);

  return (
    <span className="relative block">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible block">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {chars.slice(0, count).join("")}
        {count > 0 && count < total ? <span className="animate-pulse text-accent">|</span> : null}
      </span>
    </span>
  );
}