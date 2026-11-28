import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { getSettings, getStats } from '@/lib/data';
import { logout } from '../actions';
import { LeafIcon } from '@/components/icons';
import { AdminNav } from './nav';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = getSettings();
  const stats = getStats();
  return (
    <div className="flex min-h-screen flex-col bg-jade-50/50 md:flex-row">
      <aside className="shrink-0 bg-jade-900 text-jade-50 md:sticky md:top-0 md:h-screen md:w-64">
        <div className="flex items-center gap-2 border-b border-white/10 p-5">
          <span className="grid size-9 place-items-center rounded-xl bg-gold-400 text-jade-900"><LeafIcon className="size-5" /></span>
          <div>
            <div className="font-extrabold">{s.site_name}</div>
            <div className="text-xs text-jade-200">پنل مدیریت</div>
          </div>
        </div>
        <AdminNav pendingOrders={stats.pendingOrders} unreadMessages={stats.unreadMessages} />
        <div className="flex gap-2 border-t border-white/10 p-4 md:absolute md:inset-x-0 md:bottom-0">
          <Link href="/" target="_blank" className="btn flex-1 bg-white/10 text-white hover:bg-white/20">مشاهده سایت</Link>
          <form action={logout}><button className="btn bg-white/10 text-white hover:bg-red-500/80">خروج</button></form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
