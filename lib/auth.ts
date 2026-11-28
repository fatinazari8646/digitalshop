import 'server-only';
import crypto from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'admin_session';
const MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  return (
    process.env.SESSION_SECRET ??
    `dev-secret:${process.env.ADMIN_PASSWORD ?? 'admin123'}`
  );
}

function sign(value: string) {
  return crypto.createHmac('sha256', secret()).update(value).digest('hex');
}

const failures = new Map<string, { count: number; until: number }>();
const MAX_FAILURES = 5;
const MAX_GLOBAL_FAILURES = 30;
const GLOBAL = '*';
const LOCK_MS = 15 * 60 * 1000;

// The last X-Forwarded-For entry is the one added by the nearest proxy, so
// clients can't choose it. A global cap still applies if headers are spoofed.
async function clientKey() {
  const h = await headers();
  const forwarded = h.get('x-forwarded-for')?.split(',').map((s) => s.trim());
  return forwarded?.filter(Boolean).at(-1) || h.get('x-real-ip') || 'local';
}

function locked(key: string, max: number) {
  const f = failures.get(key);
  return !!f && f.count >= max && f.until > Date.now();
}

function bump(key: string, now: number) {
  const f = failures.get(key);
  failures.set(key, {
    count: f && f.until > now ? f.count + 1 : 1,
    until: now + LOCK_MS,
  });
}

export async function isLoginLocked() {
  return locked(GLOBAL, MAX_GLOBAL_FAILURES) || locked(await clientKey(), MAX_FAILURES);
}

export async function recordLoginResult(ok: boolean) {
  const key = await clientKey();
  if (ok) return void failures.delete(key);
  const now = Date.now();
  for (const [k, f] of failures) if (f.until <= now) failures.delete(k);
  bump(key, now);
  bump(GLOBAL, now);
}

export function checkCredentials(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME ?? 'admin';
  const expectedPass = process.env.ADMIN_PASSWORD ?? 'admin123';
  const a = Buffer.from(`${username}:${password}`);
  const b = Buffer.from(`${expectedUser}:${expectedPass}`);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function createSession() {
  const expires = Date.now() + MAX_AGE * 1000;
  const token = `${expires}.${sign(String(expires))}`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: (await headers()).get('x-forwarded-proto') === 'https',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [expires, sig] = token.split('.');
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  return (
    sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  );
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
