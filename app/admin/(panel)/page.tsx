import Link from 'next/link';
import { getOrders, getStats } from '@/lib/data';
import { formatDate, formatPrice, ORDER_STATUSES, toFaDigits } from '@/lib/format';
import { StatusBadge } from './status-badge';

export default function Dashboard() {
  const s = getStats();
  const orders = getOrders().slice(0, 6);
  const cards = [
    { label: 'محصولات', value: toFaDigits(s.products), href: '/admin/products' },
    { label: 'سفارش‌ها', value: toFaDigits(s.orders), href: '/admin/orders' },
    { label: 'سفارش‌های در انتظار', value: toFaDigits(s.pendingOrders), href: '/admin/orders' },
    { label: 'مجموع فروش (تومان)', value: formatPrice(s.revenue), href: '/admin/orders' },
    { label: 'پیام‌های خوانده‌نشده', value: toFaDigits(s.unreadMessages), href: '/admin/messages' },
    { label: 'محصولات کم‌موجود (۳ یا کمتر)', value: toFaDigits(s.lowStock), href: '/admin/products' },
  ];
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-jade-900">داشبورد</h1>
        <Link href="/admin/products/new" className="btn-primary">+ افزودن محصول</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card p-5 transition hover:border-jade-300">
            <div className="text-sm text-gray-500">{c.label}</div>
            <div className="mt-2 text-2xl font-extrabold text-jade-800">{c.value}</div>
          </Link>
        ))}
      </div>
      <div className="card mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-jade-100 p-5">
          <h2 className="font-bold">آخرین سفارش‌ها</h2>
          <Link href="/admin/orders" className="text-sm text-jade-600">همه سفارش‌ها</Link>
        </div>
        {orders.length ? (
          <table className="w-full text-sm">
            <tbody className="divide-y divide-jade-50">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-jade-50/50">
                  <td className="p-4"><Link href={`/admin/orders/${o.id}`} className="font-semibold text-jade-700">{o.customer_name}</Link></td>
                  <td className="hidden p-4 text-gray-500 md:table-cell">{formatDate(o.created_at)}</td>
                  <td className="p-4">{formatPrice(o.total)} تومان</td>
                  <td className="p-4"><StatusBadge status={o.status} label={ORDER_STATUSES[o.status]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-8 text-center text-gray-500">هنوز سفارشی ثبت نشده است.</p>
        )}
      </div>
    </div>
  );
}
