import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Compass, Sparkles, Volume2, VolumeX, WifiOff } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { isSoundMuted, playWoodClick, setSoundMuted } from '../lib/sound';
import { LanguageModal } from './LanguageModal';

export function Layout() {
  const { t, interfaceLocale, setInterfaceLocale, setContentLocale } = useI18n();
  const location = useLocation();
  const isPlaying = location.pathname.startsWith('/play/');
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const toggleLocale = () => {
    playWoodClick();
    const next = interfaceLocale === 'en' ? 'es' : 'en';
    setInterfaceLocale(next);
    setContentLocale(next);
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playWoodClick();
  };

  const navItems = [
    { to: '/', label: t.nav.daily, icon: Sparkles, end: true },
    { to: '/explore', label: t.nav.explore, icon: Compass, end: false },
  ];

  return (
    <div className="min-h-[100dvh] flex justify-center sm:py-6 sm:px-4 bg-[#F4F2EE]">
      <LanguageModal />

      {/* Sleek modern mobile-first frame — locked to 100dvh on phones (zero scroll on Home/Play) */}
      <div className="w-full max-w-[440px] h-[100dvh] sm:h-[calc(100dvh-3rem)] sm:max-h-[860px] sm:rounded-[2.5rem] sm:border sm:border-black/[0.07] sm:shadow-[0_32px_80px_-28px_rgba(24,24,27,0.22)] bg-[#FAF9F6] flex flex-col relative overflow-hidden">
        {/* Minimal Top Header (no login clutter) */}
        <header className="shrink-0 z-30 px-4 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2 flex items-center justify-between gap-2">
          <NavLink
            to="/"
            onClick={() => playWoodClick()}
            className="font-display text-xl font-semibold tracking-tight text-[#1D1D1F] pl-1"
          >
            {t.brand.name}
          </NavLink>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSound}
              className="hud-btn"
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-[#8E8E93]" strokeWidth={1.7} />
              ) : (
                <Volume2 className="w-4 h-4 text-[#1D1D1F]" strokeWidth={1.7} />
              )}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className="hud-btn text-[11px] font-bold tracking-wider"
              aria-label={t.nav.settings}
            >
              {interfaceLocale === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </header>

        {!isOnline && (
          <div
            className="mx-4 mb-2 rounded-2xl bg-[#C46B50] text-white text-xs font-medium px-3 py-2 flex items-center justify-center gap-2"
            role="status"
          >
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span>{t.common.offlineBanner}</span>
          </div>
        )}

        <main
          className={`flex-1 min-h-0 px-3.5 pt-0.5 flex flex-col ${
            isPlaying ? 'pb-[max(0.75rem,env(safe-area-inset-bottom))] overflow-hidden' : 'pb-20 overflow-y-auto'
          }`}
        >
          <Outlet />
        </main>

        {/* Minimal Floating Bottom Dock */}
        {!isPlaying && (
          <nav
            className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-0 right-0 z-30 flex justify-center px-4 pointer-events-none"
            aria-label="Game navigation"
          >
            <div className="pointer-events-auto w-full max-w-[240px] grid grid-cols-2 gap-1 p-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.07] shadow-[0_18px_40px_-16px_rgba(24,24,27,0.28)]">
              {navItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => playWoodClick()}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center gap-0.5 py-2 rounded-full text-[10px] font-semibold transition-all ${
                      isActive
                        ? 'bg-[#1D1D1F] text-white shadow-sm'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate max-w-full px-1">{label}</span>
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
