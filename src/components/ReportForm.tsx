import { useState } from 'react';
import type { Category, Item, ItemType } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import type { UseStore } from '@/lib/store';
import { ShieldCheck, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { categoryIcons, TypeBadge } from './shared';

interface Props {
  initialType?: ItemType;
  onSubmitted: (message: string) => void;
  store: UseStore;
  ownerEmail?: string;
}

export default function ReportForm({ initialType = 'lost', onSubmitted, store, ownerEmail }: Props) {
  const [type, setType] = useState<ItemType>(initialType);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category | ''>('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Item name is required.';
    if (!category) errs.category = 'Please pick a category.';
    if (!description.trim()) errs.description = 'A short description helps others recognize the item.';
    if (!location.trim()) errs.location = 'Location is required.';
    if (!date) errs.date = 'Date is required.';
    if (!contact.trim()) errs.contact = 'Contact information is required.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    store.addItem({ type, name: name.trim(), category: category as Category, description: description.trim(), location: location.trim(), date, contact: contact.trim() }, ownerEmail);
    onSubmitted(`Your ${type} report for "${name.trim()}" has been saved.`);
    setName('');
    setCategory('');
    setDescription('');
    setLocation('');
    setDate(new Date().toISOString().slice(0, 10));
    setContact('');
    setErrors({});
  };

  const field = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';
  const label = 'mb-1.5 block text-sm font-semibold text-navy-900';
  const err = 'mt-1 text-xs text-red-600';

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-navy-900">Report an item</h2>
        <p className="mt-1 text-sm text-slate-500">
          Fill in the details below so the item can be matched and recovered quickly.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-slate-100 p-1.5">
          {(['lost', 'found'] as ItemType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                type === t ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              I {t === 'lost' ? 'lost' : 'found'} an item
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-6 space-y-5" noValidate>
          <div>
            <label className={label} htmlFor="item-name">Item name</label>
            <input id="item-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Black leather wallet" />
            {errors.name && <p className={err}>{errors.name}</p>}
          </div>

          <div>
            <label className={label} htmlFor="item-category">Category</label>
            <select id="item-category" className={field} value={category} onChange={(e) => setCategory(e.target.value as Category)}>
              <option value="">Select a category…</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.category && <p className={err}>{errors.category}</p>}
          </div>

          <div>
            <label className={label} htmlFor="item-desc">Description</label>
            <textarea id="item-desc" className={`${field} min-h-24 resize-y`} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Color, marks, contents, anything identifying…" />
            {errors.description && <p className={err}>{errors.description}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="item-loc">Location</label>
              <input id="item-loc" className={field} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Central Library, 2nd floor" />
              {errors.location && <p className={err}>{errors.location}</p>}
            </div>
            <div>
              <label className={label} htmlFor="item-date">Date</label>
              <input id="item-date" type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
              {errors.date && <p className={err}>{errors.date}</p>}
            </div>
          </div>

          <div>
            <label className={label} htmlFor="item-contact">Contact information</label>
            <input id="item-contact" className={field} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or phone number" />
            {errors.contact && <p className={err}>{errors.contact}</p>}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Send size={16} />
            Submit {type === 'lost' ? 'Lost' : 'Found'} Report
          </button>
        </form>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-blue-600" />
        <p className="text-sm text-navy-900 leading-relaxed">
          {type === 'lost'
            ? 'Tip: the more identifying details you list, the better Smart Matches can connect you with someone who found your item.'
            : 'Tip: leave identifiable details (card numbers, initials) out of the public description — verify them during the claim review instead.'}
        </p>
      </div>

      {store.items.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Recently reported</h3>
          <div className="mt-3 space-y-2">
            {store.items.slice(0, 3).map((item: Item) => {
              const Icon: LucideIcon = categoryIcons[item.category];
              return (
                <div key={item.id} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <Icon size={18} className="text-navy-700 shrink-0" />
                  <span className="flex-1 truncate text-sm font-medium text-navy-900">{item.name}</span>
                  <TypeBadge type={item.type} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
