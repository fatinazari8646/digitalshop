'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from './cart';
import { CartIcon } from './icons';
import { toFaDigits } from '@/lib/format';

type P = {
  product: { id: number; name: string; price: number; image: string; stock: number };
  compact?: boolean;
};

export function AddToCartButton({ product, compact }: P) {
  const { add, items } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const inCart = items.find((i) => i.id === product.id)?.quantity ?? 0;
  const available = product.stock - inCart;

  const onAdd = (quantity: number) => {
    add(
      { id: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock },
      quantity,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (compact) {
    return (
      <button
        onClick={() => onAdd(1)}
        disabled={available <= 0}
        className={`grid size-11 shrink-0 place-items-center rounded-xl transition disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 ${
          added ? 'bg-gold-400 text-jade-900' : 'bg-jade-600 text-white hover:bg-jade-700'
        }`}
        aria-label="افزودن به سبد خرید"
        title="افزودن به سبد خرید"
      >
        {added ? '✓' : <CartIcon className="size-5" />}
      </button>
    );
  }

  if (product.stock <= 0)
    return <div className="rounded-xl bg-gray-100 p-4 text-center font-semibold text-gray-500">این محصول در حال حاضر ناموجود است</div>;

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-xl border border-jade-200">
          <button className="px-4 py-2.5 text-lg text-jade-700 disabled:opacity-40" onClick={() => setQty((q) => Math.min(q + 1, available))} disabled={qty >= available}>+</button>
          <span className="w-8 text-center font-bold">{toFaDigits(qty)}</span>
          <button className="px-4 py-2.5 text-lg text-jade-700 disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>−</button>
        </div>
        <button onClick={() => onAdd(qty)} disabled={available <= 0} className={added ? 'btn-gold flex-1' : 'btn-primary flex-1'}>
          <CartIcon className="size-5" />
          {added ? 'به سبد اضافه شد' : 'افزودن به سبد خرید'}
        </button>
      </div>
      {inCart > 0 && (
        <p className="text-sm text-jade-700">
          {toFaDigits(inCart)} عدد از این محصول در سبد شماست —{' '}
          <Link href="/cart" className="font-semibold underline">مشاهده سبد</Link>
        </p>
      )}
    </div>
  );
}
