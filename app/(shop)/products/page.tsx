import Link from 'next/link';
import type { Metadata } from 'next';
import { getCategories, getProducts } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { toFaDigits } from '@/lib/format';

export const metadata: Metadata = { title: 'محصولات' };

const sorts = [
  { value: '', label: 'جدیدترین' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
];

export default async function ProductsPage(props: PageProps<'/products'>) {
  const sp = await props.searchParams;
  const category = typeof sp.category === 'string' ? sp.category : '';
  const q = typeof sp.q === 'string' ? sp.q : '';
  const sort = typeof sp.sort === 'string' ? sp.sort : '';
  const categories = getCategories();
  const products = getProducts({ category, q, sort });
  const current = categories.find((c) => c.slug === category);

  const href = (params: Record<string, string>) => {
    const u = new URLSearchParams({ category, q, sort, ...params });
    for (const [k, v] of [...u.entries()]) if (!v) u.delete(k);
    const s = u.toString();
    return s ? `/products?${s}` : '/products';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-jade-900">
        {q ? `نتایج جستجو برای «${q}»` : current ? current.name : 'همه محصولات'}
      </h1>
      <p className="mt-2 text-sm text-gray-500">{toFaDigits(products.length)} محصول</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6">
          <div className="card p-5">
            <h2 className="mb-3 font-bold">دسته‌بندی</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href={href({ category: '' })} className={`block rounded-lg px-3 py-2 ${!category ? 'bg-jade-50 font-semibold text-jade-700' : 'hover:bg-gray-50'}`}>همه</Link>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={href({ category: c.slug })} className={`block rounded-lg px-3 py-2 ${category === c.slug ? 'bg-jade-50 font-semibold text-jade-700' : 'hover:bg-gray-50'}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-gray-500">مرتب‌سازی:</span>
            {sorts.map((s) => (
              <Link key={s.value} href={href({ sort: s.value })} className={`rounded-full px-4 py-1.5 ${sort === s.value ? 'bg-jade-600 text-white' : 'bg-jade-50 text-jade-700 hover:bg-jade-100'}`}>
                {s.label}
              </Link>
            ))}
          </div>
          {products.length ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="card p-12 text-center text-gray-500">محصولی پیدا نشد.</div>
          )}
        </div>
      </div>
    </div>
  );
}
