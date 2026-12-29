import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Copy, MessageCircle, Share2, Trophy } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  buildShareText,
  copyToClipboard,
  getWhatsAppShareUrl,
  triggerNativeShare,
} from '../lib/share';
import {
  getLeaderboard,
  getOrCreateProfile,
  getSession,
} from '../services/gameService';
import type { UserProfile } from '../types/game';

const TIER_STYLES = {
  invalid: 'bg-cream-200 border-cream-300 text-clay-500',
  common: 'bg-cream-100 border-cream-300 text-clay-700',
  mid: 'bg-skycraft-100 border-skycraft-300 text-skycraft-600',
  uncommon: 'bg-ochre-100 border-ochre-300 text-ochre-600',
  rare: 'bg-moss-100 border-moss-300 text-moss-700',
};

export function ResultsPage() {
  const { instanceId = '' } = useParams();
  const { t, interfaceLocale, contentLocale } = useI18n();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [copied, setCopied] = useState(false);

  const session = useMemo(() => getSession(instanceId), [instanceId]);

  useEffect(() => {
    getOrCreateProfile(interfaceLocale, contentLocale).then(setProfile);
  }, [interfaceLocale, contentLocale]);

  const leaderboard = useMemo(
    () => (session ? getLeaderboard(session.instanceId, profile) : []),
    [session, profile]
  );

  if (!session) {
    return (
      <div className="clay-card p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t.common.errorTitle}</h1>
        <Link to="/" className="clay-btn-primary px-5 py-2.5">
          {t.home.playDaily}
        </Link>
      </div>
    );
  }

  const shareText = buildShareText(session, interfaceLocale, t);
  const waUrl = getWhatsAppShareUrl(shareText);

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleNativeShare = async () => {
    const res = await triggerNativeShare(session.challengeTitle[interfaceLocale], shareText);
    if (res === 'fallback') {
      await handleCopy();
    }
  };

  return (
    <div className="space-y-6">
      {/* Score Summary Card */}
      <section className="clay-card p-6 sm:p-8 text-center space-y-4 bg-gradient-to-b from-cream-50 to-ochre-100/40">
        <div className="flex justify-center">
          <span
            className={`clay-chip ${
              session.scoringStatus === 'finalized'
                ? 'bg-moss-100 border-moss-300 text-moss-700'
                : 'bg-ochre-100 border-ochre-300 text-ochre-600'
            }`}
          >
            {session.scoringStatus === 'finalized'
              ? t.common.officialBadge
              : t.common.provisionalBadge}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-clay-900">
          {session.challengeTitle[contentLocale]}
        </h1>

        {session.scoringStatus === 'pending' || typeof session.totalScore !== 'number' ? (
          <div className="space-y-2 py-3">
            <p className="text-lg font-bold text-clay-800">{t.results.pendingTitle}</p>
            <p className="text-sm font-medium text-clay-600 max-w-md mx-auto">
              {t.results.pendingBody}
            </p>
          </div>
        ) : (
          <div className="py-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-clay-500">
              {t.results.totalScore}
            </p>
            <div className="mt-1 flex items-baseline justify-center gap-1.5">
              <span className="font-display text-5xl sm:text-6xl font-bold text-clay-900">
                {session.totalScore}
              </span>
              <span className="text-lg font-bold text-clay-500">{t.results.outOf}</span>
            </div>
            {session.scoringStatus === 'provisional' && (
              <p className="mt-2 text-xs font-semibold text-ochre-600 max-w-md mx-auto">
                {t.results.provisionalNote}
              </p>
            )}
          </div>
        )}

        {/* Share Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-btn-primary px-5 py-3 text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {t.results.whatsappButton}
          </a>
          <button type="button" onClick={handleNativeShare} className="clay-btn-secondary px-4 py-3 text-sm">
            <Share2 className="w-4 h-4" aria-hidden="true" />
            {t.results.shareButton}
          </button>
          <button type="button" onClick={handleCopy} className="clay-btn-secondary px-4 py-3 text-sm">
            {copied ? (
              <>
                <Check className="w-4 h-4 text-moss-600" aria-hidden="true" />
                {t.common.copied}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                {t.results.copySummary}
              </>
            )}
          </button>
        </div>
      </section>

      {/* Breakdown */}
      {session.results && session.results.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-clay-900">{t.results.breakdownTitle}</h2>
          <div className="space-y-2.5">
            {session.results.map((item, idx) => (
              <div key={item.questionId} className="clay-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-extrabold text-clay-500">
                    #{idx + 1} · {item.prompt[contentLocale]}
                  </p>
                  <p className="text-lg font-bold text-clay-900 break-words">{item.rawWord}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`clay-chip ${TIER_STYLES[item.rarityTier]}`}>
                    {t.results.tiers[item.rarityTier]}
                  </span>
                  <span className="font-display text-xl font-bold text-clay-900 w-12 text-right">
                    {item.points}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Leaderboard */}
      <section className="clay-card p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-ochre-500" aria-hidden="true" />
          <h2 className="text-xl font-bold text-clay-900">{t.results.leaderboardTitle}</h2>
        </div>
        <div className="divide-y divide-cream-200">
          {leaderboard.map((entry) => (
            <div
              key={entry.userId}
              className={`py-2.5 flex items-center justify-between gap-3 ${
                entry.isCurrentUser ? 'font-extrabold text-moss-700' : 'text-clay-800'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 text-sm font-mono font-bold text-clay-500">
                  #{entry.rank}
                </span>
                <span className="truncate font-bold">
                  {entry.username}
                  {entry.isCurrentUser && (
                    <span className="ml-2 clay-chip bg-moss-100 border-moss-300 text-moss-700 py-0.5 px-2 text-[10px]">
                      {t.results.youBadge}
                    </span>
                  )}
                </span>
              </div>
              <span className="font-display text-lg font-bold">{entry.totalScore}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center pt-2">
        <Link to="/explore" className="clay-btn-secondary px-6 py-3">
          {t.results.playAnother}
        </Link>
      </div>
    </div>
  );
}
