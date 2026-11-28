'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { saveProduct, type AdminState } from '../../actions';
import type { Category, Product } from '@/lib/data';
import { submitWithoutReset } from '@/components/submit-without-reset';

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(saveProduct, {});
  const [preview, setPreview] = useState(product?.image || '');

  return (
    <form onSubmit={submitWithoutReset(action)} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="current_image" value={product?.image ?? ''} />
      <div className="card space-y-5 p-6">
        <div><label className="label">نام محصول *</label><input name="name" required defaultValue={product?.name} className="input" /></div>
        <div className="grid gap-5 sm:grid-cols-3">
          <div><label className="label">قیمت (تومان) *</label><input name="price" required inputMode="numeric" defaultValue={product?.price} className="input" dir="ltr" /></div>
          <div><label className="label">قیمت قبل از تخفیف</label><input name="old_price" inputMode="numeric" defaultValue={product?.old_price ?? ''} placeholder="اختیاری" className="input" dir="ltr" /></div>
          <div><label className="label">موجودی انبار *</label><input name="stock" required inputMode="numeric" defaultValue={product?.stock ?? 0} className="input" dir="ltr" /></div>
        </div>
        <div>
          <label className="label">دسته‌بندی</label>
          <select name="category_id" defaultValue={product?.category_id ?? ''} className="input">
            <option value="">بدون دسته‌بندی</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><label className="label">توضیحات</label><textarea name="description" rows={8} defaultValue={product?.description} className="input leading-7" /></div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={product ? !!product.active : true} className="size-4 accent-jade-600" /> نمایش در سایت (فعال)</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={!!product?.featured} className="size-4 accent-jade-600" /> نمایش در محصولات ویژه</label>
        </div>
      </div>

      <div className="space-y-4">
        <div className="card p-5">
          <label className="label">تصویر محصول</label>
          <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-jade-50">
            <img src={preview || '/products/placeholder.svg'} alt="" className="size-full object-cover" />
          </div>
          <input
            type="file"
            name="image"
            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
            className="block w-full text-sm file:me-3 file:rounded-lg file:border-0 file:bg-jade-50 file:px-4 file:py-2 file:text-jade-700"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
          <p className="mt-2 text-xs text-gray-500">حداکثر ۱۰ مگابایت. تصویر مربعی بهترین نتیجه را دارد.</p>
        </div>
        {state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{state.error}</p>}
        <button disabled={pending} className="btn-primary w-full py-3">{pending ? 'در حال ذخیره...' : 'ذخیره محصول'}</button>
        <Link href="/admin/products" className="btn-outline w-full">انصراف</Link>
      </div>
    </form>
  );
}
