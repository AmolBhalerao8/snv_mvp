import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { PageHeader } from '@/components/PageHeader';

export const metadata = {
  title: 'Member Services'
};

export default function MemberServicesPage() {
  return (
    <>
      <PageHeader
        title="Member Services"
        subtitle="Quick links and resources for members."
      />
      <Container className="py-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Safety resources" description="Training and guidance." />
            <CardContent>
              <ul className="grid gap-2 text-sm">
                <li>
                  <Link className="font-semibold text-brand-700 hover:underline" href="#">
                    REALTOR® Safety Program
                  </Link>
                </li>
                <li>
                  <Link className="font-semibold text-brand-700 hover:underline" href="#">
                    Safety First
                  </Link>
                </li>
              </ul>
              <p className="mt-4 text-xs text-slate-600">
                Links above are placeholders for your official resources.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Member stories" description="Highlights and features." />
            <CardContent>
              <p className="text-sm text-slate-600">
                The legacy site includes featured stories. This redesign provides a clean structure
                for showcasing them without reproducing original text.
              </p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  );
}
