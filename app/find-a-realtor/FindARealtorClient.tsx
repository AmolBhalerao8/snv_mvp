'use client';

import { useMemo, useState } from 'react';
import { Container } from '@/components/Container';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Input } from '@/components/FormFields';

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function FindARealtorClient() {
  const [query, setQuery] = useState('');
  const [startsWith, setStartsWith] = useState<string | null>(null);

  const results = useMemo(() => {
    // Per requirement: do not invent/mock entries.
    return [] as Array<{ name: string; office?: string }>;
  }, []);

  return (
    <>
      <PageHeader
        title="Find a REALTOR®"
        subtitle="Search by name or office. This page is ready to connect to your real directory data."
      />
      <Container className="py-12">
        <div className="grid gap-6">
          <Card>
            <CardHeader title="Search" description="Type a name, or filter by initial." />
            <CardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter a name"
                    aria-label="Search by name"
                  />
                  <div className="flex flex-wrap gap-1">
                    <button
                      type="button"
                      onClick={() => setStartsWith(null)}
                      className={`rounded-lg px-2 py-1 text-xs font-semibold ${
                        startsWith === null
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      All
                    </button>
                    {letters.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setStartsWith(l)}
                        className={`rounded-lg px-2 py-1 text-xs font-semibold ${
                          startsWith === l
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {results.length === 0 ? (
            <EmptyState
              title="No results to show"
              description="This redesign does not fabricate directory entries. Connect this page to your official REALTOR® roster to display results."
            />
          ) : null}
        </div>
      </Container>
    </>
  );
}
