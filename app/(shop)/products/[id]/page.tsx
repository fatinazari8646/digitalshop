import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProduct, getProducts } from '@/lib/data';
import { formatPrice, toFaDigits } from '@/lib/format';
import { AddToCartButton } from '@/components/add-to-cart';
import { ProductCard } from '@/components/product-card';
import { ShieldIcon, TruckIcon } from '@/components/icons';

async function load(props: PageProps<'/products/[id]'>) {
  const { id } = await props.params;
  const product = getProduct(Number(id));
  if (!product || !product.active) notFound();
  return product;
}

export async function generateMetadata(props: PageProps<'/products/[id]'>): Promise<Metadata> {
  const p = await load(props);
  return { title: p.name, description: p.description.slice(0, 160) };
}

export default async function ProductPage(props: PageProps<'/products/[id]'>) {
  const p = await load(props);
  const discount = p.old_price && p.old_price > p.price ? Math.round((1 - p.price / p.old_price) * 100) : 0;
  const related = p.category_id
    ? getProducts().filter((x) => x.category_id === p.category_id && x.id !== p.id).slice(0, 4)
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-jade-700">خانه</Link> /{' '}
        <Link href="/products" className="hover:text-jade-700">محصولات</Link>
        {p.category_name && <> / <span>{p.category_name}</span></>}
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="card overflow-hidden">
          <img src={p.image || '/products/placeholder.svg'} alt={p.name} className="aspect-square w-full object-cover" />
        </div>
        <div>
          {p.category_name && <span className="rounded-full bg-jade-50 px-3 py-1 text-sm text-jade-700">{p.category_name}</span>}
          <h1 className="mt-4 text-3xl leading-snug font-extrabold text-jade-900">{p.name}</h1>

          <div className="mt-6 flex items-end gap-3">
            <div className="text-3xl font-extrabold text-jade-700">
              {formatPrice(p.price)} <span className="text-base font-normal text-gray-500">تومان</span>
            </div>
            {discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(p.old_price!)}</span>
                <span className="rounded-full bg-gold-400 px-2.5 py-1 text-xs font-bold text-jade-900">٪{toFaDigits(discount)}</span>
              </>
            )}
          </div>

          <p className={`mt-3 text-sm ${p.stock > 0 ? (p.stock <= 3 ? 'text-gold-600' : 'text-jade-600') : 'text-red-500'}`}>
            {p.stock > 0 ? (p.stock <= 3 ? `تنها ${toFaDigits(p.stock)} عدد در انبار باقی مانده` : 'موجود در انبار') : 'ناموجود'}
          </p>

          <div className="mt-6">
            <AddToCartButton product={p} />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 rounded-xl bg-jade-50 p-3 text-jade-800"><TruckIcon className="size-6" />ارسال سریع</div>
            <div className="flex items-center gap-2 rounded-xl bg-jade-50 p-3 text-jade-800"><ShieldIcon className="size-6" />ضمانت اصالت کالا</div>
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold">توضیحات محصول</h2>
            <p className="leading-8 whitespace-pre-line text-gray-700">{p.description}</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold text-jade-900">محصولات مشابه</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} product={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
