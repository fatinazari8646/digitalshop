'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { getProduct, getSettings } from '@/lib/data';
import { toEnDigits } from '@/lib/format';

export type FormState = { ok?: boolean; error?: string; code?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim();

export async function placeOrder(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = str(formData, 'name');
  const phone = toEnDigits(str(formData, 'phone'));
  const address = str(formData, 'address');
  const postal = toEnDigits(str(formData, 'postal_code'));
  const note = str(formData, 'note');

  if (!name || !address) return { error: 'لطفاً نام و آدرس را وارد کنید.' };
  if (!/^09\d{9}$/.test(phone))
    return { error: 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).' };

  let items: { id: number; quantity: number }[];
  try {
    items = JSON.parse(str(formData, 'items'));
  } catch {
    return { error: 'سبد خرید نامعتبر است.' };
  }
  const merged = new Map<number, number>();
  for (const i of Array.isArray(items) ? items : []) {
    const quantity = Math.floor(Number(i?.quantity));
    if (Number.isInteger(i?.id) && quantity > 0)
      merged.set(i.id, (merged.get(i.id) ?? 0) + quantity);
  }
  items = [...merged].map(([id, quantity]) => ({ id, quantity }));
  if (!items.length) return { error: 'سبد خرید شما خالی است.' };

  const lines = [];
  for (const item of items) {
    const p = getProduct(item.id);
    if (!p || !p.active) return { error: 'یکی از محصولات سبد دیگر موجود نیست.' };
    const quantity = item.quantity;
    if (p.stock < quantity)
      return { error: `موجودی «${p.name}» کافی نیست.` };
    lines.push({ product: p, quantity });
  }

  const shipping = Number(getSettings().shipping_cost) || 0;
  const total =
    lines.reduce((s, l) => s + l.product.price * l.quantity, 0) + shipping;
  const expected = Number(str(formData, 'expected_total'));
  if (expected && expected !== total)
    return { error: 'قیمت یا هزینه ارسال تغییر کرده است. صفحه را تازه کنید و مبلغ جدید را بررسی کنید.' };
  const code = crypto.randomBytes(9).toString('base64url');

  db.exec('BEGIN');
  try {
    const orderId = db
      .prepare(
        `INSERT INTO orders (code, customer_name, phone, address, postal_code, note, total)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(code, name, phone, address, postal, note, total).lastInsertRowid;
    const insertItem = db.prepare(
      'INSERT INTO order_items (order_id, product_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)',
    );
    const decStock = db.prepare(
      'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
    );
    for (const l of lines) {
      insertItem.run(orderId, l.product.id, l.product.name, l.product.price, l.quantity);
      if (!decStock.run(l.quantity, l.product.id, l.quantity).changes)
        throw new Error('out of stock');
    }
    db.exec('COMMIT');
  } catch {
    db.exec('ROLLBACK');
    return { error: 'ثبت سفارش با خطا مواجه شد. دوباره تلاش کنید.' };
  }
  revalidatePath('/', 'layout');
  return { ok: true, code };
}

export async function sendMessage(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = str(formData, 'name');
  const body = str(formData, 'body');
  if (!name || !body) return { error: 'لطفاً نام و متن پیام را وارد کنید.' };
  db.prepare(
    'INSERT INTO messages (name, email, phone, subject, body) VALUES (?, ?, ?, ?, ?)',
  ).run(
    name,
    str(formData, 'email'),
    toEnDigits(str(formData, 'phone')),
    str(formData, 'subject'),
    body,
  );
  return { ok: true };
}
