'use client';

import { useActionState } from 'react';
import { login, type AdminState } from '../actions';
import { LeafIcon } from '@/components/icons';
import { submitWithoutReset } from '@/components/submit-without-reset';

export function LoginForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(login, {});
  return (
    <form onSubmit={submitWithoutReset(action)} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-2xl">
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-jade-600 text-white"><LeafIcon /></span>
        <h1 className="mt-4 text-xl font-extrabold text-jade-900">ورود به پنل مدیریت</h1>
      </div>
      <div><label className="label">نام کاربری</label><input name="username" required className="input" dir="ltr" autoComplete="username" /></div>
      <div><label className="label">رمز عبور</label><input name="password" type="password" required className="input" dir="ltr" autoComplete="current-password" /></div>
      {state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className="btn-primary w-full py-3">{pending ? 'در حال ورود...' : 'ورود'}</button>
    </form>
  );
}
