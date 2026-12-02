import { useMemo, useState } from 'react';
import { useStore } from '@/lib/store';
import { useAuth } from '@/lib/auth';
import { findMatches } from '@/lib/matching';
import Dashboard from '@/components/Dashboard';
import ReportForm from '@/components/ReportForm';
import BrowseItems from '@/components/BrowseItems';
import SmartMatches from '@/components/SmartMatches';
import ClaimReviewModal from '@/components/ClaimReviewModal';
import AuthPage from '@/components/AuthPage';
import { Toast } from '@/components/shared';
import { LayoutDashboard, PackagePlus, Search, Sparkles, RotateCcw, GraduationCap, LogOut, UserCircle } from 'lucide-react';
import type { Item } from '@/lib/types';

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'report', label: 'Report Item', icon: PackagePlus },
  { id: 'browse', label: 'Browse Items', icon: Search },
  { id: 'matches', label: 'Smart Matches', icon: Sparkles },
] as const;

type AuthMode = 'signin' | 'register';

export default function App() {
  const auth = useAuth();
  const store = useStore();
  const [reviewItem, setReviewItem] = useState<Item | null>(null);
  const [toast, setToast] = useState('');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const matches = useMemo(() => findMatches(store.items), [store.items]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 4000);
  };

  const openReview = (item: Item) => {
    if (item.type === 'found') setReviewItem(item);
  };

  if (!auth.user) {
    return (
      <AuthPage
        key={authMode}
        mode={authMode}
        onSwitch={setAuthMode}
        onRegister={auth.register}
        onSignIn={auth.signIn}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-navy-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap size={20} />
            </span>
            <div className="leading-tight">
              <p className="font-bold text-navy-900">CampusConnect</p>
              <p className="text-[11px] text-slate-500">Smart Campus Lost &amp; Found</p>
            </div>
          </div>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => store.setTab(n.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  store.tab === n.id ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-100 hover:text-navy-900'
                }`}
              >
                <n.icon size={16} />
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-navy-900 sm:flex">
              <UserCircle size={14} className="text-blue-600" />
              {auth.user.fullName}
            </span>
            <button
              onClick={() => {
                auth.signOut();
                setAuthMode('signin');
              }}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-navy-900"
              title="Sign out"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
            <button
              onClick={() => {
                store.resetDemo();
                notify('Demo data has been reset.');
              }}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-navy-900"
              title="Reset demo data"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>
          </div>
        </div>
        <nav className="flex items-center justify-around border-t border-slate-100 px-2 py-1.5 md:hidden">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => store.setTab(n.id)}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                store.tab === n.id ? 'text-blue-700' : 'text-slate-400'
              }`}
            >
              <n.icon size={18} />
              {n.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {store.tab === 'dashboard' && (
          <Dashboard items={store.items} claims={store.claims} store={store} onReviewClaims={openReview} />
        )}
        {store.tab === 'report' && (
          <ReportForm initialType={store.reportType} onSubmitted={notify} store={store} ownerEmail={auth.user.email} />
        )}
        {store.tab === 'browse' && <BrowseItems items={store.items} onReviewClaims={openReview} />}
        {store.tab === 'matches' && (
          <SmartMatches
            matches={matches}
            items={store.items}
            onClaim={(foundItem) => setReviewItem(foundItem)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        CampusConnect · Report → Match → Claim → Recover · Data is stored locally in your browser.
      </footer>

      {reviewItem && (
        <ClaimReviewModal
          item={reviewItem}
          store={store}
          onClose={() => setReviewItem(null)}
          onNotify={notify}
          ownerEmail={auth.user.email}
        />
      )}
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  );
}
