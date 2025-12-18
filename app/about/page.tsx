import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { PageHeader } from '@/components/PageHeader';
import { Prose } from '@/components/Prose';
import { ScreenshotHero } from '@/components/ScreenshotHero';
import { TwoColumn } from '@/components/TwoColumn';
import { content } from '@/lib/content';

export const metadata = {
  title: 'About'
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={content.about.pageHeader.title}
        subtitle={content.about.pageHeader.subtitle}
      />

      <Container className="py-12">
        <TwoColumn
          main={
            <div className="grid gap-8">
              <ScreenshotHero
                src={content.about.screenshot.src}
                alt={content.about.screenshot.alt}
                className="aspect-[16/10]"
              />

              <Prose>
                <h2>What we do</h2>
                <p>
                  We support members through education, advocacy awareness, and practical tools that
                  help professionals operate with confidence and integrity.
                </p>

                <h3>Mission statement</h3>
                <p>
                  Provide consistent support to members while promoting ethical practice and strong
                  service to the communities we represent.
                </p>

                <h3>Core values</h3>
                <ul>
                  <li>Communication: share timely, reliable information</li>
                  <li>Collaboration: work together across offices and specialties</li>
                  <li>Education: invest in growth and professional development</li>
                  <li>Professionalism: uphold high standards in daily practice</li>
                </ul>
              </Prose>
            </div>
          }
          aside={
            <Card>
              <CardHeader title="Leadership" description="A snapshot of the current structure." />
              <CardContent>
                <div className="grid gap-5 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900">Executive committee</p>
                    <p className="mt-2 text-slate-600">
                      Names are shown in the original site; this redesign keeps the structure without reproducing a full roster.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Board of directors</p>
                    <p className="mt-2 text-slate-600">Board list displayed on the legacy site.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Committees</p>
                    <p className="mt-2 text-slate-600">
                      Finance, bylaws, outreach, education, government relations, MLS, professional standards, and more.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          }
        />
      </Container>
    </>
  );
}
