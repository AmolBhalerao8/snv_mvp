import Image from 'next/image';
import { cn } from '@/components/cn';

export function ScreenshotHero({
  src,
  alt,
  className,
  priority
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm ring-1 ring-slate-900/5',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        quality={72}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 900px, 1024px"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
    </div>
  );
}
