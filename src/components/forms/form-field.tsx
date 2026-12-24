import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared visual style for text inputs, selects and textareas. */
export function fieldClass(invalid?: boolean, extra?: string) {
  return cn(
    "w-full rounded-2xl border bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-sky focus-visible:ring-2 focus-visible:ring-ring/30",
    invalid ? "border-destructive focus:border-destructive" : "border-border",
    extra,
  );
}

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label + control + error message with matching ids for aria-describedby. */
export function FormField({ id, label, error, required, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-center gap-1 text-sm font-semibold text-foreground">
        {label}
        {required ? (
          <span aria-hidden className="text-destructive">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs leading-5 font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** aria props shared by controls that may be invalid. */
export function errorProps(id: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  } as const;
}
