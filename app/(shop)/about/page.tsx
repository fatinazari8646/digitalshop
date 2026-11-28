import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings, getStats } from '@/lib/data';
import { ShieldIcon, SupportIcon, TruckIcon } from '@/components/icons';
import { toFaDigits } from '@/lib/format';

export const metadata: Metadata = { title: 'درباره ما' };

export default function AboutPage() {
  const s = getSettings();
  const stats = getStats();
  const values = [
    { icon: ShieldIcon, title: 'اصالت کالا', text: 'همه محصولات با ضمانت اصالت عرضه می‌شوند.' },
    { icon: TruckIcon, title: 'ارسال سریع', text: 'سفارش شما در کوتاه‌ترین زمان ارسال می‌شود.' },
    { icon: SupportIcon, title: 'همراهی واقعی', text: 'قبل و بعد از خرید کنار شما هستیم.' },
  ];
  return (
    <>
      <section className="bg-gradient-to-bl from-jade-700 to-jade-800 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">درباره {s.site_name}</h1>
        <p className="mt-3 text-jade-50/90">{s.site_tagline}</p>
      </section>
      <div className="mx-auto max-w-5xl px-4">
        <div className="card -mt-10 p-8 md:p-12">
          <p className="text-lg leading-9 whitespace-pre-line text-gray-700">{s.about_text}</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-jade-50 p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-white text-jade-600"><v.icon /></span>
              <h3 className="mt-4 font-bold text-jade-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-7 text-gray-600">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 rounded-3xl bg-gradient-to-l from-gold-100 to-gold-50 p-8 text-center md:grid-cols-3">
          <div><div className="text-3xl font-extrabold text-jade-800">{toFaDigits(stats.products)}+</div><div className="mt-1 text-sm text-gray-600">محصول متنوع</div></div>
          <div><div className="text-3xl font-extrabold text-jade-800">۱۰۰٪</div><div className="mt-1 text-sm text-gray-600">ضمانت اصالت</div></div>
          <div className="col-span-2 md:col-span-1"><div className="text-3xl font-extrabold text-jade-800">۷ روز</div><div className="mt-1 text-sm text-gray-600">مهلت بازگشت کالا</div></div>
        </div>
        <div className="mt-12 text-center">
          <Link href="/contact" className="btn-primary px-8 py-3">با ما در تماس باشید</Link>
        </div>
      </div>
    </>
  );
}
