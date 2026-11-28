'use client';

import { useActionState } from 'react';
import { saveSettings, type AdminState } from '../../actions';
import type { Settings, SettingKey } from '@/lib/settings-defaults';
import { submitWithoutReset } from '@/components/submit-without-reset';

const groups: { title: string; fields: { key: SettingKey; label: string; textarea?: boolean; ltr?: boolean }[] }[] = [
  {
    title: 'اطلاعات کلی',
    fields: [
      { key: 'site_name', label: 'نام فروشگاه' },
      { key: 'site_tagline', label: 'شعار فروشگاه' },
      { key: 'hero_title', label: 'عنوان بنر صفحه اصلی' },
      { key: 'hero_subtitle', label: 'متن بنر صفحه اصلی', textarea: true },
      { key: 'shipping_cost', label: 'هزینه ارسال (تومان) — صفر یعنی رایگان', ltr: true },
    ],
  },
  { title: 'صفحه درباره ما', fields: [{ key: 'about_text', label: 'متن درباره ما', textarea: true }] },
  {
    title: 'اطلاعات تماس',
    fields: [
      { key: 'phone', label: 'تلفن' },
      { key: 'email', label: 'ایمیل', ltr: true },
      { key: 'address', label: 'آدرس' },
      { key: 'working_hours', label: 'ساعات کاری' },
      { key: 'instagram', label: 'لینک اینستاگرام', ltr: true },
      { key: 'telegram', label: 'لینک تلگرام', ltr: true },
    ],
  },
];

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(saveSettings, {});
  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-6">
      {groups.map((g) => (
        <div key={g.title} className="card space-y-4 p-6">
          <h2 className="font-bold text-jade-800">{g.title}</h2>
          {g.fields.map((f) => (
            <div key={f.key}>
              <label className="label">{f.label}</label>
              {f.textarea ? (
                <textarea name={f.key} defaultValue={settings[f.key]} rows={f.key === 'about_text' ? 10 : 3} className="input leading-7" />
              ) : (
                <input name={f.key} defaultValue={settings[f.key]} className="input" dir={f.ltr ? 'ltr' : undefined} />
              )}
            </div>
          ))}
        </div>
      ))}
      <div className="sticky bottom-4 flex items-center gap-3">
        <button disabled={pending} className="btn-primary px-10 py-3 shadow-lg">{pending ? 'در حال ذخیره...' : 'ذخیره تنظیمات'}</button>
        {state.ok && !pending && <span className="rounded-xl bg-jade-100 px-4 py-2 text-sm text-jade-800">تنظیمات ذخیره شد.</span>}
      </div>
    </form>
  );
}
