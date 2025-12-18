'use client';

import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Container } from '@/components/Container';
import { Field, Input, Textarea } from '@/components/FormFields';
import { PageHeader } from '@/components/PageHeader';
import { TwoColumn } from '@/components/TwoColumn';
import { site } from '@/lib/site';

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHeader title="Contact" subtitle="Send a message or reach us using the details below." />
      <Container className="py-12">
        <TwoColumn
          main={
            <Card>
              <CardHeader title="Send us a message" description="This form is UI-only in the redesign." />
              <CardContent>
                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    Message submitted (demo). Wire this to your email or CRM when ready.
                  </div>
                ) : null}

                <form
                  className="mt-4 grid gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <Field label="Name" htmlFor="name">
                    <Input id="name" name="name" autoComplete="name" required />
                  </Field>

                  <Field label="Phone" htmlFor="phone">
                    <Input id="phone" name="phone" autoComplete="tel" />
                  </Field>

                  <Field label="Email" htmlFor="email">
                    <Input id="email" name="email" type="email" autoComplete="email" required />
                  </Field>

                  <Field label="Message" htmlFor="message">
                    <Textarea id="message" name="message" required />
                  </Field>

                  <div className="pt-2">
                    <Button type="submit" variant="secondary">
                      Send
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          }
          aside={
            <div className="grid gap-6">
              <Card>
                <CardHeader title="Map" description="Approximate location." />
                <CardContent>
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <iframe
                      title="Map"
                      className="h-72 w-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${encodeURIComponent(
                        `${site.address.line1} ${site.address.city} ${site.address.state} ${site.address.zip}`
                      )}&output=embed`}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader title="Contact information" description="Primary ways to reach us." />
                <CardContent>
                  <div className="grid gap-2 text-sm text-slate-700">
                    <div>
                      <span className="font-semibold text-slate-900">Phone:</span> {site.phone}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Email:</span> {site.email}
                    </div>
                    <div className="pt-1">
                      <span className="font-semibold text-slate-900">Address:</span>
                      <div className="text-slate-700">
                        {site.address.line1}
                        <br />
                        {site.address.city}, {site.address.state} {site.address.zip}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          }
        />
      </Container>
    </>
  );
}
