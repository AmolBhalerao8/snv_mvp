import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/cn';

type BaseProps = {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = BaseProps & {
  href: string;
};

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
};

const variantClass: Record<NonNullable<BaseProps['variant']>, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500',
  secondary:
    'bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-400',
  ghost:
    'bg-transparent text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-300'
};

const sizeClass: Record<NonNullable<BaseProps['size']>, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm'
};

export function Button(props: ButtonAsLink): JSX.Element;
export function Button(props: ButtonAsButton): JSX.Element;
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;

  const common = cn(
    'inline-flex items-center justify-center rounded-xl font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    variantClass[variant],
    sizeClass[size],
    className
  );

  if ('href' in props) {
    const href = (props as ButtonAsLink).href;
    return (
      <Link className={common} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={common} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
}
