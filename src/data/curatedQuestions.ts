import type { LocalizedText, PublicQuestion } from '../types/game';
import { CURATED_PART_A } from './curatedPartA';
import { CURATED_PART_B } from './curatedPartB';

export const CURATED_QUESTIONS: Record<string, LocalizedText[]> = {
  ...CURATED_PART_A,
  ...CURATED_PART_B,
};

/**
 * Returns 10 real, hand-crafted, objective bilingual questions for any category.
 */
export function getCuratedCategoryQuestions(categorySlug: string, subcategorySlug?: string): PublicQuestion[] {
  const pool = CURATED_QUESTIONS[categorySlug] ?? CURATED_QUESTIONS['animals-nature'];
  const selected = pool.slice(0, 10);
  return selected.map((prompt, idx) => ({
    id: `cq-${categorySlug}-${subcategorySlug ?? 'all'}-${idx + 1}`,
    position: idx + 1,
    categorySlug,
    subcategorySlug,
    archetype: 'general_knowledge',
    prompt,
    timeLimitSec: 25,
  }));
}
