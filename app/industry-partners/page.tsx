import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';
import { content } from '@/lib/content';

export const metadata = {
  title: 'Industry Partners'
};

export default function IndustryPartnersPage() {
  const partners = content.industryPartners.partners;

  return (
    <>
      <PageHeader
        title={content.industryPartners.pageHeader.title}
        subtitle={content.industryPartners.pageHeader.subtitle}
      />
      <Container className="py-12">
        <div className="grid gap-6">
          <Card>
            <CardHeader title="Directory" description="Browse partner listings." />
            <CardContent>
              <div className="grid gap-3">
                {partners.length === 0 ? (
                  <EmptyState
                    title="No partner listings loaded"
                    description="Add the Industry Partners screenshot (or paste the list of partner names) and we’ll populate this directory without inventing entries."
                  />
                ) : (
                  <div className="grid gap-2">
                    <div className="hidden grid-cols-12 gap-3 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 md:grid">
                      <div className="col-span-4">Business</div>
                      <div className="col-span-4">Category</div>
                      <div className="col-span-4">Contact</div>
                    </div>
                    {partners.map((p) => (
                      <div
                        key={[p.name, p.contactName, p.address, p.city, p.phone].filter(Boolean).join(' | ')}
                        className="group relative rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:-translate-y-px hover:border-brand-200 hover:shadow-soft"
                      >
                        <div className="absolute inset-y-0 left-0 w-1 rounded-l-xl bg-transparent transition group-hover:bg-brand-600" />
                        <div className="grid gap-2 md:grid-cols-12 md:items-start md:gap-3">
                          <div className="md:col-span-4">
                            <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                            {p.contactName ? (
                              <div className="mt-1 text-xs font-semibold text-slate-700">{p.contactName}</div>
                            ) : null}
                            {p.address || p.city || p.state || p.zip ? (
                              <div className="mt-1 text-xs text-slate-600">
                                {p.address ? <div>{p.address}</div> : null}
                                {p.city || p.state || p.zip ? (
                                  <div>
                                    {[p.city, p.state].filter(Boolean).join(', ')}{p.zip ? ` ${p.zip}` : ''}
                                  </div>
                                ) : null}
                              </div>
                            ) : null}
                            {p.website ? (
                              <a
                                href={p.website}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-1 block text-xs font-semibold text-brand-700 hover:text-brand-800"
                              >
                                {p.website}
                              </a>
                            ) : null}
                          </div>

                          <div className="md:col-span-4">
                            {p.category ? (
                              <div className="text-sm font-semibold text-slate-800">{p.category}</div>
                            ) : (
                              <div className="text-sm text-slate-500">—</div>
                            )}
                          </div>

                          <div className="md:col-span-4">
                            <div className="grid gap-1 text-sm">
                              {p.phone ? (
                                <a
                                  href={`tel:${p.phone.replace(/[^0-9+]/g, '')}`}
                                  className="font-semibold text-slate-800 hover:text-slate-900"
                                >
                                  {p.phone}
                                </a>
                              ) : null}
                              {p.cell ? (
                                <a
                                  href={`tel:${p.cell.replace(/[^0-9+]/g, '')}`}
                                  className="font-semibold text-slate-800 hover:text-slate-900"
                                >
                                  Cell {p.cell}
                                </a>
                              ) : null}
                              {p.fax ? (
                                <div className="text-sm text-slate-700">Fax {p.fax}</div>
                              ) : null}
                              {p.email ? (
                                <a
                                  href={`mailto:${p.email}`}
                                  className="font-semibold text-slate-800 hover:text-slate-900"
                                >
                                  {p.email}
                                </a>
                              ) : null}
                              {!p.phone && !p.cell && !p.fax && !p.email ? (
                                <div className="text-sm text-slate-500">—</div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  );
}
