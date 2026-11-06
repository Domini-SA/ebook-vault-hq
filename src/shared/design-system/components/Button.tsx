import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary' | 'inverse';
type Size = 'md' | 'sm';

// Hover/foco: a figurinha levanta 2 px e a sombra cresce; ao clicar, ela "cola" de volta.
const base =
  'inline-flex items-center justify-center gap-2 rounded-pill border-3 border-ink text-center font-sans font-bold whitespace-nowrap lowercase select-none shadow-sticker transition-[transform,box-shadow,background-color] duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:-translate-y-0.5 hover:shadow-sticker-lift active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus disabled:pointer-events-none disabled:shadow-none';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-7 text-button',
  sm: 'min-h-11 px-5 text-body-s',
};

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-lime disabled:bg-disabled-bg disabled:text-disabled-text',
  secondary: 'bg-paper text-ink disabled:text-disabled-text',
  inverse: 'bg-lime text-ink',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string; onClick?: () => void }) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
