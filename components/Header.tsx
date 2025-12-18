'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { cn } from '@/components/cn';
import { navItems } from '@/lib/routes';
import { site } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const primary = useMemo(() => navItems, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/screnshots/snv_logo.png" alt="Site logo" width={170} height={46} priority />
            <span className="sr-only">{site.name}</span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <a
              className="text-sm font-semibold text-slate-700 hover:text-slate-900"
              href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}
            >
              {site.phone}
            </a>
            <Button href="/member-services" variant="primary" size="sm">
              Pay Dues
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg">{open ? '×' : '☰'}</span>
          </button>
        </div>

        <nav className="hidden md:block">
          <ul className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {primary.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch
                    className={cn(
                      'inline-flex h-9 items-center whitespace-nowrap rounded-xl border border-slate-200/80 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                      active ? 'border-brand-600 bg-brand-600 text-white hover:border-brand-600 hover:bg-brand-600 hover:text-white' : ''
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="py-4">
            <div className="flex items-center justify-between">
              <a
                className="text-sm font-semibold text-slate-700"
                href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}
              >
                {site.phone}
              </a>
              <Button href="/member-services" size="sm">
                Pay Dues
              </Button>
            </div>

            <ul className="mt-4 grid gap-2">
              {primary.map((item) => {
                const active = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'block rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800',
                        active ? 'border-brand-200 bg-brand-50 text-brand-900' : 'bg-white'
                      )}
                    >
                      <div>{item.label}</div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
