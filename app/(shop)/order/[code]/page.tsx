import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getOrderByCode } from '@/lib/data';
import { formatPrice, ORDER_STATUSES, toFaDigits } from '@/lib/format';

export const metadata: Metadata = { title: 'سفارش ثبت شد' };

export default async function OrderPage(props: PageProps<'/order/[code]'>) {
  const { code } = await props.params;
  const data = getOrderByCode(code);
  if (!data) notFound();
  const { order, items } = data;
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <div className="card p-8 text-center">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-jade-100 text-4xl text-jade-600">✓</div>
        <h1 className="mt-5 text-2xl font-extrabold text-jade-900">سفارش شما با موفقیت ثبت شد</h1>
        <p className="mt-2 text-gray-600">کد پیگیری سفارش: <strong className="text-jade-700" dir="ltr">{toFaDigits(order.code)}</strong></p>
        <p className="mt-1 text-sm text-gray-500">وضعیت: {ORDER_STATUSES[order.status]}</p>
        <div className="mt-8 divide-y divide-jade-50 text-right text-sm">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between py-3">
              <span>{i.name} × {toFaDigits(i.quantity)}</span>
              <span>{formatPrice(i.price * i.quantity)} تومان</span>
            </div>
          ))}
          <div className="flex justify-between py-3 font-bold text-jade-800">
            <span>مبلغ کل</span><span>{formatPrice(order.total)} تومان</span>
          </div>
        </div>
        <Link href="/products" className="btn-primary mt-6">ادامه خرید</Link>
      </div>
    </div>
  );
}
