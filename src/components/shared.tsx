import type { Category, Item, ItemStatus, ItemType, ClaimStatus } from '@/lib/types';
import {
  BookOpen,
  CreditCard,
  Smartphone,
  Folder,
  KeyRound,
  Wallet,
  X,
  CheckCircle2,
  Clock,
  Handshake,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const categoryIcons: Record<Category, LucideIcon> = {
  Electronics: Smartphone,
  'ID Cards': CreditCard,
  Books: BookOpen,
  Wallets: Wallet,
  Accessories: KeyRound,
  Other: Folder,
};

export function StatusBadge({ status }: { status: ItemStatus | ClaimStatus }) {
  const map: Record<ItemStatus | ClaimStatus, { label: string; cls: string }> = {
    open: { label: 'Open', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    claimed: { label: 'Claim Pending', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    resolved: { label: 'Recovered', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    pending: { label: 'Pending', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    approved: { label: 'Approved', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    rejected: { label: 'Rejected', cls: 'bg-red-50 text-red-700 border-red-200' },
    recovered: { label: 'Recovered', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  };
  const s = map[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>
      {status === 'resolved' || status === 'recovered' ? (
        <CheckCircle2 size={12} />
      ) : status === 'claimed' || status === 'pending' ? (
        <Clock size={12} />
      ) : status === 'approved' ? (
        <Handshake size={12} />
      ) : null}
      {s.label}
    </span>
  );
}

export function TypeBadge({ type }: { type: ItemType }) {
  const lost = type === 'lost';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        lost ? 'bg-red-500/10 text-red-600' : 'bg-emerald-500/10 text-emerald-600'
      }`}
    >
      {lost ? 'Lost' : 'Found'}
    </span>
  );
}

export function ItemCard({ item, onReviewClaims }: { item: Item; onReviewClaims?: (item: Item) => void }) {
  const Icon = categoryIcons[item.category];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
            <Icon size={20} />
          </span>
          <div>
            <h3 className="font-semibold text-navy-900 leading-tight">{item.name}</h3>
            <p className="text-xs text-slate-500">{item.category}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <TypeBadge type={item.type} />
          <StatusBadge status={item.status} />
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        <span>{item.location}</span>
        <span>{new Date(item.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
      </div>
      {onReviewClaims && (
        <button
          onClick={() => onReviewClaims(item)}
          className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
        >
          Review claims →
        </button>
      )}
    </div>
  );
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-navy-900 px-5 py-3 text-sm font-medium text-white shadow-xl animate-toast">
      <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
      {message}
      <button onClick={onClose} className="text-white/60 hover:text-white transition" aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  );
}
