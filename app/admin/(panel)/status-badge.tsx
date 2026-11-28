const colors: Record<string, string> = {
  pending: 'bg-gold-100 text-gold-600',
  processing: 'bg-blue-50 text-blue-600',
  shipped: 'bg-jade-100 text-jade-700',
  delivered: 'bg-jade-600 text-white',
  cancelled: 'bg-red-50 text-red-600',
};

export function StatusBadge({ status, label }: { status: string; label: string }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${colors[status] ?? ''}`}>{label}</span>;
}
