import Link from 'next/link';
import type { Product } from '@/lib/data';
import { formatPrice } from '@/lib/format';
import { AddToCartButton } from './add-to-cart';

export function ProductCard({ product }: { product: Product }) {
  const discount =
    product.old_price && product.old_price > product.price
      ? Math.round((1 - product.price / product.old_price) * 100)
      : 0;
  return (
    <div className="group card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg hover:shadow-jade-100">
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-jade-50">
        <img
          src={product.image || '/products/placeholder.svg'}
          alt={product.name}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute top-3 right-3 rounded-full bg-gold-400 px-2.5 py-1 text-xs font-bold text-jade-900">
            ٪{formatPrice(discount)} تخفیف
          </span>
        )}
        {product.stock <= 0 && (
          <span className="absolute inset-0 grid place-items-center bg-white/70 text-sm font-bold text-gray-600">
            ناموجود
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.category_name && (
          <span className="text-xs text-jade-600">{product.category_name}</span>
        )}
        <Link href={`/products/${product.id}`} className="mt-1 line-clamp-2 min-h-12 font-semibold leading-6 hover:text-jade-700">
          {product.name}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            {discount > 0 && (
              <div className="text-xs text-gray-400 line-through">
                {formatPrice(product.old_price!)}
              </div>
            )}
            <div className="text-lg font-bold text-jade-800">
              {formatPrice(product.price)}{' '}
              <span className="text-xs font-normal text-gray-500">تومان</span>
            </div>
          </div>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </div>
  );
}
