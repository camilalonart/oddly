import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Globe, Trophy, User } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getOrCreateProfile, listSessions, updateProfile } from '../services/gameService';
import type { Locale, UserProfile } from '../types/game';

export function ProgressPage() {
  const { t, interfaceLocale, contentLocale, setInterfaceLocale, setContentLocale } = useI18n();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [username, setUsername] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const sessions = listSessions();

  useEffect(() => {
    getOrCreateProfile(interfaceLocale, contentLocale).then((p) => {
      setProfile(p);
      setUsername(p.username);
    });
  }, [interfaceLocale, contentLocale]);

  const handleSaveName = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    const updated = await updateProfile({ username: username.trim() });
    setProfile(updated);
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 1800);
  };

  const changeInterface = async (locale: Locale) => {
    setInterfaceLocale(locale);
    await updateProfile({ interfaceLocale: locale });
  };

  const changeContent = async (locale: Locale) => {
    setContentLocale(locale);
    await updateProfile({ contentLocale: locale });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <div className="flex items-center gap-2 text-ochre-600">
          <Trophy className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-extrabold uppercase tracking-wider">{t.nav.progress}</span>
        </div>
        <h1 className="text-3xl font-bold text-clay-900">{t.progress.title}</h1>
        <p className="text-sm font-semibold text-clay-600">{t.progress.subtitle}</p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="clay-card p-4 text-center">
          <Flame className="w-5 h-5 text-terracotta-500 mx-auto mb-1" aria-hidden="true" />
          <p className="font-display text-2xl sm:text-3xl font-bold text-clay-900">
            {profile?.currentStreak ?? 0}
          </p>
          <p className="text-[11px] font-extrabold text-clay-500 mt-0.5">
            {t.progress.currentStreak}
          </p>
        </div>
        <div className="clay-card p-4 text-center">
          <Trophy className="w-5 h-5 text-ochre-500 mx-auto mb-1" aria-hidden="true" />
          <p className="font-display text-2xl sm:text-3xl font-bold text-clay-900">
            {profile?.longestStreak ?? 0}
          </p>
          <p className="text-[11px] font-extrabold text-clay-500 mt-0.5">
            {t.progress.longestStreak}
          </p>
        </div>
        <div className="clay-card p-4 text-center">
          <User className="w-5 h-5 text-moss-600 mx-auto mb-1" aria-hidden="true" />
          <p className="font-display text-2xl sm:text-3xl font-bold text-clay-900">
            {sessions.length}
          </p>
          <p className="text-[11px] font-extrabold text-clay-500 mt-0.5">
            {t.progress.playedCount}
          </p>
        </div>
      </div>

      {/* Language Preferences (Separate Interface & Content Locales) */}
      <section className="clay-card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-skycraft-600" aria-hidden="true" />
          <h2 className="text-xl font-bold text-clay-900">{t.progress.languageTitle}</h2>
        </div>
        <p className="text-xs font-semibold text-clay-500">{t.progress.changeLocaleHint}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-clay-600 block">
              {t.progress.interfaceLocaleLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['en', 'es'] as Locale[]).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => void changeInterface(loc)}
                  className={`py-2.5 rounded-pebble text-sm font-bold border-2 transition-colors ${
                    interfaceLocale === loc
                      ? 'bg-moss-500 text-cream-50 border-moss-700/30'
                      : 'bg-cream-50 text-clay-700 border-cream-300'
                  }`}
                >
                  {loc === 'en' ? 'English' : 'Español'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-clay-600 block">
              {t.progress.contentLocaleLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['en', 'es'] as Locale[]).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => void changeContent(loc)}
                  className={`py-2.5 rounded-pebble text-sm font-bold border-2 transition-colors ${
                    contentLocale === loc
                      ? 'bg-skycraft-500 text-cream-50 border-skycraft-600/40'
                      : 'bg-cream-50 text-clay-700 border-cream-300'
                  }`}
                >
                  {loc === 'en' ? 'English' : 'Español'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Player Profile */}
      <section className="clay-card p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-clay-900">{t.progress.accountTitle}</h2>
          {profile?.isGuest && <span className="clay-chip">{t.common.guestBadge}</span>}
        </div>
        <p className="text-xs font-semibold text-clay-500">{t.progress.guestAccountDesc}</p>
        <form onSubmit={handleSaveName} className="flex gap-2">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-label={t.progress.usernameLabel}
            maxLength={24}
            className="flex-1 min-w-0 rounded-pebble border-2 border-cream-300 bg-white px-3.5 py-2.5 text-sm font-bold text-clay-900 focus:border-moss-500 focus:outline-none"
          />
          <button type="submit" className="clay-btn-primary px-5 py-2.5 text-sm">
            {t.common.save}
          </button>
        </form>
        {savedMsg && <p className="text-xs font-bold text-moss-700">{t.progress.profileSaved}</p>}
      </section>

      {/* History */}
      <section className="clay-card p-5 space-y-3">
        <h2 className="text-xl font-bold text-clay-900">{t.progress.historyTitle}</h2>
        {sessions.length === 0 ? (
          <p className="text-sm font-medium text-clay-500">{t.progress.emptyHistory}</p>
        ) : (
          <ul className="divide-y divide-cream-200">
            {sessions.map((s) => (
              <li key={s.sessionId} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    to={s.status === 'finished' ? `/results/${s.instanceId}` : `/play/${s.instanceId}`}
                    className="font-bold text-clay-900 hover:text-moss-700 truncate block"
                  >
                    {s.challengeTitle[contentLocale]}
                  </Link>
                  <p className="text-xs font-semibold text-clay-500">
                    {s.editionDate ?? 'Explore'}
                  </p>
                </div>
                <span className="font-display text-lg font-bold text-clay-800">
                  {typeof s.totalScore === 'number' ? s.totalScore : t.progress.scorePending}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
