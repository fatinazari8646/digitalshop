'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';
import type { CartItem } from '@/components/cart';
import { useCart } from '@/components/cart';
import { CartIcon, TrashIcon } from '@/components/icons';
import { formatPrice, toFaDigits } from '@/lib/format';
import { placeOrder, type FormState } from '@/app/actions';
import { submitWithoutReset } from '@/components/submit-without-reset';

type CatalogEntry = Pick<CartItem, 'id' | 'name' | 'price' | 'stock' | 'image'>;

export function CartView({
  shipping,
  catalog,
}: {
  shipping: number;
  catalog: Record<number, CatalogEntry>;
}) {
  const { items: saved, ready, setQuantity, remove, clear } = useCart();
  const items = saved.map((i) => ({ ...i, ...catalog[i.id] }));
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const router = useRouter();
  const [state, action, pending] = useActionState<FormState, FormData>(placeOrder, {});

  useEffect(() => {
    if (state.ok && state.code) {
      clear();
      router.push(`/order/${state.code}`);
    }
  }, [state, clear, router]);

  if (!ready) return <div className="card h-64 animate-pulse" />;

  if (!items.length)
    return (
      <div className="card flex flex-col items-center p-16 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-jade-50 text-jade-500"><CartIcon className="size-10" /></span>
        <h2 className="mt-5 text-xl font-bold">سبد خرید شما خالی است</h2>
        <p className="mt-2 text-gray-500">می‌توانید برای مشاهده محصولات به صفحه فروشگاه بروید.</p>
        <Link href="/products" className="btn-primary mt-6">مشاهده محصولات</Link>
      </div>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-4">
        {items.map((i) => (
          <div key={i.id} className="card flex items-center gap-4 p-4">
            <img src={i.image || '/products/placeholder.svg'} alt={i.name} className="size-24 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <Link href={`/products/${i.id}`} className="line-clamp-2 font-semibold hover:text-jade-700">{i.name}</Link>
              <div className="mt-1 text-sm text-gray-500">{formatPrice(i.price)} تومان</div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-jade-200">
                  <button className="px-3 py-1 text-jade-700 disabled:opacity-40" onClick={() => setQuantity(i.id, i.quantity + 1, i.stock)} disabled={i.quantity >= i.stock}>+</button>
                  <span className="w-7 text-center text-sm font-bold">{toFaDigits(i.quantity)}</span>
                  <button className="px-3 py-1 text-jade-700 disabled:opacity-40" onClick={() => setQuantity(i.id, i.quantity - 1, i.stock)} disabled={i.quantity <= 1}>−</button>
                </div>
                <button onClick={() => remove(i.id)} className="text-gray-400 hover:text-red-500" aria-label="حذف"><TrashIcon /></button>
              </div>
            </div>
            <div className="hidden text-left font-bold text-jade-800 sm:block">
              {formatPrice(i.price * i.quantity)} <span className="text-xs font-normal text-gray-500">تومان</span>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="card p-5">
          <h2 className="mb-4 font-bold">خلاصه سفارش</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500">جمع محصولات</dt><dd>{formatPrice(subtotal)} تومان</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">هزینه ارسال</dt><dd>{shipping ? `${formatPrice(shipping)} تومان` : 'رایگان'}</dd></div>
            <div className="flex justify-between border-t border-jade-100 pt-3 text-base font-bold text-jade-800"><dt>مبلغ قابل پرداخت</dt><dd>{formatPrice(subtotal + shipping)} تومان</dd></div>
          </dl>
        </div>

        <form onSubmit={submitWithoutReset(action)} className="card space-y-4 p-5">
          <h2 className="font-bold">اطلاعات ارسال</h2>
          <input type="hidden" name="items" value={JSON.stringify(items.map((i) => ({ id: i.id, quantity: i.quantity })))} />
          <input type="hidden" name="expected_total" value={subtotal + shipping} />
          <div><label className="label">نام و نام خانوادگی *</label><input name="name" required className="input" /></div>
          <div><label className="label">شماره موبایل *</label><input name="phone" required inputMode="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="input" dir="ltr" /></div>
          <div><label className="label">آدرس کامل *</label><textarea name="address" required rows={3} className="input" /></div>
          <div><label className="label">کد پستی</label><input name="postal_code" inputMode="numeric" className="input" dir="ltr" /></div>
          <div><label className="label">توضیحات سفارش</label><textarea name="note" rows={2} className="input" /></div>
          {state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{state.error}</p>}
          <button disabled={pending} className="btn-primary w-full py-3 text-base">
            {pending ? 'در حال ثبت...' : 'ثبت سفارش'}
          </button>
          <p className="text-center text-xs text-gray-500">پس از ثبت سفارش، همکاران ما برای هماهنگی پرداخت و ارسال با شما تماس می‌گیرند.</p>
        </form>
      </div>
    </div>
  );
}
