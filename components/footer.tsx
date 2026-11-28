import Link from 'next/link';
import type { Settings } from '@/lib/settings-defaults';
import { LeafIcon, MailIcon, PhoneIcon, PinIcon } from './icons';
import { toFaDigits } from '@/lib/format';

export function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="mt-20 bg-jade-900 text-jade-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-gold-400 text-jade-900">
              <LeafIcon className="size-6" />
            </span>
            <span className="text-xl font-extrabold">{settings.site_name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-jade-100/80">
            {settings.site_tagline}
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-gold-300">دسترسی سریع</h3>
          <ul className="space-y-2 text-sm text-jade-100/80">
            <li><Link href="/products" className="hover:text-white">محصولات</Link></li>
            <li><Link href="/cart" className="hover:text-white">سبد خرید</Link></li>
            <li><Link href="/about" className="hover:text-white">درباره ما</Link></li>
            <li><Link href="/contact" className="hover:text-white">تماس با ما</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-gold-300">ارتباط با ما</h3>
          <ul className="space-y-3 text-sm text-jade-100/80">
            <li className="flex items-center gap-2"><PhoneIcon className="size-4 shrink-0" /><span dir="ltr">{settings.phone}</span></li>
            <li className="flex items-center gap-2"><MailIcon className="size-4 shrink-0" />{settings.email}</li>
            <li className="flex items-start gap-2"><PinIcon className="mt-0.5 size-4 shrink-0" />{settings.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-jade-100/60">
        © {toFaDigits(new Date().getFullYear())} — تمامی حقوق برای {settings.site_name} محفوظ است.
      </div>
    </footer>
  );
}
