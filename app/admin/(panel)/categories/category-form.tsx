'use client';

import { useActionState, useRef } from 'react';
import { saveCategory, type AdminState } from '../../actions';
import type { Category } from '@/lib/data';
import { submitWithoutReset } from '@/components/submit-without-reset';

export function CategoryForm({ category }: { category?: Category }) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<AdminState, FormData>(async (prev, fd) => {
    const res = await saveCategory(prev, fd);
    if (res.ok && !category) ref.current?.reset();
    return res;
  }, {});
  return (
    <form ref={ref} onSubmit={submitWithoutReset(action)} className="flex flex-wrap items-center gap-2">
      {category && <input type="hidden" name="id" value={category.id} />}
      <input name="name" required defaultValue={category?.name} placeholder="نام دسته‌بندی (فارسی)" className="input max-w-60" />
      <input name="slug" required defaultValue={category?.slug} placeholder="شناسه انگلیسی مثل mobile" className="input max-w-52" dir="ltr" />
      <button disabled={pending} className={category ? 'btn-outline' : 'btn-primary'}>{category ? 'ذخیره' : 'افزودن'}</button>
      {state.error && <span className="text-sm text-red-600">{state.error}</span>}
      {state.ok && category && <span className="text-sm text-jade-600">ذخیره شد</span>}
    </form>
  );
}
