import type { ChallengeSession, Locale, QuestionResult } from '../types/game';

const DEFAULT_PUBLIC_URL = 'https://www.camilalonart.com/games/oddly/';

export function getPublicShareUrl(): string {
  const configured = import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined;
  return configured && configured.startsWith('http') ? configured : DEFAULT_PUBLIC_URL;
}

export interface RarityBreakdownCounts {
  rare: number;
  uncommon: number;
  mid: number;
  common: number;
  invalid: number;
}

export function countRarityTiers(results: QuestionResult[] = []): RarityBreakdownCounts {
  return results.reduce<RarityBreakdownCounts>(
    (acc, r) => {
      acc[r.rarityTier] = (acc[r.rarityTier] ?? 0) + 1;
      return acc;
    },
    { rare: 0, uncommon: 0, mid: 0, common: 0, invalid: 0 }
  );
}

const TIER_EMOJI: Record<QuestionResult['rarityTier'], string> = {
  rare: '💎',
  uncommon: '✨',
  mid: '🍃',
  common: '☁️',
  invalid: '🪨',
};

/**
 * Clean, super readable, emoji-rich WhatsApp & Web Share text with score, altitude, and rarity counts.
 */
export function buildShareText(session: ChallengeSession, locale: Locale): string {
  const title = session.challengeTitle[locale];
  const datePart = session.editionDate ? ` (${session.editionDate})` : '';
  const score =
    typeof session.totalScore === 'number'
      ? session.totalScore
      : (session.results ?? []).reduce((sum, r) => sum + r.points, 0);
  const altitude = score * 10;
  const counts = countRarityTiers(session.results);

  const emojiRow =
    session.results && session.results.length > 0
      ? session.results.map((r) => TIER_EMOJI[r.rarityTier]).join('')
      : '';

  if (locale === 'es') {
    const lines = [
      `🎈 *Oddly* — ${title}${datePart}`,
      `🏆 *${score} / 1000 pts* · ☁️ ${altitude.toLocaleString()}m`,
      '',
    ];
    if (emojiRow) lines.push(emojiRow, '');
    lines.push(
      `💎 Joyas raras: ${counts.rare}`,
      `✨ Poco comunes: ${counts.uncommon}`,
      `🍃 Sólidas: ${counts.mid}`,
      `☁️ Comunes: ${counts.common}`
    );
    if (counts.invalid > 0) lines.push(`🪨 Saltadas/inválidas: ${counts.invalid}`);
    lines.push('', `¿Qué tan alto llegas tú?`, getPublicShareUrl());
    return lines.join('\n');
  }

  const lines = [
    `🎈 *Oddly* — ${title}${datePart}`,
    `🏆 *${score} / 1000 pts* · ☁️ ${altitude.toLocaleString()}m`,
    '',
  ];
  if (emojiRow) lines.push(emojiRow, '');
  lines.push(
    `💎 Odd Gems: ${counts.rare}`,
    `✨ Uncommon: ${counts.uncommon}`,
    `🍃 Solid: ${counts.mid}`,
    `☁️ Common: ${counts.common}`
  );
  if (counts.invalid > 0) lines.push(`🪨 Skipped/invalid: ${counts.invalid}`);
  lines.push('', `How high can you climb?`, getPublicShareUrl());
  return lines.join('\n');
}

export function getWhatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function triggerNativeShare(title: string, text: string): Promise<'shared' | 'fallback'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url: getPublicShareUrl() });
      return 'shared';
    } catch {
      return 'fallback';
    }
  }
  return 'fallback';
}
