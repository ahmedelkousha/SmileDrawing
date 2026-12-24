import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Friendly empty state for lists with no matching items. */
export function EmptyState({
  icon,
  title,
  text,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/70 px-6 py-14 text-center",
        className,
      )}
    >
      {icon ? (
        <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-sky-pale text-sky-strong [&_svg]:size-6">
          {icon}
        </span>
      ) : null}
      <h3 className="font-heading text-2xl text-foreground">{title}</h3>
      {text ? <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">{text}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

/** Skeleton shown while a data-driven page streams in. */
export function PageLoader() {
  return (
    <div className="relative overflow-hidden bg-hero pt-36 pb-20" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="container-shell animate-pulse space-y-6">
        <div className="h-7 w-36 rounded-full bg-white/15" />
        <div className="h-12 w-3/4 max-w-2xl rounded-2xl bg-white/15 md:h-16" />
        <div className="h-5 w-full max-w-xl rounded-full bg-white/10" />
        <div className="h-5 w-2/3 max-w-md rounded-full bg-white/10" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-72 rounded-3xl bg-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}
