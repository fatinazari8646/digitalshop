import { getCategories } from '@/lib/data';
import { ProductForm } from '../product-form';

export default function NewProduct() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">افزودن محصول جدید</h1>
      <ProductForm categories={getCategories()} />
    </div>
  );
}
