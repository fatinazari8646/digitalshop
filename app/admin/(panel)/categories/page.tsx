import { getCategoriesWithCount } from '@/lib/data';
import { toFaDigits } from '@/lib/format';
import { deleteCategory } from '../../actions';
import { ConfirmButton } from '../confirm-button';
import { CategoryForm } from './category-form';

export default function AdminCategories() {
  const categories = getCategoriesWithCount();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">دسته‌بندی‌ها</h1>
      <div className="card mb-6 p-5">
        <h2 className="mb-4 font-bold">افزودن دسته‌بندی</h2>
        <CategoryForm />
      </div>
      <div className="card divide-y divide-jade-50">
        {categories.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center gap-3 p-4">
            <div className="flex-1"><CategoryForm category={c} /></div>
            <span className="text-sm text-gray-500">{toFaDigits(c.product_count)} محصول</span>
            <form action={deleteCategory}>
              <input type="hidden" name="id" value={c.id} />
              <ConfirmButton message={`دسته «${c.name}» حذف شود؟ محصولات آن بدون دسته‌بندی می‌شوند.`} className="btn-danger px-3 py-2">حذف</ConfirmButton>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
