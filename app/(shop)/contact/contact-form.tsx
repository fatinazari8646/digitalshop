'use client';

import { useActionState } from 'react';
import { sendMessage, type FormState } from '@/app/actions';
import { submitWithoutReset } from '@/components/submit-without-reset';

export function ContactForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, {});
  if (state.ok)
    return (
      <div className="card grid place-items-center p-12 text-center">
        <div>
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-jade-100 text-3xl text-jade-600">✓</div>
          <h2 className="mt-4 text-xl font-bold text-jade-900">پیام شما ارسال شد</h2>
          <p className="mt-2 text-gray-500">به‌زودی با شما تماس می‌گیریم.</p>
        </div>
      </div>
    );
  return (
    <form onSubmit={submitWithoutReset(action)} className="card grid gap-4 p-6 sm:grid-cols-2">
      <div><label className="label">نام *</label><input name="name" required className="input" /></div>
      <div><label className="label">شماره تماس</label><input name="phone" className="input" dir="ltr" /></div>
      <div><label className="label">ایمیل</label><input name="email" type="email" className="input" dir="ltr" /></div>
      <div><label className="label">موضوع</label><input name="subject" className="input" /></div>
      <div className="sm:col-span-2"><label className="label">متن پیام *</label><textarea name="body" required rows={6} className="input" /></div>
      {state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600 sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2"><button disabled={pending} className="btn-primary px-8 py-3">{pending ? 'در حال ارسال...' : 'ارسال پیام'}</button></div>
    </form>
  );
}
