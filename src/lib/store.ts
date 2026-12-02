import { useCallback, useEffect, useState } from 'react';
import type { Claim, Item } from './types';
import { sampleClaims, sampleItems } from './sampleData';

const ITEM_KEY = 'campusconnect.items.v1';
const CLAIM_KEY = 'campusconnect.claims.v1';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // corrupted or unavailable storage; fall back below
  }
  return fallback;
}

function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked; keep app usable in memory
  }
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export type Tab = 'dashboard' | 'report' | 'browse' | 'matches';

export interface UseStore {
  items: Item[];
  claims: Claim[];
  tab: Tab;
  reportType: 'lost' | 'found';
  addItem: (data: Omit<Item, 'id' | 'status' | 'createdAt'>, ownerEmail?: string) => Item;
  addClaim: (
    data: {
      itemId: string;
      lostItemId: string;
      claimantName: string;
      claimantContact: string;
      reason: string;
    },
    ownerEmail?: string
  ) => Claim;
  setClaimStatus: (claimId: string, status: Claim['status']) => void;
  resetDemo: () => void;
  setTab: (tab: Tab, reportType?: 'lost' | 'found') => void;
}

export function useStore(): UseStore {
  const [items, setItems] = useState<Item[]>(() => load(ITEM_KEY, sampleItems()));
  const [claims, setClaims] = useState<Claim[]>(() => load(CLAIM_KEY, sampleClaims()));
  const [tab, setTabState] = useState<Tab>('dashboard');
  const [reportType, setReportType] = useState<'lost' | 'found'>('lost');

  const setTab = useCallback((t: Tab, type?: 'lost' | 'found') => {
    setTabState(t);
    if (type) setReportType(type);
  }, []);

  useEffect(() => save(ITEM_KEY, items), [items]);
  useEffect(() => save(CLAIM_KEY, claims), [claims]);

  const addItem = useCallback((data: Omit<Item, 'id' | 'status' | 'createdAt'>, ownerEmail?: string): Item => {
    const item: Item = {
      ...data,
      id: uid('itm'),
      status: 'open',
      createdAt: Date.now(),
      ownerEmail,
    };
    setItems((prev) => [item, ...prev]);
    return item;
  }, []);

  const addClaim = useCallback(
    (
      data: {
        itemId: string;
        lostItemId: string;
        claimantName: string;
        claimantContact: string;
        reason: string;
      },
      ownerEmail?: string
    ): Claim => {
      const claim: Claim = { ...data, id: uid('clm'), status: 'pending', createdAt: Date.now(), ownerEmail };
      setClaims((prev) => [claim, ...prev]);
      setItems((prev) =>
        prev.map((it) => (it.id === data.itemId && it.status === 'open' ? { ...it, status: 'claimed' } : it))
      );
      return claim;
    },
    []
  );

  const setClaimStatus = useCallback((claimId: string, status: Claim['status']) => {
    setClaims((prev) => prev.map((c) => (c.id === claimId ? { ...c, status } : c)));
    if (status === 'recovered') {
      setClaims((prev) => {
        const claim = prev.find((c) => c.id === claimId);
        if (claim) {
          setItems((its) =>
            its.map((it) =>
              it.id === claim.itemId || it.id === claim.lostItemId ? { ...it, status: 'resolved' } : it
            )
          );
        }
        return prev;
      });
    }
  }, []);

  const resetDemo = useCallback(() => {
    setItems(sampleItems());
    setClaims(sampleClaims());
  }, []);

  return { items, claims, tab, reportType, addItem, addClaim, setClaimStatus, resetDemo, setTab };
}
