export type OneWordErrorCode =
  | 'empty'
  | 'multiple_words'
  | 'too_long'
  | 'invalid_chars'
  | 'url_forbidden'
  | 'numbers_only';

export interface OneWordValidationOptions {
  allowHyphen?: boolean;
  allowApostrophe?: boolean;
  accentFold?: boolean;
  maxLength?: number;
}

export interface OneWordValidationResult {
  valid: boolean;
  normalized: string;
  error?: OneWordErrorCode;
}

const DEFAULT_MAX_LENGTH = 40;
const LEADING_TRAILING_PUNCT = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
const URL_PATTERN = /^(https?:\/\/|www\.)|\.(com|org|net|io|co|es|app)\b/i;
const NUMBERS_ONLY_PATTERN = /^\d+$/;

/**
 * Normalizes a single word consistently (Unicode NFC, trimmed, lowercased).
 * Optional accent folding only when editorially safe for a question.
 */
export function normalizeWord(raw: string, accentFold = false): string {
  let out = raw.normalize('NFC').trim().replace(LEADING_TRAILING_PUNCT, '').toLowerCase();
  if (accentFold) {
    out = out.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  }
  return out;
}

/**
 * Client-side structural validation mirroring the server one-word contract.
 * NOTE: Client validation is UX only. The server/Edge Function is authoritative.
 */
export function validateOneWord(
  raw: string,
  options: OneWordValidationOptions = {}
): OneWordValidationResult {
  const maxLength = options.maxLength ?? DEFAULT_MAX_LENGTH;
  const trimmed = raw.normalize('NFC').trim();

  if (!trimmed) {
    return { valid: false, normalized: '', error: 'empty' };
  }

  if (URL_PATTERN.test(trimmed)) {
    return { valid: false, normalized: '', error: 'url_forbidden' };
  }

  // Reject any internal whitespace or common list separators
  if (/[\s,;/|\\+&]/.test(trimmed)) {
    return { valid: false, normalized: '', error: 'multiple_words' };
  }

  const cleaned = trimmed.replace(LEADING_TRAILING_PUNCT, '');
  if (!cleaned) {
    return { valid: false, normalized: '', error: 'invalid_chars' };
  }

  if (cleaned.length > maxLength || new TextEncoder().encode(cleaned).length > 60) {
    return { valid: false, normalized: '', error: 'too_long' };
  }

  if (NUMBERS_ONLY_PATTERN.test(cleaned)) {
    return { valid: false, normalized: '', error: 'numbers_only' };
  }

  // Build allowed character regex based on question rules
  const allowedExtras = [
    options.allowHyphen ? '-' : '',
    options.allowApostrophe ? "'’" : '',
  ].join('');
  const tokenPattern = new RegExp(`^[\\p{L}\\p{N}${allowedExtras}]+$`, 'u');

  if (!tokenPattern.test(cleaned)) {
    return { valid: false, normalized: '', error: 'invalid_chars' };
  }

  // Disallow repeated separators like "--" or "''"
  if (/--+|''+|’’+/.test(cleaned)) {
    return { valid: false, normalized: '', error: 'invalid_chars' };
  }

  return {
    valid: true,
    normalized: normalizeWord(cleaned, options.accentFold ?? false),
  };
}
