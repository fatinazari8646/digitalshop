'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useCart } from './cart';
import { CartIcon, LeafIcon, MenuIcon, SearchIcon } from './icons';
import { toFaDigits } from '@/lib/format';

const links = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
];

export function Header({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b border-jade-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4">
        <button
          className="rounded-lg p-2 text-jade-700 hover:bg-jade-50 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="منو"
        >
          <MenuIcon />
        </button>
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-jade-600 text-white">
            <LeafIcon className="size-6" />
          </span>
          <span className="text-xl font-extrabold text-jade-800">{siteName}</span>
        </Link>

        <nav className="ms-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(l.href)
                  ? 'bg-jade-50 text-jade-700'
                  : 'text-gray-600 hover:text-jade-700'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <form action="/products" className="ms-auto hidden w-72 lg:block">
          <label className="relative block">
            <input
              name="q"
              placeholder="جستجوی محصول..."
              className="input bg-jade-50/60 pe-10"
            />
            <SearchIcon className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-jade-500" />
          </label>
        </form>

        <Link
          href="/cart"
          className="relative ms-auto rounded-xl border border-jade-100 p-2.5 text-jade-700 transition hover:bg-jade-50 lg:ms-0"
          aria-label="سبد خرید"
        >
          <CartIcon />
          {count > 0 && (
            <span className="absolute -top-2 -left-2 grid min-w-6 place-items-center rounded-full bg-gold-400 px-1.5 text-xs font-bold text-jade-900">
              {toFaDigits(count)}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <nav className="border-t border-jade-100 px-4 py-3 lg:hidden">
          <form action="/products" className="mb-3">
            <input name="q" placeholder="جستجوی محصول..." className="input" />
          </form>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive(l.href) ? 'bg-jade-50 text-jade-700' : 'text-gray-700'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
