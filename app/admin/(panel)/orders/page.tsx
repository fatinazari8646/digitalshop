import Link from 'next/link';
import { getOrders } from '@/lib/data';
import { formatDate, formatPrice, ORDER_STATUSES, toFaDigits } from '@/lib/format';
import { StatusBadge } from '../status-badge';

export default function AdminOrders() {
  const orders = getOrders();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">سفارش‌ها</h1>
      <div className="card overflow-x-auto">
        {orders.length ? (
          <table className="w-full min-w-[700px] text-sm">
            <thead className="bg-jade-50 text-right text-gray-600">
              <tr>
                <th className="p-4 font-medium">کد</th>
                <th className="p-4 font-medium">مشتری</th>
                <th className="p-4 font-medium">موبایل</th>
                <th className="p-4 font-medium">تاریخ</th>
                <th className="p-4 font-medium">مبلغ (تومان)</th>
                <th className="p-4 font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-jade-50">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-jade-50/40">
                  <td className="p-4"><Link href={`/admin/orders/${o.id}`} className="font-semibold text-jade-700 underline">{toFaDigits(o.code)}</Link></td>
                  <td className="p-4">{o.customer_name}</td>
                  <td className="p-4" dir="ltr">{toFaDigits(o.phone)}</td>
                  <td className="p-4 text-gray-500">{formatDate(o.created_at)}</td>
                  <td className="p-4">{formatPrice(o.total)}</td>
                  <td className="p-4"><StatusBadge status={o.status} label={ORDER_STATUSES[o.status]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-10 text-center text-gray-500">هنوز سفارشی ثبت نشده است.</p>
        )}
      </div>
    </div>
  );
}
