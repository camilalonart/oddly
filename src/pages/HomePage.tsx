import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Flame } from 'lucide-react';
import { SkyDiorama } from '../components/SkyDiorama';
import { WoodenBalloon } from '../components/WoodenBalloon';
import { useI18n } from '../i18n/I18nContext';
import { playWoodClick } from '../lib/sound';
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

  const dailyGeneral = listChallenges().find((c) => c.type === 'daily_general');
  const dailySession = dailyGeneral ? getSession(dailyGeneral.instanceId) : null;

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getUtcCountdown()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    getOrCreateProfile(interfaceLocale, contentLocale).then(setProfile);
  }, [interfaceLocale, contentLocale]);

  const dailyCta = !dailySession
    ? { label: interfaceLocale === 'es' ? 'Jugar ahora' : 'Play now', to: '/play/daily' }
    : dailySession.status === 'finished'
      ? { label: t.home.viewResults, to: `/results/${dailySession.instanceId}` }
      : { label: interfaceLocale === 'es' ? 'Continuar' : 'Continue', to: '/play/daily' };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <SkyDiorama stage={1} locale={interfaceLocale}>
        <div className="flex-1 min-h-0 flex flex-col items-center justify-evenly text-center py-2 gap-3">
          {/* Quiet Metadata Chips */}
          <div className="flex items-center justify-center gap-2">
            <span className="clay-chip">
              <Flame className="w-3.5 h-3.5 text-[#C46B50]" strokeWidth={1.8} aria-hidden="true" />
              {profile?.currentStreak ?? 0}
            </span>
            <span className="clay-chip tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#4E6E58]" strokeWidth={1.8} aria-hidden="true" />
              {countdown}
            </span>
          </div>

          {/* Sculptural Protagonist */}
          <WoodenBalloon className="w-28 h-32 sm:w-36 sm:h-44 shrink-0" />

          {/* Editorial Title */}
          <div className="space-y-1.5 max-w-[280px]">
            <h1 className="text-3xl sm:text-[2.5rem] leading-[1.04] font-semibold text-[#1D1D1F]">
              {t.home.dailyTitle}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#52525B] leading-snug">
              {interfaceLocale === 'es'
                ? 'Diez preguntas. Una palabra por turno. Las menos comunes te llevan más alto.'
                : 'Ten prompts. One word each. Uncommon valid answers carry you higher.'}
            </p>
          </div>

          {/* Clean Primary Actions */}
          <div className="w-full max-w-[280px] space-y-2">
            <Link
              to={dailyCta.to}
              onClick={() => playWoodClick()}
              className="clay-btn-primary w-full py-3.5 text-sm sm:text-base"
            >
              {dailyCta.label}
              <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </Link>

            <Link
              to="/explore"
              onClick={() => playWoodClick()}
              className="clay-btn-secondary w-full py-3 text-xs sm:text-sm"
            >
              {interfaceLocale === 'es' ? 'Explorar 16 categorías' : 'Browse 16 categories'}
            </Link>
          </div>
        </div>
      </SkyDiorama>
    </div>
  );
}
