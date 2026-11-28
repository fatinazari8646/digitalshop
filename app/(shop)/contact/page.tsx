import type { Metadata } from 'next';
import { getSettings } from '@/lib/data';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/icons';
import { ContactForm } from './contact-form';

export const metadata: Metadata = { title: 'تماس با ما' };

export default function ContactPage() {
  const s = getSettings();
  const items = [
    { icon: PhoneIcon, label: 'تلفن', value: s.phone, ltr: true },
    { icon: MailIcon, label: 'ایمیل', value: s.email, ltr: true },
    { icon: PinIcon, label: 'آدرس', value: s.address },
    { icon: ClockIcon, label: 'ساعات کاری', value: s.working_hours },
  ].filter((i) => i.value);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-jade-900">تماس با ما</h1>
      <p className="mt-2 text-gray-500">سؤال، پیشنهاد یا انتقادی دارید؟ خوشحال می‌شویم از شما بشنویم.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.label} className="card flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-jade-50 text-jade-600"><i.icon className="size-6" /></span>
              <div>
                <div className="text-sm text-gray-500">{i.label}</div>
                <div className="font-semibold" dir={i.ltr ? 'ltr' : undefined}>{i.value}</div>
              </div>
            </div>
          ))}
          {(s.instagram || s.telegram) && (
            <div className="card flex gap-3 p-5">
              {s.instagram && <a href={s.instagram} target="_blank" rel="noreferrer" className="btn-outline">اینستاگرام</a>}
              {s.telegram && <a href={s.telegram} target="_blank" rel="noreferrer" className="btn-outline">تلگرام</a>}
            </div>
          )}
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
