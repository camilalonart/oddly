// Quick CLI simulator for Oddly's log-rarity-v1 scoring formula.
// Usage: node scripts/simulate-rarity.mjs

const scenarios = [
  { label: 'Solo player (N=1)', c: 1, n: 1 },
  { label: 'Early launch (N=3, unique)', c: 1, n: 3 },
  { label: 'Small group (N=4, tied 2/4)', c: 2, n: 4 },
  { label: 'Unanimous (N=100, c=100)', c: 100, n: 100 },
  { label: 'Very common (N=100, c=40)', c: 40, n: 100 },
  { label: 'Common (N=100, c=25)', c: 25, n: 100 },
  { label: 'Mid (N=100, c=10)', c: 10, n: 100 },
  { label: 'Uncommon (N=100, c=3)', c: 3, n: 100 },
  { label: 'Unique valid (N=100, c=1)', c: 1, n: 100 },
  { label: 'Invalid answer (excluded from N)', c: 0, n: 100, invalid: true },
];

function score(c, n, invalid = false) {
  if (invalid || c <= 0 || n <= 0) return { points: 0, status: 'invalid' };
  const isProvisional = n < 5;
  if (n === 1) return { points: 50, status: 'provisional' };
  const rarity = Math.log(n / c) / Math.log(n);
  const raw = Math.round(20 + 80 * rarity);
  const points = isProvisional ? Math.min(raw, 60) : Math.max(20, Math.min(100, raw));
  return { points, status: isProvisional ? 'provisional' : 'official' };
}

console.log('Oddly log-rarity-v1 simulation\n');
for (const s of scenarios) {
  const res = score(s.c, s.n, s.invalid);
  console.log(`${s.label.padEnd(36)} -> ${String(res.points).padStart(3)} pts (${res.status})`);
}
