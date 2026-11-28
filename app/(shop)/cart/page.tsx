import type { Metadata } from 'next';
import { getSettings } from '@/lib/data';
import { queryAll } from '@/lib/db';
import { CartView } from './cart-view';

export const metadata: Metadata = { title: 'سبد خرید' };

export default function CartPage() {
  const shipping = Number(getSettings().shipping_cost) || 0;
  const catalog = Object.fromEntries(
    queryAll<{ id: number; name: string; price: number; stock: number; image: string }>(
      'SELECT id, name, price, stock, image FROM products WHERE active = 1',
    ).map((p) => [p.id, p]),
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-extrabold text-jade-900">سبد خرید</h1>
      <CartView shipping={shipping} catalog={catalog} />
    </div>
  );
}
