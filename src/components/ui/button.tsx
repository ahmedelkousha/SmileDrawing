import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-center font-semibold transition-all duration-300 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        accent: "bg-accent text-accent-foreground shadow-soft hover:-translate-y-0.5 hover:bg-hover hover:text-white",
        navy: "bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-soft",
        whatsapp: "bg-whatsapp text-white shadow-soft hover:-translate-y-0.5 hover:brightness-95",
        outline: "border border-border bg-card text-foreground hover:border-sky hover:text-sky-strong",
        "outline-light": "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20",
        white: "bg-white text-navy shadow-soft hover:-translate-y-0.5 hover:bg-sky-pale",
        ghost: "text-foreground hover:bg-surface",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11  px-5  text-sm ",
        lg: "sm:h-13 sm:px-7 sm:text-[0.95rem] h-11 px-5 text-sm",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "accent",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export type { ButtonProps };
