import { describe, expect, it } from 'vitest';
import { getDemoChallenges } from '../../data/demoChallenges';
import { CATEGORIES, getSubcategoryBySlug } from '../../data/taxonomy';

describe('taxonomy & demo challenges', () => {
  it('defines exactly 16 permanent main categories', () => {
    expect(CATEGORIES).toHaveLength(16);
  });

  it('models Trees as a formal subcategory under Animals & Nature', () => {
    const trees = getSubcategoryBySlug('animals-nature', 'trees');
    expect(trees).toBeDefined();
    expect(trees?.name.en).toBe('Trees');
    expect(trees?.name.es).toBe('Árboles');
  });

  it('ensures every challenge has exactly 10 bilingual questions', () => {
    const challenges = getDemoChallenges();
    expect(challenges.length).toBeGreaterThanOrEqual(1);
    for (const ch of challenges) {
      expect(ch.questionCount).toBe(10);
      expect(ch.questions).toHaveLength(10);
      for (const q of ch.questions) {
        expect(q.prompt.en.length).toBeGreaterThan(5);
        expect(q.prompt.es.length).toBeGreaterThan(5);
      }
    }
  });
});
