export const DEFAULT_SETTINGS = {
  site_name: 'فروشگاه یشم',
  site_tagline: 'خرید آسان و مطمئن کالای دیجیتال',
  hero_title: 'تکنولوژی روز، با بهترین قیمت',
  hero_subtitle:
    'جدیدترین گوشی‌ها، لپ‌تاپ‌ها و لوازم جانبی با ضمانت اصالت کالا و ارسال سریع به سراسر کشور.',
  about_text:
    'فروشگاه یشم با هدف ارائه کالای دیجیتال اصل و باکیفیت با قیمت منصفانه راه‌اندازی شده است.\n\nما باور داریم خرید آنلاین باید ساده، شفاف و مطمئن باشد. به همین دلیل همه محصولات ما دارای ضمانت اصالت هستند و تیم پشتیبانی ما در تمام مراحل خرید همراه شماست.\n\nاین متن نمونه است و می‌توانید آن را از بخش «تنظیمات سایت» در پنل مدیریت تغییر دهید.',
  phone: '۰۲۱-۱۲۳۴۵۶۷۸',
  email: 'info@example.com',
  address: 'تهران، خیابان نمونه، پلاک ۱۰',
  working_hours: 'شنبه تا پنجشنبه، ساعت ۹ تا ۱۸',
  instagram: '',
  telegram: '',
  shipping_cost: '0',
};

export type SettingKey = keyof typeof DEFAULT_SETTINGS;
export type Settings = Record<SettingKey, string>;
