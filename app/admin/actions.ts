'use server';

import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db, UPLOAD_DIR } from '@/lib/db';
import {
  checkCredentials,
  createSession,
  destroySession,
  isLoginLocked,
  recordLoginResult,
  requireAdmin,
} from '@/lib/auth';
import { DEFAULT_SETTINGS } from '@/lib/settings-defaults';
import { ORDER_STATUSES, toEnDigits } from '@/lib/format';

export type AdminState = { ok?: boolean; error?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim();
const num = (fd: FormData, key: string) => {
  const v = toEnDigits(str(fd, key)).replace(/[,٬\s]/g, '');
  return v === '' ? null : Number(v);
};

const IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
};

async function saveUpload(file: File) {
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error('فرمت تصویر پشتیبانی نمی‌شود (jpg, png, webp, gif, svg).');
  if (file.size > 10 * 1024 * 1024) throw new Error('حجم تصویر نباید بیشتر از ۱۰ مگابایت باشد.');
  const name = `${crypto.randomUUID()}${ext}`;
  await fs.writeFile(
    path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name),
    Buffer.from(await file.arrayBuffer()),
  );
  return `/uploads/${name}`;
}

export async function login(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  if (await isLoginLocked())
    return { error: 'تعداد تلاش‌های ناموفق زیاد است. ۱۵ دقیقه دیگر دوباره امتحان کنید.' };
  const ok = checkCredentials(str(formData, 'username'), str(formData, 'password'));
  await recordLoginResult(ok);
  if (!ok) return { error: 'نام کاربری یا رمز عبور اشتباه است.' };
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

export async function saveProduct(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const id = num(formData, 'id');
  const name = str(formData, 'name');
  const price = num(formData, 'price');
  const oldPrice = num(formData, 'old_price');
  const stock = num(formData, 'stock') ?? 0;
  const categoryId = num(formData, 'category_id');
  if (!name) return { error: 'نام محصول الزامی است.' };
  if (price === null || !Number.isFinite(price) || price < 0)
    return { error: 'قیمت معتبر وارد کنید.' };
  if (!Number.isFinite(stock) || stock < 0)
    return { error: 'موجودی معتبر وارد کنید.' };

  let image = str(formData, 'current_image');
  const file = formData.get('image');
  if (file instanceof File && file.size > 0) {
    try {
      image = await saveUpload(file);
    } catch (e) {
      return { error: (e as Error).message };
    }
  }

  const values = [
    name,
    str(formData, 'description'),
    Math.floor(price),
    oldPrice && oldPrice > price ? Math.floor(oldPrice) : null,
    Math.floor(stock),
    image,
    categoryId || null,
    formData.get('featured') ? 1 : 0,
    formData.get('active') ? 1 : 0,
  ];
  if (id) {
    db.prepare(
      `UPDATE products SET name=?, description=?, price=?, old_price=?, stock=?, image=?,
       category_id=?, featured=?, active=? WHERE id=?`,
    ).run(...values, id);
  } else {
    db.prepare(
      `INSERT INTO products (name, description, price, old_price, stock, image, category_id, featured, active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(...values);
  }
  revalidatePath('/', 'layout');
  redirect('/admin/products?saved=1');
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  db.prepare('DELETE FROM products WHERE id = ?').run(num(formData, 'id'));
  revalidatePath('/', 'layout');
}

export async function saveCategory(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const id = num(formData, 'id');
  const name = str(formData, 'name');
  const slug = str(formData, 'slug').toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (!name || !slug)
    return { error: 'نام و شناسه انگلیسی (slug) دسته‌بندی الزامی است.' };
  try {
    if (id)
      db.prepare('UPDATE categories SET name=?, slug=? WHERE id=?').run(name, slug, id);
    else db.prepare('INSERT INTO categories (name, slug) VALUES (?, ?)').run(name, slug);
  } catch {
    return { error: 'این شناسه قبلاً استفاده شده است.' };
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  db.prepare('DELETE FROM categories WHERE id = ?').run(num(formData, 'id'));
  revalidatePath('/', 'layout');
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const status = str(formData, 'status');
  const id = num(formData, 'id');
  if (!(status in ORDER_STATUSES) || !id) return;
  const order = db.prepare('SELECT status FROM orders WHERE id = ?').get(id) as
    | { status: string }
    | undefined;
  if (!order || order.status === status) return;
  const sign =
    status === 'cancelled' ? 1 : order.status === 'cancelled' ? -1 : 0;
  if (sign === -1) {
    const short = db
      .prepare(
        `SELECT 1 FROM order_items oi JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ? GROUP BY p.id HAVING p.stock < SUM(oi.quantity)`,
      )
      .get(id);
    if (short) return;
  }
  db.exec('BEGIN');
  try {
    db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
    if (sign)
      db.prepare(
        `UPDATE products SET stock = stock + ? * (
           SELECT COALESCE(SUM(quantity), 0) FROM order_items
           WHERE order_id = ? AND product_id = products.id)
         WHERE id IN (SELECT product_id FROM order_items WHERE order_id = ?)`,
      ).run(sign, id, id);
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  revalidatePath('/', 'layout');
}

export async function toggleMessageRead(formData: FormData) {
  await requireAdmin();
  db.prepare('UPDATE messages SET read = 1 - read WHERE id = ?').run(
    num(formData, 'id'),
  );
  revalidatePath('/admin', 'layout');
}

export async function deleteMessage(formData: FormData) {
  await requireAdmin();
  db.prepare('DELETE FROM messages WHERE id = ?').run(num(formData, 'id'));
  revalidatePath('/admin', 'layout');
}

export async function saveSettings(
  _prev: AdminState,
  formData: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const stmt = db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  );
  const shipping = toEnDigits(str(formData, 'shipping_cost')).replace(/[,،٬]/g, '') || '0';
  if (formData.has('shipping_cost') && !/^\d+$/.test(shipping))
    return { error: 'هزینه ارسال باید یک عدد صحیح و بدون واحد باشد (مثلاً ۵۰۰۰۰).' };
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (!formData.has(key)) continue;
    stmt.run(key, key === 'shipping_cost' ? shipping : str(formData, key));
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}
