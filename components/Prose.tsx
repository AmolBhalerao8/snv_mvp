import { cn } from '@/components/cn';

export function Prose({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'prose prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:tracking-tight prose-a:text-brand-700 prose-a:no-underline hover:prose-a:underline',
        className
      )}
    >
      {children}
    </div>
  );
}
