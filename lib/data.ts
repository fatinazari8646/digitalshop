import 'server-only';
import { queryAll, queryOne } from './db';
import { DEFAULT_SETTINGS, type Settings } from './settings-defaults';

export type Category = { id: number; name: string; slug: string };

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  old_price: number | null;
  stock: number;
  image: string;
  category_id: number | null;
  category_name: string | null;
  featured: number;
  active: number;
  created_at: string;
};

export type Order = {
  id: number;
  code: string;
  customer_name: string;
  phone: string;
  address: string;
  postal_code: string;
  note: string;
  total: number;
  status: string;
  created_at: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number | null;
  name: string;
  price: number;
  quantity: number;
};

export type Message = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  body: string;
  read: number;
  created_at: string;
};

const productSelect = `
  SELECT p.*, c.name AS category_name
  FROM products p LEFT JOIN categories c ON c.id = p.category_id`;

export function getSettings(): Settings {
  const rows = queryAll<{ key: string; value: string }>(
    'SELECT key, value FROM settings',
  );
  const settings = { ...DEFAULT_SETTINGS } as Settings;
  for (const r of rows) {
    if (r.key in settings) settings[r.key as keyof Settings] = r.value;
  }
  return settings;
}

export function getCategories() {
  return queryAll<Category>('SELECT * FROM categories ORDER BY id');
}

export function getCategoriesWithCount() {
  return queryAll<Category & { product_count: number }>(
    `SELECT c.*, COUNT(p.id) AS product_count FROM categories c
     LEFT JOIN products p ON p.category_id = c.id GROUP BY c.id ORDER BY c.id`,
  );
}

export function getProducts(
  opts: {
    category?: string;
    q?: string;
    featured?: boolean;
    includeInactive?: boolean;
    limit?: number;
    sort?: string;
  } = {},
) {
  const where: string[] = [];
  const params: (string | number)[] = [];
  if (!opts.includeInactive) where.push('p.active = 1');
  if (opts.featured) where.push('p.featured = 1');
  if (opts.category) {
    where.push('c.slug = ?');
    params.push(opts.category);
  }
  if (opts.q) {
    where.push('(p.name LIKE ? OR p.description LIKE ?)');
    params.push(`%${opts.q}%`, `%${opts.q}%`);
  }
  const order =
    opts.sort === 'cheap'
      ? 'p.price ASC'
      : opts.sort === 'expensive'
        ? 'p.price DESC'
        : 'p.id DESC';
  let sql = productSelect;
  if (where.length) sql += ` WHERE ${where.join(' AND ')}`;
  sql += ` ORDER BY ${order}`;
  if (opts.limit) sql += ` LIMIT ${Math.floor(opts.limit)}`;
  return queryAll<Product>(sql, ...params);
}

export function getProduct(id: number) {
  return queryOne<Product>(`${productSelect} WHERE p.id = ?`, id);
}

export function getOrders() {
  return queryAll<Order>('SELECT * FROM orders ORDER BY id DESC');
}

export function getOrderByCode(code: string) {
  const order = queryOne<Order>('SELECT * FROM orders WHERE code = ?', code);
  if (!order) return undefined;
  return { order, items: getOrderItems(order.id) };
}

export function getOrder(id: number) {
  const order = queryOne<Order>('SELECT * FROM orders WHERE id = ?', id);
  if (!order) return undefined;
  return { order, items: getOrderItems(order.id) };
}

function getOrderItems(orderId: number) {
  return queryAll<OrderItem>(
    'SELECT * FROM order_items WHERE order_id = ?',
    orderId,
  );
}

export function getMessages() {
  return queryAll<Message>('SELECT * FROM messages ORDER BY id DESC');
}

export function getStats() {
  const one = (sql: string) =>
    Number(queryOne<{ n: number | null }>(sql)?.n ?? 0);
  return {
    products: one('SELECT COUNT(*) AS n FROM products'),
    orders: one('SELECT COUNT(*) AS n FROM orders'),
    pendingOrders: one(
      "SELECT COUNT(*) AS n FROM orders WHERE status = 'pending'",
    ),
    revenue: one(
      "SELECT SUM(total) AS n FROM orders WHERE status != 'cancelled'",
    ),
    unreadMessages: one('SELECT COUNT(*) AS n FROM messages WHERE read = 0'),
    lowStock: one('SELECT COUNT(*) AS n FROM products WHERE stock <= 3'),
  };
}
