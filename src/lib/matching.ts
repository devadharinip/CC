import type { Item, Match, MatchReason } from './types';

function normalize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

const STOP_WORDS = new Set([
  'the', 'and', 'with', 'for', 'was', 'has', 'had', 'his', 'her', 'are', 'have',
  'from', 'that', 'this', 'into', 'near', 'outside', 'inside', 'left', 'some',
  'few', 'one', 'small', 'item', 'found', 'lost', 'black', 'white', 'blue',
]);

function nameSimilarity(a: string, b: string): number {
  const wa = normalize(a);
  const wb = normalize(b);
  if (wa.length === 0 || wb.length === 0) return 0;
  const waSet = new Set(wa);
  const shared = wb.filter((w) => waSet.has(w)).length;
  return shared / Math.max(wa.length, wb.length);
}

function locationSimilarity(a: string, b: string): number {
  const wa = normalize(a);
  const wb = normalize(b);
  if (wa.length === 0 || wb.length === 0) return 0;
  const waSet = new Set(wa);
  const shared = wb.filter((w) => waSet.has(w)).length;
  return shared / Math.max(2, Math.min(wa.length, wb.length));
}

function dateProximity(a: string, b: string): { ratio: number; days: number } {
  const days = Math.abs(new Date(a).getTime() - new Date(b).getTime()) / 86400000;
  if (days <= 1) return { ratio: 1, days: Math.round(days) };
  if (days <= 3) return { ratio: 0.7, days: Math.round(days) };
  if (days <= 7) return { ratio: 0.4, days: Math.round(days) };
  return { ratio: 0, days: Math.round(days) };
}

function descriptionOverlap(a: string, b: string): string[] {
  const wa = normalize(a);
  const wb = normalize(b);
  const waSet = new Set(wa);
  return [...new Set(wb.filter((w) => waSet.has(w)))].slice(0, 4);
}

export function findMatches(items: Item[]): Match[] {
  const lost = items.filter((i) => i.type === 'lost');
  const found = items.filter((i) => i.type === 'found');
  const matches: Match[] = [];

  for (const l of lost) {
    if (l.status === 'resolved') continue;
    for (const f of found) {
      if (f.status === 'resolved') continue;
      const reasons: MatchReason[] = [];
      let score = 0;

      const nameScore = nameSimilarity(l.name, f.name);
      if (nameScore > 0.15) {
        const pts = Math.round(nameScore * 35);
        score += pts;
        reasons.push({ label: 'Similar item names', points: pts });
      }

      if (l.category === f.category) {
        score += 20;
        reasons.push({ label: `Same category: ${l.category}`, points: 20 });
      }

      const locScore = locationSimilarity(l.location, f.location);
      if (locScore > 0.3) {
        const pts = Math.round(locScore * 20);
        score += pts;
        reasons.push({ label: 'Reported at the same location', points: pts });
      }

      const { ratio, days } = dateProximity(l.date, f.date);
      if (ratio > 0) {
        const pts = Math.round(ratio * 15);
        score += pts;
        reasons.push({
          label: days <= 1 ? 'Dates are 1 day apart or closer' : `Dates are about ${days} days apart`,
          points: pts,
        });
      }

      const keywords = descriptionOverlap(l.description, f.description);
      if (keywords.length >= 2) {
        const pts = Math.min(10, keywords.length * 3);
        score += pts;
        reasons.push({ label: `Shared details: ${keywords.join(', ')}`, points: pts });
      }

      if (score >= 40) {
        matches.push({ lost: l, found: f, score: Math.min(100, score), reasons });
      }
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}
