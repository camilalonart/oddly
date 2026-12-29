import { describe, expect, it } from 'vitest';
import { normalizeWord, validateOneWord } from '../oneWord';

describe('validateOneWord', () => {
  it('accepts a clean English or Spanish single word', () => {
    expect(validateOneWord('Forest')).toEqual({ valid: true, normalized: 'forest' });
    expect(validateOneWord('  Árbol! ')).toEqual({ valid: true, normalized: 'árbol' });
  });

  it('rejects empty, multiple words, lists, URLs, and numbers-only input', () => {
    expect(validateOneWord('   ').error).toBe('empty');
    expect(validateOneWord('oak tree').error).toBe('multiple_words');
    expect(validateOneWord('oak,maple').error).toBe('multiple_words');
    expect(validateOneWord('https://example.com').error).toBe('url_forbidden');
    expect(validateOneWord('12345').error).toBe('numbers_only');
  });

  it('respects hyphen and apostrophe options', () => {
    expect(validateOneWord('ice-cream').valid).toBe(false);
    expect(validateOneWord('ice-cream', { allowHyphen: true })).toEqual({
      valid: true,
      normalized: 'ice-cream',
    });
    expect(validateOneWord("o'clock", { allowApostrophe: true }).valid).toBe(true);
    expect(validateOneWord('double--dash', { allowHyphen: true }).error).toBe('invalid_chars');
  });

  it('supports optional accent folding without changing default behavior', () => {
    expect(normalizeWord('Café', false)).toBe('café');
    expect(normalizeWord('Café', true)).toBe('cafe');
  });
});
