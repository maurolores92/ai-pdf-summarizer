import type { ComponentProps } from 'react';

const VARIANTS = {
  primary: 'bg-pen text-on-pen hover:opacity-90',
  secondary: 'border border-rule bg-sheet text-ink hover:border-pen hover:text-pen',
  ghost: 'text-muted hover:text-ink',
} as const;

type ButtonProps = ComponentProps<'button'> & { variant?: keyof typeof VARIANTS };

export function Button({ variant = 'secondary', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-medium whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
