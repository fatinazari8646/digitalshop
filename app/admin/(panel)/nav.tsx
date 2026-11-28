'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { toFaDigits } from '@/lib/format';

export function AdminNav({ pendingOrders, unreadMessages }: { pendingOrders: number; unreadMessages: number }) {
  const pathname = usePathname();
  const links = [
    { href: '/admin', label: 'داشبورد' },
    { href: '/admin/products', label: 'محصولات' },
    { href: '/admin/categories', label: 'دسته‌بندی‌ها' },
    { href: '/admin/orders', label: 'سفارش‌ها', badge: pendingOrders },
    { href: '/admin/messages', label: 'پیام‌ها', badge: unreadMessages },
    { href: '/admin/settings', label: 'تنظیمات سایت' },
  ];
  return (
    <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
      {links.map((l) => {
        const active = l.href === '/admin' ? pathname === '/admin' : pathname.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm transition ${active ? 'bg-jade-600 font-semibold text-white' : 'text-jade-100 hover:bg-white/10'}`}>
            {l.label}
            {!!l.badge && <span className="rounded-full bg-gold-400 px-2 text-xs font-bold text-jade-900">{toFaDigits(l.badge)}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
