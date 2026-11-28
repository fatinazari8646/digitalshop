import Link from 'next/link';
import { getCategoriesWithCount, getProducts, getSettings } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { CardIcon, ShieldIcon, SupportIcon, TruckIcon } from '@/components/icons';
import { toFaDigits } from '@/lib/format';

const features = [
  { icon: TruckIcon, title: 'ارسال سریع', text: 'ارسال به سراسر کشور' },
  { icon: ShieldIcon, title: 'ضمانت اصالت', text: 'تضمین اصل بودن کالا' },
  { icon: CardIcon, title: 'پرداخت امن', text: 'خرید مطمئن و آسان' },
  { icon: SupportIcon, title: 'پشتیبانی', text: 'پاسخگویی در ساعات کاری' },
];

export default function HomePage() {
  const s = getSettings();
  const featured = getProducts({ featured: true, limit: 4 });
  const latest = getProducts({ limit: 8 });
  const categories = getCategoriesWithCount();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-bl from-jade-700 via-jade-600 to-jade-800 text-white">
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -right-20 -bottom-32 size-96 rounded-full bg-gold-400/20 blur-2xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm text-gold-100">
              {s.site_tagline}
            </span>
            <h1 className="mt-5 text-4xl leading-tight font-extrabold md:text-5xl md:leading-tight">
              {s.hero_title}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-jade-50/90">{s.hero_subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-gold px-7 py-3 text-base">مشاهده محصولات</Link>
              <Link href="/about" className="btn border border-white/30 px-7 py-3 text-base text-white hover:bg-white/10">درباره ما</Link>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 4).map((p, i) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className={`overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl transition hover:scale-[1.02] ${i % 2 ? 'translate-y-8' : ''}`}
                >
                  <img src={p.image || '/products/placeholder.svg'} alt={p.name} className="aspect-square w-full object-cover" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-7xl px-4">
        <div className="card relative grid grid-cols-2 gap-4 p-5 md:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-jade-50 text-jade-600">
                <f.icon />
              </span>
              <div>
                <div className="font-bold">{f.title}</div>
                <div className="text-xs text-gray-500">{f.text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4">
        <SectionTitle title="دسته‌بندی‌ها" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.slug}`}
              className="group rounded-2xl border border-jade-100 bg-gradient-to-br from-jade-50 to-white p-5 transition hover:border-jade-300 hover:shadow-md"
            >
              <div className="font-bold text-jade-800 group-hover:text-jade-600">{c.name}</div>
              <div className="mt-1 text-xs text-gray-500">{toFaDigits(c.product_count)} محصول</div>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl px-4">
          <SectionTitle title="محصولات ویژه" href="/products" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-l from-gold-100 to-gold-50 p-8 md:flex-row md:p-12">
          <div>
            <h2 className="text-2xl font-extrabold text-jade-900">سؤالی دارید؟</h2>
            <p className="mt-2 text-gray-600">کارشناسان ما آماده راهنمایی شما برای انتخاب بهترین محصول هستند.</p>
          </div>
          <Link href="/contact" className="btn-primary px-8 py-3 text-base">تماس با ما</Link>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4">
        <SectionTitle title="جدیدترین محصولات" href="/products" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {latest.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}

function SectionTitle({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="flex items-center gap-3 text-2xl font-extrabold text-jade-900">
        <span className="h-8 w-1.5 rounded-full bg-gold-400" />
        {title}
      </h2>
      {href && <Link href={href} className="text-sm font-semibold text-jade-600 hover:text-jade-800">مشاهده همه ←</Link>}
    </div>
  );
}
