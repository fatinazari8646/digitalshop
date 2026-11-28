import { getSettings } from '@/lib/data';
import { SettingsForm } from './settings-form';

export default function AdminSettings() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-extrabold text-jade-900">تنظیمات سایت</h1>
      <SettingsForm settings={getSettings()} />
    </div>
  );
}
