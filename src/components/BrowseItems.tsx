import { useMemo, useState } from 'react';
import type { Item } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import { ItemCard } from './shared';
import { Search, SearchX } from 'lucide-react';

interface Props {
  items: Item[];
  onReviewClaims: (item: Item) => void;
}

export default function BrowseItems({ items, onReviewClaims }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState<'all' | 'lost' | 'found'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((i) => (typeFilter === 'all' ? true : i.type === typeFilter))
      .filter((i) => (category === 'All' ? true : i.category === category))
      .filter((i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [items, query, category, typeFilter]);

  const tab = (value: 'all' | 'lost' | 'found', label: string) => (
    <button
      key={value}
      onClick={() => setTypeFilter(value)}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
        typeFilter === value ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl font-bold text-navy-900">Browse items</h2>
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1.5 lg:w-auto">
          {tab('all', 'All')}
          {tab('lost', 'Lost')}
          {tab('found', 'Found')}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or description…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 py-16 text-center">
          <SearchX size={28} className="text-slate-400" />
          <p className="text-sm font-medium text-slate-500">No items match your search or filters.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} onReviewClaims={onReviewClaims} />
          ))}
        </div>
      )}
    </div>
  );
}
