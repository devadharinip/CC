import { useCallback, useEffect, useState } from 'react';

// PROTOTYPE AUTHENTICATION: accounts and sessions live in this browser's
// LocalStorage only. Passwords are hashed, but this is NOT production-grade
// authentication and must never be used with real student credentials.

const ACCOUNT_KEY = 'campusconnect.accounts.v1';
const SESSION_KEY = 'campusconnect.session.v1';

export interface Account {
  fullName: string;
  email: string;
  passwordHash: string;
  createdAt: number;
}

export interface SessionUser {
  fullName: string;
  email: string;
}

export type AuthResult = { ok: true; error?: undefined } | { ok: false; error: string };

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // corrupted storage; fall back below
  }
  return fallback;
}

function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage blocked; session will not persist but app stays usable
  }
}

async function hashPassword(email: string, password: string): Promise<string> {
  const payload = `campusconnect:${email.toLowerCase()}:${password}`;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    let h = 5381;
    for (let i = 0; i < payload.length; i++) h = ((h << 5) + h + payload.charCodeAt(i)) | 0;
    return `fb-${(h >>> 0).toString(16)}`;
  }
}

export function useAuth() {
  const [user, setUser] = useState<SessionUser | null>(() => load(SESSION_KEY, null));

  useEffect(() => save(SESSION_KEY, user), [user]);

  const register = useCallback(
    async (fullName: string, email: string, password: string): Promise<AuthResult> => {
      const normalized = email.trim().toLowerCase();
      const accounts = load<Account[]>(ACCOUNT_KEY, []);
      if (accounts.some((a) => a.email === normalized)) {
        return { ok: false, error: 'An account with this email already exists. Try signing in instead.' };
      }
      const passwordHash = await hashPassword(normalized, password);
      const account: Account = {
        fullName: fullName.trim(),
        email: normalized,
        passwordHash,
        createdAt: Date.now(),
      };
      save(ACCOUNT_KEY, [...accounts, account]);
      setUser({ fullName: account.fullName, email: normalized });
      return { ok: true };
    },
    []
  );

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const normalized = email.trim().toLowerCase();
    const accounts = load<Account[]>(ACCOUNT_KEY, []);
    const account = accounts.find((a) => a.email === normalized);
    if (!account) {
      return { ok: false, error: 'No account found with this email address.' };
    }
    const passwordHash = await hashPassword(normalized, password);
    if (passwordHash !== account.passwordHash) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    setUser({ fullName: account.fullName, email: normalized });
    return { ok: true };
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  return { user, register, signIn, signOut };
}
