import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { PageHeader } from '@/components/PageHeader';
import { Prose } from '@/components/Prose';
import { ScreenshotHero } from '@/components/ScreenshotHero';
import { TwoColumn } from '@/components/TwoColumn';
import { content } from '@/lib/content';

export const metadata = {
  title: 'Consumer Info'
};

export default function ConsumerInfoPage() {
  return (
    <>
      <PageHeader
        title={content.consumer.pageHeader.title}
        subtitle={content.consumer.pageHeader.subtitle}
      />
      <Container className="py-12">
        <TwoColumn
          main={
            <div className="grid gap-8">
              <ScreenshotHero
                src={content.consumer.screenshot.src}
                alt={content.consumer.screenshot.alt}
                className="aspect-[16/10]"
              />

              <Prose>
                <h2>Consumer outreach</h2>
                <p>
                  The real estate landscape changes quickly. We aim to share clear, practical guidance
                  that helps consumers make informed decisions.
                </p>
                <p>
                  This page can host links to trusted educational materials, professional standards,
                  and ways to learn more about housing and ownership.
                </p>

                <h3>Popular resources</h3>
                <ul>
                  <li>
                    <Link href="#">Pre-licensing education (overview)</Link>
                  </li>
                  <li>
                    <Link href="#">Ethics and professional standards</Link>
                  </li>
                  <li>
                    <Link href="#">How to file a concern or request information</Link>
                  </li>
                  <li>
                    <Link href="#">Tips for buying and selling</Link>
                  </li>
                  <li>
                    <Link href="#">Housing market resources</Link>
                  </li>
                </ul>
                <p className="text-sm text-slate-600">
                  Links are placeholders—add your official destinations as needed.
                </p>
              </Prose>
            </div>
          }
          aside={
            <Card>
              <CardHeader title="Who is the NAR?" description="A quick explainer." />
              <CardContent>
                <p className="text-sm text-slate-600">
                  The National Association of REALTORS® is a U.S. trade organization that supports
                  real estate professionals through advocacy, resources, and standards.
                </p>
              </CardContent>
            </Card>
          }
        />
      </Container>
    </>
  );
}
