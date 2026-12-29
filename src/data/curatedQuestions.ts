import type { LocalizedText, PublicQuestion } from '../types/game';
import { CURATED_PART_A } from './curatedPartA';
import { CURATED_PART_B } from './curatedPartB';
import { SUBCATEGORY_QUESTIONS } from './subcategoryQuestions';

export const CURATED_QUESTIONS: Record<string, LocalizedText[]> = {
  ...CURATED_PART_A,
  ...CURATED_PART_B,
};

/**
 * Returns 10 real, hand-crafted, objective bilingual questions.
 * Uses dedicated subcategory questions whenever available so Trees only asks about trees.
 */
export function getCuratedCategoryQuestions(categorySlug: string, subcategorySlug?: string): PublicQuestion[] {
  const subKey = subcategorySlug ? `${categorySlug}:${subcategorySlug}` : null;
  let pool: LocalizedText[] | undefined = subKey ? SUBCATEGORY_QUESTIONS[subKey] : undefined;

  // For a whole main category, pull directly from the union of its dedicated subcategories
  if (!pool && !subcategorySlug) {
    const prefix = `${categorySlug}:`;
    const combined = Object.entries(SUBCATEGORY_QUESTIONS)
      .filter(([k]) => k.startsWith(prefix))
      .flatMap(([, qs]) => qs);
    if (combined.length >= 10) {
      pool = combined;
    }
  }

  const finalPool = pool ?? CURATED_QUESTIONS[categorySlug] ?? CURATED_QUESTIONS['animals-nature'];
  const selected = [...finalPool].sort(() => Math.random() - 0.5).slice(0, 10);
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
