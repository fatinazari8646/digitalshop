import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import { LoginForm } from './login-form';

export const metadata: Metadata = { title: 'ورود مدیر' };

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin');
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-bl from-jade-700 to-jade-900 p-4">
      <LoginForm />
    </div>
  );
}
