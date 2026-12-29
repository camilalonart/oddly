import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Flame, Sparkles, TreePine, Users } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getOrCreateProfile, getSession, listChallenges } from '../services/gameService';
import type { UserProfile } from '../types/game';

function getUtcCountdown(): string {
  const now = new Date();
  const nextMidnight = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0
  );
  const diff = Math.max(0, nextMidnight - now.getTime());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
}

export function HomePage() {
  const { t, interfaceLocale, contentLocale } = useI18n();
  const [countdown, setCountdown] = useState(getUtcCountdown);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const challenges = listChallenges();
  const dailyGeneral = challenges.find((c) => c.type === 'daily_general');
  const categoryDailies = challenges.filter(
    (c) => c.type === 'daily_category' || c.type === 'daily_subcategory'
  );
  const exploreFeatured = challenges.filter((c) => c.type === 'explore').slice(0, 3);
  const dailySession = dailyGeneral ? getSession(dailyGeneral.instanceId) : null;

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getUtcCountdown()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    getOrCreateProfile(interfaceLocale, contentLocale).then(setProfile);
  }, [interfaceLocale, contentLocale]);

  const dailyCta = !dailySession
    ? { label: t.home.playDaily, to: '/play/daily' }
    : dailySession.status === 'finished'
      ? { label: t.home.viewResults, to: `/results/${dailySession.instanceId}` }
      : { label: t.home.continueDaily, to: '/play/daily' };

  return (
    <div className="space-y-8">
      {/* Daily General Hero */}
      <section className="clay-card p-6 sm:p-8 relative overflow-hidden bg-gradient-to-br from-cream-50 via-cream-50 to-moss-100/60">
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-ochre-300/25 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-12 -left-10 w-36 h-36 rounded-full bg-skycraft-300/25 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="clay-chip bg-moss-100 border-moss-300 text-moss-700">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {t.home.dailyEyebrow}
            </span>
            <div className="flex items-center gap-2">
              <span className="clay-chip">
                <Flame className="w-3.5 h-3.5 text-terracotta-500" aria-hidden="true" />
                {t.home.streakLabel}: {t.home.daysCount(profile?.currentStreak ?? 0)}
              </span>
              <span className="clay-chip">
                <Clock className="w-3.5 h-3.5 text-skycraft-600" aria-hidden="true" />
                {t.home.resetsIn} {countdown}
              </span>
            </div>
          </div>

          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-clay-900">
              {t.home.dailyTitle}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-clay-700 leading-relaxed">
              {t.home.dailyDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link to={dailyCta.to} className="clay-btn-primary px-6 py-3.5 text-base sm:text-lg">
              {dailyCta.label}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            {dailyGeneral?.playerCount && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-clay-500">
                <Users className="w-4 h-4" aria-hidden="true" />
                {dailyGeneral.playerCount} · {t.common.questionsCount(dailyGeneral.questionCount)}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="text-xl font-bold text-clay-900 mb-3">
          {t.home.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { num: '1', title: t.home.rule1Title, body: t.home.rule1Body, tone: 'bg-ochre-100 border-ochre-300/60' },
            { num: '2', title: t.home.rule2Title, body: t.home.rule2Body, tone: 'bg-skycraft-100 border-skycraft-300/60' },
            { num: '3', title: t.home.rule3Title, body: t.home.rule3Body, tone: 'bg-terracotta-100 border-terracotta-300/60' },
          ].map((rule) => (
            <div key={rule.num} className="clay-card p-4 flex flex-col gap-2">
              <span
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-display font-bold text-sm text-clay-900 ${rule.tone}`}
              >
                {rule.num}
              </span>
              <h3 className="text-base font-bold text-clay-900">{rule.title}</h3>
              <p className="text-sm font-medium text-clay-600 leading-snug">{rule.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category & Subcategory Dailies */}
      {categoryDailies.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-clay-900">{t.home.categoryDailiesTitle}</h2>
            <Link to="/explore" className="text-sm font-extrabold text-moss-600 hover:underline">
              {t.home.seeAll}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categoryDailies.map((ch) => (
              <Link
                key={ch.instanceId}
                to={`/play/${ch.instanceId}`}
                className="clay-card p-5 hover:-translate-y-0.5 transition-transform flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-pebble bg-moss-100 border-2 border-moss-300 flex items-center justify-center shrink-0">
                  <TreePine className="w-5 h-5 text-moss-700" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-clay-900">{ch.title[contentLocale]}</h3>
                  <p className="text-sm font-medium text-clay-600 mt-0.5">
                    {ch.description[contentLocale]}
                  </p>
                  <span className="mt-2 inline-block text-xs font-extrabold text-moss-700">
                    {t.common.questionsCount(ch.questionCount)} · {ch.playerCount ?? 0}{' '}
                    {t.nav.friends.toLowerCase()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Curated Explore Preview */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-clay-900">{t.home.explorePreviewTitle}</h2>
          <Link to="/explore" className="text-sm font-extrabold text-moss-600 hover:underline">
            {t.home.seeAll}
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {exploreFeatured.map((ch) => (
            <Link
              key={ch.instanceId}
              to={`/play/${ch.instanceId}`}
              className="clay-card p-5 hover:-translate-y-0.5 transition-transform flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-base font-bold text-clay-900">{ch.title[contentLocale]}</h3>
                <p className="text-xs font-semibold text-clay-600 mt-1 leading-relaxed">
                  {ch.description[contentLocale]}
                </p>
              </div>
              <span className="text-xs font-extrabold text-skycraft-600 inline-flex items-center gap-1">
                {t.explore.startChallenge}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
