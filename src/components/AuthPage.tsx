import { useState } from 'react';
import { GraduationCap, ShieldAlert, UserPlus, LogIn } from 'lucide-react';

interface Props {
  mode: 'signin' | 'register';
  onSwitch: (mode: 'signin' | 'register') => void;
  onRegister: (fullName: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onSignIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
}

const isStudentEmail = (email: string) => /.+@.+\..+/.test(email);

export default function AuthPage({ mode, onSwitch, onRegister, onSignIn }: Props) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const input = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';
  const label = 'mb-1.5 block text-sm font-semibold text-navy-900';
  const err = 'mt-1 text-xs text-red-600';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const errs: Record<string, string> = {};
    if (mode === 'register' && !fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email.trim()) errs.email = 'Email address is required.';
    else if (!isStudentEmail(email.trim())) errs.email = 'Please enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    else if (mode === 'register' && password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (mode === 'register' && confirm !== password) errs.confirm = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    const result =
      mode === 'register'
        ? await onRegister(fullName, email, password)
        : await onSignIn(email, password);
    setBusy(false);
    if (!result.ok) {
      setFormError(result.error ?? 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
            <GraduationCap size={26} />
          </span>
          <h1 className="text-2xl font-bold text-navy-900">CampusConnect</h1>
          <p className="text-sm text-slate-500">Smart Campus Lost &amp; Found</p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1.5">
            <button
              type="button"
              onClick={() => onSwitch('signin')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                mode === 'signin' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onSwitch('register')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                mode === 'register' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              Create Account
            </button>
          </div>

          <h2 className="mt-6 text-lg font-bold text-navy-900">
            {mode === 'register' ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {mode === 'register'
              ? 'Register once, then report and recover items across campus.'
              : 'Sign in to report items, view matches, and manage claims.'}
          </p>

          {formError && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <ShieldAlert size={16} className="mt-0.5 shrink-0 text-red-600" />
              <p className="text-sm text-red-700">{formError}</p>
            </div>
          )}

          <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
            {mode === 'register' && (
              <div>
                <label className={label} htmlFor="auth-name">Full name</label>
                <input id="auth-name" className={input} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Aarav Sharma" autoComplete="name" />
                {errors.fullName && <p className={err}>{errors.fullName}</p>}
              </div>
            )}

            <div>
              <label className={label} htmlFor="auth-email">Student email</label>
              <input id="auth-email" type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@college.edu" autoComplete="email" />
              {errors.email && <p className={err}>{errors.email}</p>}
            </div>

            <div>
              <label className={label} htmlFor="auth-password">Password</label>
              <input id="auth-password" type="password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === 'register' ? 'At least 6 characters' : 'Your password'} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} />
              {errors.password && <p className={err}>{errors.password}</p>}
            </div>

            {mode === 'register' && (
              <div>
                <label className={label} htmlFor="auth-confirm">Confirm password</label>
                <input id="auth-confirm" type="password" className={input} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat your password" autoComplete="new-password" />
                {errors.confirm && <p className={err}>{errors.confirm}</p>}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              {mode === 'register' ? <UserPlus size={16} /> : <LogIn size={16} />}
              {busy ? 'Please wait…' : mode === 'register' ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            {mode === 'register' ? (
              <>
                Already have an account?{' '}
                <button onClick={() => onSwitch('signin')} className="font-semibold text-blue-600 hover:text-blue-700">
                  Sign In
                </button>
              </>
            ) : (
              <>
                New to CampusConnect?{' '}
                <button onClick={() => onSwitch('register')} className="font-semibold text-blue-600 hover:text-blue-700">
                  Create Account
                </button>
              </>
            )}
          </p>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-400">
          Prototype note: accounts are stored only in this browser's local storage. This is a demo — not
          production-grade authentication — and real student credentials should never be used here.
        </p>
      </div>
    </div>
  );
}
