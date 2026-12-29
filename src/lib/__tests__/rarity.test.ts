import { describe, expect, it } from 'vitest';
import { calculateRarityScore, PROVISIONAL_MAX_POINTS } from '../rarity';

describe('calculateRarityScore', () => {
  it('awards 0 for invalid or empty submissions', () => {
    expect(calculateRarityScore(0, 100, false).points).toBe(0);
    expect(calculateRarityScore(1, 100, false).tier).toBe('invalid');
  });

  it('rewards rare valid answers higher than common ones', () => {
    const common = calculateRarityScore(40, 100, true);
    const mid = calculateRarityScore(10, 100, true);
    const unique = calculateRarityScore(1, 100, true);

    expect(common.points).toBeLessThan(mid.points);
    expect(mid.points).toBeLessThan(unique.points);
    expect(unique.points).toBe(100);
    expect(calculateRarityScore(100, 100, true).points).toBe(20);
  });

  it('is strictly order-independent (identical counts yield identical scores)', () => {
    const a = calculateRarityScore(7, 50, true);
    const b = calculateRarityScore(7, 50, true);
    expect(a).toEqual(b);
  });

  it('applies low-sample provisional cap when N < 5', () => {
    const solo = calculateRarityScore(1, 1, true);
    expect(solo.isProvisional).toBe(true);
    expect(solo.points).toBeLessThanOrEqual(PROVISIONAL_MAX_POINTS);

    const small = calculateRarityScore(1, 4, true);
    expect(small.isProvisional).toBe(true);
    expect(small.points).toBeLessThanOrEqual(PROVISIONAL_MAX_POINTS);
  });
});
