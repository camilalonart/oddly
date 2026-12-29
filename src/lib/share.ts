import type { Translations } from '../i18n/translations';
import type { ChallengeSession, Locale } from '../types/game';

const DEFAULT_PUBLIC_URL = 'https://www.camilalonart.com/games/oddly/';

export function getPublicShareUrl(): string {
  const configured = import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined;
  return configured && configured.startsWith('http') ? configured : DEFAULT_PUBLIC_URL;
}

export function buildShareText(session: ChallengeSession, locale: Locale, t: Translations): string {
  const header = t.share.whatsappHeader(session.challengeTitle[locale], session.editionDate);
  const scoreLine =
    session.scoringStatus === 'pending' || typeof session.totalScore !== 'number'
      ? t.share.pendingLine
      : t.share.scoreLine(session.totalScore, 1000, session.scoringStatus === 'provisional');

  const dots =
    session.results && session.results.length > 0
      ? session.results
          .map((r) =>
            r.rarityTier === 'rare'
              ? '◆'
              : r.rarityTier === 'uncommon'
                ? '●'
                : r.rarityTier === 'mid'
                  ? '◐'
                  : r.rarityTier === 'common'
                    ? '○'
                    : '×'
          )
          .join(' ')
      : '';

  const lines = [header, scoreLine];
  if (dots) lines.push(dots);
  lines.push(`${t.share.ctaLine} ${getPublicShareUrl()}`);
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
