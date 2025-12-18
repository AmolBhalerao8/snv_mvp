import { Container } from '@/components/Container';
import { site } from '@/lib/site';

export function Footer() {
  const address = `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <Container className="py-10">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">{site.name}</p>
            <p className="mt-1 text-sm text-slate-600">{address}</p>
            <p className="mt-1 text-sm text-slate-600">{site.phone}</p>
          </div>
          <div className="md:text-right">
            <p className="text-sm text-slate-600">
              Built as an original redesign for accessibility, clarity, and mobile usability.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
