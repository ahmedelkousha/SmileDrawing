"use client";

import type { ComponentProps } from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { RiAddLine } from "react-icons/ri";
import { cn } from "@/lib/utils";

type RootProps = ComponentProps<typeof AccordionPrimitive.Root>;
type ItemProps = ComponentProps<typeof AccordionPrimitive.Item>;
type TriggerProps = ComponentProps<typeof AccordionPrimitive.Trigger>;
type PanelProps = ComponentProps<typeof AccordionPrimitive.Panel>;

/** shadcn-style accordion built on Base UI (accessible keyboard + ARIA out of the box). */
export function Accordion({ className, ...props }: RootProps) {
  return <AccordionPrimitive.Root className={cn("flex w-full flex-col gap-3", className)} {...props} />;
}

export function AccordionItem({ className, ...props }: ItemProps) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "group rounded-2xl border border-border/70 bg-card px-5 transition-colors duration-300 data-[open]:border-sky/40 data-[open]:shadow-soft",
        className,
      )}
      {...props}
    />
  );
}

export function AccordionTrigger({ className, children, ...props }: TriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "flex w-full flex-1 cursor-pointer items-center justify-between gap-4 py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
        )}
        {...props}
      >
        <span className="font-heading text-base leading-snug text-foreground md:text-lg">{children}</span>
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-pale text-sky-strong transition-all duration-300 group-data-[open]:rotate-45 group-data-[open]:bg-accent group-data-[open]:text-accent-foreground"
        >
          <RiAddLine className="size-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionPanel({ className, children, ...props }: PanelProps) {
  return (
    <AccordionPrimitive.Panel
      className={cn(
        "h-[var(--accordion-panel-height)] overflow-hidden text-sm leading-8 text-muted-foreground transition-[height] duration-300 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0",
        className,
      )}
      {...props}
    >
      <div className="pb-5 pe-10">{children}</div>
    </AccordionPrimitive.Panel>
  );
}
