import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const toneClasses = {
  /** For light backgrounds. */
  light: 'border-sky/25 bg-sky-pale text-sky-strong',
  /** For dark navy gradients. */
  dark: 'border-white/20 bg-white/10 text-white backdrop-blur',
} as const;

/** Small "• label" pill used above headings. */
export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof toneClasses;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-sm border px-3.5 py-1.5 text-xs font-semibold md:text-[0.8rem]',
        toneClasses[tone],
        className
      )}
    >
      {/* <span
        aria-hidden
        className={cn(
          'size-1.5 rounded-full',
          tone === 'dark' ? 'bg-accent-strong' : 'bg-sky'
        )}
      /> */}
      {children}
    </span>
  );
}

/** Small category/label chip. */
export function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-sky-pale px-3 py-1 text-xs font-semibold text-sky-strong',
        className
      )}
    >
      {children}
    </span>
  );
}
