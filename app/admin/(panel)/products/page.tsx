import Link from 'next/link';
import { getProducts } from '@/lib/data';
import { formatPrice, toFaDigits } from '@/lib/format';
import { deleteProduct } from '../../actions';
import { ConfirmButton } from '../confirm-button';

export default async function AdminProducts(props: PageProps<'/admin/products'>) {
  const sp = await props.searchParams;
  const products = getProducts({ includeInactive: true });
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-jade-900">محصولات</h1>
        <Link href="/admin/products/new" className="btn-primary">+ افزودن محصول</Link>
      </div>
      {sp.saved && <p className="mb-4 rounded-xl bg-jade-100 p-3 text-sm text-jade-800">محصول با موفقیت ذخیره شد.</p>}
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm">
          <thead className="bg-jade-50 text-right text-gray-600">
            <tr>
              <th className="p-4 font-medium">محصول</th>
              <th className="p-4 font-medium">دسته‌بندی</th>
              <th className="p-4 font-medium">قیمت (تومان)</th>
              <th className="p-4 font-medium">موجودی</th>
              <th className="p-4 font-medium">وضعیت</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-jade-50">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-jade-50/40">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image || '/products/placeholder.svg'} alt="" className="size-12 rounded-lg object-cover" />
                    <span className="font-semibold">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-600">{p.category_name ?? '—'}</td>
                <td className="p-4">{formatPrice(p.price)}</td>
                <td className={`p-4 ${p.stock <= 3 ? 'font-bold text-red-500' : ''}`}>{toFaDigits(p.stock)}</td>
                <td className="p-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs ${p.active ? 'bg-jade-100 text-jade-700' : 'bg-gray-100 text-gray-500'}`}>{p.active ? 'فعال' : 'غیرفعال'}</span>
                  {!!p.featured && <span className="ms-1 rounded-full bg-gold-100 px-2.5 py-1 text-xs text-gold-600">ویژه</span>}
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/products/${p.id}`} className="btn-outline px-3 py-1.5">ویرایش</Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton message={`«${p.name}» حذف شود؟`} className="btn-danger px-3 py-1.5">حذف</ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
