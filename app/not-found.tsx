import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="grid flex-1 place-items-center p-10 text-center">
      <div>
        <div className="text-7xl font-extrabold text-jade-200">۴۰۴</div>
        <h1 className="mt-4 text-2xl font-bold text-jade-900">صفحه مورد نظر پیدا نشد</h1>
        <Link href="/" className="btn-primary mt-6">بازگشت به صفحه اصلی</Link>
      </div>
    </div>
  );
}
