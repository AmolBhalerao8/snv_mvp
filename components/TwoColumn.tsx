import { cn } from '@/components/cn';

export function TwoColumn({
  main,
  aside,
  reverseOnDesktop,
  className
}: {
  main: React.ReactNode;
  aside?: React.ReactNode;
  reverseOnDesktop?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'grid items-start gap-8 lg:grid-cols-12',
        reverseOnDesktop ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : '',
        className
      )}
    >
      <div className="lg:col-span-8">{main}</div>
      {aside ? <aside className="lg:col-span-4">{aside}</aside> : null}
    </div>
  );
}
