import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '@/src/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'deep' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-turquoise text-white border border-transparent [@media(hover:hover)]:hover:bg-deep active:bg-turquoise-vivid active:scale-[0.98] shadow-xs',
  secondary:
    'bg-surface text-ink border border-border-strong [@media(hover:hover)]:hover:bg-turquoise-soft/60 [@media(hover:hover)]:hover:border-turquoise/50 active:scale-[0.98]',
  outline:
    'bg-transparent text-ink border border-border-strong [@media(hover:hover)]:hover:bg-surface [@media(hover:hover)]:hover:border-ink/40 active:bg-surface/80 active:scale-[0.98]',
  deep: 'bg-white text-deep border border-transparent [@media(hover:hover)]:hover:bg-turquoise-soft [@media(hover:hover)]:hover:text-ink active:scale-[0.98]',
  ghost:
    'bg-transparent text-ink border border-transparent [@media(hover:hover)]:hover:bg-surface/80 active:scale-[0.98]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-11 px-4 sm:px-5 py-2 text-sm',
  lg: 'min-h-11 sm:min-h-12 px-5 sm:px-6 py-2.5 text-sm sm:text-[15px]',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    'inline-flex max-w-full items-center justify-center gap-2 sm:gap-2.5 rounded-full font-medium text-center',
    'whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer select-none',
    'transition-[background-color,color,border-color,transform] duration-150',
    'focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
    'disabled:cursor-not-allowed disabled:opacity-55',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconRight,
  iconLeft,
  className,
  children,
  type = 'button',
  ref,
  ...rest
}: BaseProps & ComponentPropsWithRef<'button'>) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    >
      {iconLeft && (
        <span aria-hidden="true" className="inline-flex items-center shrink-0">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span aria-hidden="true" className="inline-flex items-center shrink-0">
          {iconRight}
        </span>
      )}
    </button>
  );
}
