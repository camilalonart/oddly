export interface RarityScoreOutput {
  points: number;
  rarityRatio: number;
  isProvisional: boolean;
  tier: 'invalid' | 'common' | 'mid' | 'uncommon' | 'rare';
}

export const RARITY_FORMULA_VERSION = 'log-rarity-v1';
export const MIN_SAMPLE_FOR_FINAL = 5;
export const VALID_FLOOR_POINTS = 20;
export const MAX_POINTS = 100;
export const PROVISIONAL_MAX_POINTS = 60;

/**
 * Deterministic Log-Rarity scoring formula (0–100 pts per question).
 * - Invalid answers earn 0 pts and are excluded from validTotal (N).
 * - Equivalent normalized groups share the exact same count (c) and score.
 * - Order of submission never affects points.
 * - When validTotal < MIN_SAMPLE_FOR_FINAL, results are marked provisional and capped.
 */
export function calculateRarityScore(
  groupCount: number,
  validTotal: number,
  isValid: boolean
): RarityScoreOutput {
  if (!isValid || groupCount <= 0 || validTotal <= 0) {
    return { points: 0, rarityRatio: 0, isProvisional: validTotal < MIN_SAMPLE_FOR_FINAL, tier: 'invalid' };
  }

  const c = Math.min(groupCount, validTotal);
  const n = validTotal;
  const isProvisional = n < MIN_SAMPLE_FOR_FINAL;

  if (n === 1) {
    return { points: 50, rarityRatio: 0.5, isProvisional: true, tier: 'mid' };
  }

  const rarityRatio = Math.log(n / c) / Math.log(n);
  const rawPoints = Math.round(VALID_FLOOR_POINTS + (MAX_POINTS - VALID_FLOOR_POINTS) * rarityRatio);
  const points = isProvisional
    ? Math.min(rawPoints, PROVISIONAL_MAX_POINTS)
    : Math.max(VALID_FLOOR_POINTS, Math.min(MAX_POINTS, rawPoints));

  const share = c / n;
  const tier: RarityScoreOutput['tier'] =
    share <= 0.08 ? 'rare' : share <= 0.2 ? 'uncommon' : share <= 0.45 ? 'mid' : 'common';

  return { points, rarityRatio, isProvisional, tier };
}
