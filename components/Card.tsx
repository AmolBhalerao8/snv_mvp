import type { ReactNode } from 'react';
import { cn } from '@/components/cn';

export function Card({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200/80 bg-white shadow-sm ring-1 ring-slate-900/5',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-slate-200/80 p-5">
      <h3 className="text-base font-semibold tracking-tight text-slate-900">{title}</h3>
      {description ? <p className="mt-1 text-sm text-slate-600">{description}</p> : null}
    </div>
  );
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="p-5">{children}</div>;
}
