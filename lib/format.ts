const faDigits = '۰۱۲۳۴۵۶۷۸۹';

export function toFaDigits(input: string | number) {
  return String(input).replace(/\d/g, (d) => faDigits[Number(d)]);
}

export function toEnDigits(input: string) {
  return input
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function formatPrice(value: number) {
  return toFaDigits(value.toLocaleString('en-US').replace(/,/g, '٬'));
}

export function formatDate(sqlDate: string) {
  return new Date(sqlDate.replace(' ', 'T') + 'Z').toLocaleString('fa-IR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export const ORDER_STATUSES: Record<string, string> = {
  pending: 'در انتظار بررسی',
  processing: 'در حال پردازش',
  shipped: 'ارسال شده',
  delivered: 'تحویل داده شده',
  cancelled: 'لغو شده',
};
