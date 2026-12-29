import { describe, expect, it } from 'vitest';
import { checkWordSemantically, looksLikeGibberish } from '../semanticCheck';

describe('semanticCheck', () => {
  it('detects obvious keyboard-mashing and repeated characters', () => {
    expect(looksLikeGibberish('asdfgh')).toBe(true);
    expect(looksLikeGibberish('qqqq')).toBe(true);
    expect(looksLikeGibberish('bcdfgh')).toBe(true);
    expect(looksLikeGibberish('a')).toBe(true);
  });

  it('accepts valid real words in English and Spanish', () => {
    expect(checkWordSemantically('guitar', 'music').isValid).toBe(true);
    expect(checkWordSemantically('árbol', 'animals-nature').isValid).toBe(true);
    expect(checkWordSemantically('baobab', 'animals-nature').isValid).toBe(true);
  });

  it('rejects empty and gibberish inputs with clear reasons', () => {
    expect(checkWordSemantically('')).toEqual({ isValid: false, reason: 'skipped' });
    expect(checkWordSemantically('zxcvbn')).toEqual({ isValid: false, reason: 'gibberish' });
  });
});
