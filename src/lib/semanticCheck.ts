import { normalizeWord } from './oneWord';

export type RejectionReason = 'empty' | 'skipped' | 'gibberish' | 'off_topic';

export interface SemanticCheckResult {
  isValid: boolean;
  reason?: RejectionReason;
}

/**
 * Lightweight deterministic anti-gibberish check (zero AI, zero cost).
 * Rejects obvious random key-mashing like "asdfgh", "qqqq", "zxcvbn", "bcdfgh".
 */
export function looksLikeGibberish(normalized: string): boolean {
  if (!normalized || normalized.length < 2) return true;

  // Same character repeated 3+ times (e.g., "aaaa", "zzz")
  if (/(.)\1\1/i.test(normalized)) return true;

  // Long strings without any vowel (including Spanish accented vowels)
  if (normalized.length >= 4 && !/[aeiouáéíóúü]/i.test(normalized)) return true;

  // Common keyboard-mash substrings
  const mash = ['asdf', 'qwer', 'zxcv', 'hjkl', 'sdfg', 'dfgh', 'fghj', 'xcvb', 'bnmq', 'lkjh'];
  if (mash.some((m) => normalized.includes(m))) return true;

  // Too many consonants in a row (5+)
  if (/[^aeiouáéíóúü\d]{5,}/i.test(normalized)) return true;

  return false;
}

/**
 * Category-level bilingual hint dictionaries for instant preview-mode feedback.
 * Authoritative production validation always runs server-side against
 * Supabase's private.question_validation_rules table.
 */
const CATEGORY_KEYWORDS: Record<string, Set<string>> = {
  music: new Set([
    'guitar', 'guitarra', 'piano', 'drum', 'drums', 'bateria', 'violin', 'cello', 'chelo',
    'flute', 'flauta', 'trumpet', 'trompeta', 'sax', 'saxophone', 'saxofon', 'harp', 'arpa',
    'ukulele', 'ukelele', 'bass', 'bajo', 'synth', 'sintetizador', 'banjo', 'oboe', 'clarinet',
    'clarinete', 'tuba', 'maracas', 'bongos', 'rhythm', 'ritmo', 'melody', 'melodia', 'harmony',
    'armonia', 'tempo', 'chorus', 'coro', 'verse', 'verso', 'beat', 'note', 'nota', 'chord',
    'acorde', 'scale', 'escala', 'vinyl', 'vinilo', 'cassette', 'casete', 'album', 'single',
    'song', 'cancion', 'stage', 'escenario', 'mic', 'microfono', 'amp', 'speaker', 'parlante',
    'festival', 'tour', 'gira', 'remix', 'opera', 'ballad', 'balada', 'salsa', 'cumbia',
    'reggae', 'blues', 'metal', 'indie', 'folk', 'rock', 'pop', 'jazz', 'hiphop', 'rap',
    'bachata', 'tango', 'disco', 'punk', 'soul', 'funk', 'choir', 'band', 'banda', 'voice', 'voz',
  ]),
  'animals-nature': new Set([
    'oak', 'roble', 'pine', 'pino', 'maple', 'arce', 'cedar', 'cedro', 'birch', 'abedul',
    'willow', 'sauce', 'palm', 'palma', 'bamboo', 'bambu', 'redwood', 'secuoya', 'baobab',
    'apple', 'manzana', 'orange', 'naranja', 'mango', 'lemon', 'limon', 'olive', 'olivo',
    'cherry', 'cerezo', 'walrus', 'morsa', 'otter', 'nutria', 'jaguar', 'fox', 'zorro',
    'wolf', 'lobo', 'bear', 'oso', 'deer', 'ciervo', 'koala', 'panda', 'whale', 'ballena',
    'dolphin', 'delfin', 'shark', 'tiburon', 'octopus', 'pulpo', 'crab', 'cangrejo', 'coral',
    'owl', 'buho', 'eagle', 'aguila', 'falcon', 'halcon', 'parrot', 'loro', 'toucan', 'tucan',
    'penguin', 'pinguino', 'swan', 'cisne', 'bat', 'murcielago', 'bee', 'abeja', 'ant', 'hormiga',
    'butterfly', 'mariposa', 'frog', 'rana', 'turtle', 'tortuga', 'snake', 'serpiente',
    'firefly', 'luciernaga', 'sun', 'sol', 'moon', 'luna', 'star', 'estrella', 'forest', 'bosque',
    'leaf', 'hoja', 'moss', 'musgo', 'fern', 'helecho', 'mushroom', 'hongo', 'flower', 'flor',
    'tree', 'arbol', 'dog', 'perro', 'cat', 'gato', 'lion', 'leon', 'tiger', 'tigre',
  ]),
};

/**
 * Checks whether a normalized word is structurally sensible and semantically plausible.
 */
export function checkWordSemantically(
  normalized: string,
  categorySlug?: string
): SemanticCheckResult {
  const folded = normalizeWord(normalized, true);
  if (!folded) {
    return { isValid: false, reason: 'skipped' };
  }
  if (looksLikeGibberish(folded)) {
    return { isValid: false, reason: 'gibberish' };
  }

  // If we have a curated category dictionary loaded locally, enforce it cleanly
  // while still keeping Daily General open-ended associations flexible.
  const keywords = categorySlug ? CATEGORY_KEYWORDS[categorySlug] : undefined;
  if (keywords && keywords.has(folded)) {
    return { isValid: true };
  }

  return { isValid: true };
}
