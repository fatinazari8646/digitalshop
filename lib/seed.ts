import type { DatabaseSync } from 'node:sqlite';
import { DEFAULT_SETTINGS } from './settings-defaults';

const categories = [
  { name: 'گوشی موبایل', slug: 'mobile' },
  { name: 'لپ‌تاپ', slug: 'laptop' },
  { name: 'هدفون و هندزفری', slug: 'audio' },
  { name: 'ساعت هوشمند', slug: 'watch' },
  { name: 'لوازم جانبی', slug: 'accessory' },
];

const products: {
  name: string;
  cat: string;
  price: number;
  old?: number;
  stock: number;
  image: string;
  featured?: boolean;
  description: string;
}[] = [
  {
    name: 'گوشی هوشمند نمونه مدل A54',
    cat: 'mobile',
    price: 18_900_000,
    old: 21_500_000,
    stock: 12,
    image: '/products/phone-1.svg',
    featured: true,
    description:
      'صفحه‌نمایش ۶.۴ اینچی، حافظه داخلی ۲۵۶ گیگابایت، دوربین ۵۰ مگاپیکسلی و باتری ۵۰۰۰ میلی‌آمپرساعتی. این متن نمونه است و از پنل مدیریت قابل تغییر است.',
  },
  {
    name: 'گوشی هوشمند نمونه مدل X12 Pro',
    cat: 'mobile',
    price: 32_400_000,
    stock: 6,
    image: '/products/phone-2.svg',
    description:
      'پردازنده قدرتمند، نمایشگر ۱۲۰ هرتز و شارژ سریع ۶۷ واتی. این متن نمونه است و از پنل مدیریت قابل تغییر است.',
  },
  {
    name: 'لپ‌تاپ نمونه ۱۴ اینچی سبک',
    cat: 'laptop',
    price: 45_000_000,
    old: 49_900_000,
    stock: 4,
    image: '/products/laptop-1.svg',
    featured: true,
    description:
      'پردازنده نسل جدید، ۱۶ گیگابایت رم، حافظه SSD یک ترابایتی و وزن تنها ۱.۲ کیلوگرم. این متن نمونه است.',
  },
  {
    name: 'لپ‌تاپ نمونه گیمینگ ۱۶ اینچی',
    cat: 'laptop',
    price: 78_500_000,
    stock: 3,
    image: '/products/laptop-2.svg',
    description:
      'کارت گرافیک قدرتمند، نمایشگر ۱۶۵ هرتز و سیستم خنک‌کننده پیشرفته. این متن نمونه است.',
  },
  {
    name: 'هدفون بی‌سیم نمونه با حذف نویز',
    cat: 'audio',
    price: 6_200_000,
    old: 7_400_000,
    stock: 20,
    image: '/products/headphone-1.svg',
    featured: true,
    description:
      'حذف نویز فعال، ۳۰ ساعت شارژدهی و اتصال بلوتوث ۵.۳. این متن نمونه است.',
  },
  {
    name: 'هندزفری بلوتوثی نمونه',
    cat: 'audio',
    price: 2_350_000,
    stock: 35,
    image: '/products/earbuds-1.svg',
    description:
      'طراحی ارگونومیک، کیس شارژ همراه و مقاومت در برابر آب. این متن نمونه است.',
  },
  {
    name: 'ساعت هوشمند نمونه سری ۵',
    cat: 'watch',
    price: 9_800_000,
    stock: 9,
    image: '/products/watch-1.svg',
    featured: true,
    description:
      'پایش ضربان قلب، اکسیژن خون و خواب، همراه با GPS داخلی. این متن نمونه است.',
  },
  {
    name: 'مچ‌بند هوشمند نمونه',
    cat: 'watch',
    price: 1_900_000,
    old: 2_300_000,
    stock: 25,
    image: '/products/watch-2.svg',
    description: 'شمارش قدم، پایش خواب و ۱۴ روز شارژدهی. این متن نمونه است.',
  },
  {
    name: 'پاوربانک نمونه ۲۰۰۰۰ میلی‌آمپر',
    cat: 'accessory',
    price: 1_450_000,
    stock: 40,
    image: '/products/powerbank-1.svg',
    featured: true,
    description:
      'شارژ سریع، دو خروجی USB و یک خروجی Type-C. این متن نمونه است.',
  },
  {
    name: 'شارژر دیواری فست نمونه ۶۵ وات',
    cat: 'accessory',
    price: 980_000,
    stock: 50,
    image: '/products/charger-1.svg',
    description:
      'مناسب گوشی، تبلت و لپ‌تاپ با فناوری GaN. این متن نمونه است.',
  },
];

export function seed(db: DatabaseSync) {
  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)',
  );
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) insertSetting.run(k, v);

  const seeded = db
    .prepare("SELECT value FROM settings WHERE key = '_seeded'")
    .get();
  if (seeded) return;

  const insertCat = db.prepare(
    'INSERT INTO categories (name, slug) VALUES (?, ?)',
  );
  const catIds: Record<string, number> = {};
  for (const c of categories) {
    catIds[c.slug] = Number(insertCat.run(c.name, c.slug).lastInsertRowid);
  }
  const insertProduct = db.prepare(
    `INSERT INTO products (name, description, price, old_price, stock, image, category_id, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const p of products) {
    insertProduct.run(
      p.name,
      p.description,
      p.price,
      p.old ?? null,
      p.stock,
      p.image,
      catIds[p.cat],
      p.featured ? 1 : 0,
    );
  }
  db.prepare("INSERT INTO settings (key, value) VALUES ('_seeded', '1')").run();
}
