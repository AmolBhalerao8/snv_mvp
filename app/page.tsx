import { Button } from '@/components/Button';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { Prose } from '@/components/Prose';
import { ScreenshotHero } from '@/components/ScreenshotHero';
import { TwoColumn } from '@/components/TwoColumn';
import { content } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(29,119,255,0.35),transparent_55%),radial-gradient(circle_at_bottom,rgba(249,115,22,0.25),transparent_45%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-slate-950/65" />
        <Container className="relative py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                {content.home.hero.badge}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {content.home.hero.title}
              </h1>
              <p className="mt-4 text-base text-slate-200">
                {content.home.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={content.home.hero.primaryCta.href} variant="primary">
                  {content.home.hero.primaryCta.label}
                </Button>
                <Button
                  href={content.home.hero.secondaryCta.href}
                  variant="ghost"
                  className="bg-white/10 text-white hover:bg-white/20"
                >
                  {content.home.hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScreenshotHero
                src={content.home.hero.screenshot.src}
                alt={content.home.hero.screenshot.alt}
                priority
                className="aspect-[16/10]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-700">
        <Container className="py-6">
          <p className="text-center text-sm font-semibold text-white sm:text-base">
            {content.home.missionBar}
          </p>
        </Container>
      </section>

      <section>
        <Container className="py-12 sm:py-14">
          <TwoColumn
            main={
              <div className="grid gap-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    {content.home.section.title}
                  </h2>
                  <p className="mt-2 text-slate-600">
                    {content.home.section.subtitle}
                  </p>
                </div>

                <ScreenshotHero
                  src={content.home.section.screenshot.src}
                  alt={content.home.section.screenshot.alt}
                  className="aspect-[16/10]"
                />

                <Prose>
                  <p>
                    {content.home.section.body}
                  </p>
                </Prose>
              </div>
            }
            aside={
              <Card className="sticky top-24">
                <CardHeader title={content.home.aside.title} description={content.home.aside.description} />
                <CardContent>
                  <p className="text-sm text-slate-600">
                    {content.home.aside.body}
                  </p>
                  <div className="mt-4">
                    <Button href={content.home.aside.cta.href}>{content.home.aside.cta.label}</Button>
                  </div>
                </CardContent>
              </Card>
            }
          />
        </Container>
      </section>
    </>
  );
}
