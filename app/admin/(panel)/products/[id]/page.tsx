import { notFound } from 'next/navigation';
import { getCategories, getProduct } from '@/lib/data';
import { ProductForm } from '../product-form';

export default async function EditProduct(props: PageProps<'/admin/products/[id]'>) {
  const { id } = await props.params;
  const product = getProduct(Number(id));
  if (!product) notFound();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">ویرایش محصول</h1>
      <ProductForm product={product} categories={getCategories()} />
    </div>
  );
}
