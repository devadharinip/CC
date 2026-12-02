import type { Item, Claim } from '@/lib/types';
import type { UseStore } from '@/lib/store';
import { ItemCard, TypeBadge, StatusBadge } from './shared';
import { Search, PackagePlus, ClipboardList, HelpCircle, MessageSquareText, SearchCheck, PackageCheck, TrendingUp } from 'lucide-react';

interface Props {
  items: Item[];
  claims: Claim[];
  store: UseStore;
  onReviewClaims: (item: Item) => void;
}

export default function Dashboard({ items, claims, store, onReviewClaims }: Props) {
  const lost = items.filter((i) => i.type === 'lost');
  const found = items.filter((i) => i.type === 'found');
  const recovered = items.filter((i) => i.status === 'resolved');

  const stats = [
    { label: 'Lost Items', value: lost.length, icon: Search, cls: 'text-red-500' },
    { label: 'Found Items', value: found.length, icon: PackagePlus, cls: 'text-blue-600' },
    { label: 'Recovered', value: recovered.length, icon: PackageCheck, cls: 'text-emerald-500' },
    { label: 'Pending Claims', value: claims.filter((c) => c.status === 'pending').length, icon: ClipboardList, cls: 'text-amber-500' },
  ];

  const steps = [
    { icon: Search, title: 'Report', text: 'A student reports a lost item; another reports one they found.' },
    { icon: SearchCheck, title: 'Match', text: 'Smart Matches compares reports and suggests likely pairs with a score.' },
    { icon: MessageSquareText, title: 'Claim', text: 'The owner submits a claim explaining why the item is theirs.' },
    { icon: PackageCheck, title: 'Recover', text: 'The reporter approves the claim and hands the item back.' },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Welcome to CampusConnect</h1>
          <p className="mt-1 text-sm text-slate-500">
            The central place to report, match, and recover lost belongings on campus.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => store.setTab('report', 'lost')}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Search size={16} /> Report Lost
          </button>
          <button
            onClick={() => store.setTab('report', 'found')}
            className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            <PackagePlus size={16} /> Report Found
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 ${s.cls}`}>
              <s.icon size={18} />
            </div>
            <p className="mt-3 text-3xl font-bold text-navy-900">{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-navy-900">Recently reported</h2>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <TrendingUp size={12} /> live
            </span>
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {items.slice(0, 4).map((item) => (
              <ItemCard key={item.id} item={item} onReviewClaims={onReviewClaims} />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm h-fit">
          <div className="flex items-center gap-2">
            <HelpCircle size={18} className="text-blue-600" />
            <h2 className="font-bold text-navy-900">How CampusConnect works</h2>
          </div>
          <ol className="mt-4 space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <s.icon size={15} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{i + 1}. {s.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
