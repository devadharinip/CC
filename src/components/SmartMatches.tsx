import { useState } from 'react';
import type { Item, Match } from '@/lib/types';
import { Sparkles, AlertTriangle, X } from 'lucide-react';

interface Props {
  matches: Match[];
  items: Item[];
  onClaim: (foundItem: Item, lostItem: Item) => void;
}

export default function SmartMatches({ matches, items, onClaim }: Props) {
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);

  const isResolved = (m: Match) =>
    m.found.status === 'resolved' || m.lost.status === 'resolved' || items.some((i) => i.id === m.found.id && i.status === 'claimed');
  const visible = matches.filter((m) => !isResolved(m));

  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <Sparkles size={20} />
        </span>
        <div>
          <h2 className="text-xl font-bold text-navy-900">Smart Matches</h2>
          <p className="text-sm text-slate-500">Lost reports paired with found reports automatically.</p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <p className="text-sm text-navy-900 leading-relaxed">
          A match score is only a suggestion, not proof of ownership. Always verify details with the other student and
          review the claim before handing anything over.
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 py-16 text-center">
          <Sparkles size={28} className="text-slate-400" />
          <p className="text-sm font-medium text-slate-500">
            No potential matches right now. New matches appear automatically as reports come in.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {visible.map((m) => (
            <div
              key={`${m.lost.id}-${m.found.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0">
                    <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                      <circle
                        cx="18" cy="18" r="15.5" fill="none" stroke="#2563eb" strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${(m.score / 100) * 97.4} 97.4`}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-navy-900">
                      {m.score}%
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900">{m.lost.name}</p>
                    <p className="text-sm text-slate-500">matches found report</p>
                    <p className="font-semibold text-navy-900">{m.found.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveMatch(m)}
                  className="shrink-0 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Initiate Claim
                </button>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {m.reasons.map((r) => (
                  <li
                    key={r.label}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {r.label} · +{r.points}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {activeMatch && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-navy-900/50 p-4 sm:items-center"
          onClick={() => setActiveMatch(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-navy-900">Initiate claim</h3>
              <button
                onClick={() => setActiveMatch(null)}
                className="text-slate-400 hover:text-navy-900"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              This will open a claim from your lost report
              <span className="font-semibold text-navy-900"> "{activeMatch.lost.name}" </span>
              against the found item
              <span className="font-semibold text-navy-900"> "{activeMatch.found.name}"</span>. The reporter will review it.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setActiveMatch(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onClaim(activeMatch.found, activeMatch.lost);
                  setActiveMatch(null);
                }}
                className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
