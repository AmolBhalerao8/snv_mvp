import { Container } from '@/components/Container';

export function PageHeader({
  title,
  subtitle
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="border-b border-slate-200/80 bg-white">
      <div className="bg-gradient-to-b from-brand-50/70 to-white">
        <Container className="py-10">
          <div className="inline-flex items-center gap-2">
            <div className="h-7 w-1 rounded-full bg-brand-600" aria-hidden="true" />
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
          </div>
          {subtitle ? <p className="mt-3 max-w-2xl text-slate-600">{subtitle}</p> : null}
        </Container>
      </div>
    </div>
  );
}
