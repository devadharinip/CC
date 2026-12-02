import { useState } from 'react';
import type { Claim, Item } from '@/lib/types';
import type { UseStore } from '@/lib/store';
import { StatusBadge } from './shared';
import { X, PackageCheck, ThumbsDown } from 'lucide-react';

interface Props {
  item: Item;
  store: UseStore;
  onClose: () => void;
  onNotify: (message: string) => void;
  ownerEmail?: string;
}

export default function ClaimReviewModal({ item, store, onClose, onNotify, ownerEmail }: Props) {
  const claims = store.claims.filter((c) => c.itemId === item.id);
  const [form, setForm] = useState({ name: '', contact: '', reason: '' });
  const [error, setError] = useState('');
  const [lostChoice, setLostChoice] = useState('');
  const openLostItems = store.items.filter((i) => i.type === 'lost' && i.status !== 'resolved');

  const submitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.reason.trim()) {
      setError('Please fill in your name, contact, and reason.');
      return;
    }
    if (openLostItems.length > 0 && !lostChoice) {
      setError('Please pick which lost report this claim belongs to.');
      return;
    }
    store.addClaim({
      itemId: item.id,
      lostItemId: lostChoice,
      claimantName: form.name.trim(),
      claimantContact: form.contact.trim(),
      reason: form.reason.trim(),
    }, ownerEmail);
    onNotify(`Claim submitted for "${item.name}". The reporter will review it.`);
    setForm({ name: '', contact: '', reason: '' });
    setLostChoice('');
    setError('');
  };

  const decide = (claim: Claim, status: Claim['status']) => {
    store.setClaimStatus(claim.id, status);
    onNotify(
      status === 'approved'
        ? `Claim approved. After the handover, mark the item as recovered.`
        : status === 'recovered'
          ? `"${item.name}" has been marked as recovered.`
          : `Claim ${status}.`
    );
  };

  const input = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-navy-900/50 p-4 sm:items-center" onClick={onClose}>
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-navy-900">{item.name}</h3>
            <p className="text-xs text-slate-500">{item.category} · {item.location}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-navy-900" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {claims.length > 0 && (
          <div className="mt-5">
            <h4 className="text-sm font-semibold text-navy-900">Claims to review</h4>
            <div className="mt-3 space-y-3">
              {claims.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-navy-900">{c.claimantName}</p>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.reason}</p>
                  <p className="mt-2 text-xs text-slate-400">{c.claimantContact}</p>
                  {c.status === 'pending' && (
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => decide(c, 'approved')}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        <ThumbsDown size={13} className="hidden" />
                        Approve
                      </button>
                      <button
                        onClick={() => decide(c, 'rejected')}
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  {c.status === 'approved' && item.status !== 'resolved' && (
                    <button
                      onClick={() => decide(c, 'recovered')}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <PackageCheck size={13} /> Mark as Recovered
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {item.status === 'open' && (
          <form onSubmit={submitClaim} className="mt-6 border-t border-slate-100 pt-5">
            <h4 className="text-sm font-semibold text-navy-900">Submit a claim</h4>
            <p className="mt-1 text-xs text-slate-500">Explain why this item belongs to you. The reporter decides.</p>
            <div className="mt-3 space-y-3">
              <input className={input} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className={input} placeholder="Your email or phone" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
              {openLostItems.length > 0 && (
                <select
                  className={input}
                  value={lostChoice}
                  onChange={(e) => setLostChoice(e.target.value)}
                >
                  <option value="">Which lost report is yours?</option>
                  {openLostItems.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.location}
                    </option>
                  ))}
                </select>
              )}
              <textarea className={`${input} min-h-20 resize-y`} placeholder="Why does this item belong to you? Mention details only the owner would know." value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
              {error && <p className="text-xs text-red-600">{error}</p>}
              <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                Submit Claim
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
