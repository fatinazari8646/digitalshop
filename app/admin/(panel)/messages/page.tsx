import { getMessages } from '@/lib/data';
import { formatDate, toFaDigits } from '@/lib/format';
import { deleteMessage, toggleMessageRead } from '../../actions';
import { ConfirmButton } from '../confirm-button';

export default function AdminMessages() {
  const messages = getMessages();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">پیام‌های تماس با ما</h1>
      {!messages.length && <div className="card p-10 text-center text-gray-500">پیامی وجود ندارد.</div>}
      <div className="space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`card p-5 ${m.read ? '' : 'border-gold-300 bg-gold-50/40'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="font-bold">{m.name} {!m.read && <span className="ms-2 rounded-full bg-gold-400 px-2 py-0.5 text-xs text-jade-900">جدید</span>}</div>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-gray-500">
                  {m.phone && <span dir="ltr">{toFaDigits(m.phone)}</span>}
                  {m.email && <span dir="ltr">{m.email}</span>}
                  <span>{formatDate(m.created_at)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <form action={toggleMessageRead}><input type="hidden" name="id" value={m.id} /><button className="btn-outline px-3 py-1.5">{m.read ? 'علامت خوانده‌نشده' : 'خوانده شد'}</button></form>
                <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><ConfirmButton message="این پیام حذف شود؟" className="btn-danger px-3 py-1.5">حذف</ConfirmButton></form>
              </div>
            </div>
            {m.subject && <div className="mt-3 font-semibold text-jade-800">{m.subject}</div>}
            <p className="mt-2 leading-7 whitespace-pre-line text-gray-700">{m.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
