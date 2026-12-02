export type ItemStatus = 'open' | 'claimed' | 'resolved';
export type ItemType = 'lost' | 'found';
export type ClaimStatus = 'pending' | 'approved' | 'rejected' | 'recovered';

export const CATEGORIES = [
  'Electronics',
  'ID Cards',
  'Books',
  'Wallets',
  'Accessories',
  'Other',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Item {
  id: string;
  type: ItemType;
  name: string;
  category: Category;
  description: string;
  location: string;
  date: string; // yyyy-mm-dd
  contact: string;
  status: ItemStatus;
  createdAt: number;
  ownerEmail?: string; // set for reports created by a signed-in student
}

export interface Claim {
  id: string;
  itemId: string; // the found item being claimed
  lostItemId: string; // the lost report backing the claim
  claimantName: string;
  claimantContact: string;
  reason: string;
  status: ClaimStatus;
  createdAt: number;
  ownerEmail?: string; // account that submitted the claim
}

export interface MatchReason {
  label: string;
  points: number;
}

export interface Match {
  lost: Item;
  found: Item;
  score: number;
  reasons: MatchReason[];
}
