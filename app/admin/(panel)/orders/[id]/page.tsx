import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrder } from '@/lib/data';
import { formatDate, formatPrice, ORDER_STATUSES, toFaDigits } from '@/lib/format';
import { updateOrderStatus } from '../../../actions';
import { StatusBadge } from '../../status-badge';

export default async function AdminOrder(props: PageProps<'/admin/orders/[id]'>) {
  const { id } = await props.params;
  const data = getOrder(Number(id));
  if (!data) notFound();
  const { order: o, items } = data;
  return (
    <div className="max-w-4xl">
      <Link href="/admin/orders" className="text-sm text-jade-600">→ بازگشت به سفارش‌ها</Link>
      <div className="mt-3 mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold text-jade-900">سفارش {toFaDigits(o.code)}</h1>
        <StatusBadge status={o.status} label={ORDER_STATUSES[o.status]} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card space-y-3 p-5 text-sm">
          <h2 className="font-bold">اطلاعات مشتری</h2>
          <p><span className="text-gray-500">نام: </span>{o.customer_name}</p>
          <p><span className="text-gray-500">موبایل: </span><span dir="ltr">{toFaDigits(o.phone)}</span></p>
          <p><span className="text-gray-500">آدرس: </span>{o.address}</p>
          {o.postal_code && <p><span className="text-gray-500">کد پستی: </span>{toFaDigits(o.postal_code)}</p>}
          {o.note && <p><span className="text-gray-500">توضیحات: </span>{o.note}</p>}
          <p><span className="text-gray-500">تاریخ ثبت: </span>{formatDate(o.created_at)}</p>
        </div>
        <form action={updateOrderStatus} className="card space-y-3 p-5">
          <h2 className="font-bold">تغییر وضعیت سفارش</h2>
          <input type="hidden" name="id" value={o.id} />
          <select name="status" defaultValue={o.status} className="input">
            {Object.entries(ORDER_STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn-primary w-full">ذخیره وضعیت</button>
        </form>
      </div>
      <div className="card mt-6 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-jade-50 text-right text-gray-600">
            <tr><th className="p-4 font-medium">محصول</th><th className="p-4 font-medium">تعداد</th><th className="p-4 font-medium">قیمت واحد</th><th className="p-4 font-medium">جمع</th></tr>
          </thead>
          <tbody className="divide-y divide-jade-50">
            {items.map((i) => (
              <tr key={i.id}>
                <td className="p-4">{i.name}</td>
                <td className="p-4">{toFaDigits(i.quantity)}</td>
                <td className="p-4">{formatPrice(i.price)}</td>
                <td className="p-4">{formatPrice(i.price * i.quantity)}</td>
              </tr>
            ))}
            <tr className="font-bold text-jade-800"><td className="p-4" colSpan={3}>مبلغ کل (با هزینه ارسال)</td><td className="p-4">{formatPrice(o.total)} تومان</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
