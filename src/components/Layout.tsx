import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Compass, Globe, Sparkles, Trophy, Users, WifiOff } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { LanguageModal } from './LanguageModal';
import { OddlyMascot } from './OddlyMascot';

export function Layout() {
  const { t, interfaceLocale, setInterfaceLocale, setContentLocale } = useI18n();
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
    const next = interfaceLocale === 'en' ? 'es' : 'en';
    setInterfaceLocale(next);
    setContentLocale(next);
  };

  const navItems = [
    { to: '/', label: t.nav.daily, icon: Sparkles, end: true },
    { to: '/explore', label: t.nav.explore, icon: Compass, end: false },
    { to: '/friends', label: t.nav.friends, icon: Users, end: false },
    { to: '/progress', label: t.nav.progress, icon: Trophy, end: false },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageModal />

      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b-2 border-cream-300/70 bg-cream-100/90 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 h-16 flex items-center justify-between gap-3">
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <OddlyMascot className="w-9 h-9 transition-transform group-hover:-rotate-3" />
            <div className="leading-tight">
              <span className="font-display text-xl font-bold text-clay-900 block">
                {t.brand.name}
              </span>
              <span className="hidden sm:block text-[11px] font-bold text-clay-500 tracking-wide">
                {t.brand.shortTagline}
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pebble text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-moss-100 text-moss-700 border border-moss-300'
                      : 'text-clay-700 hover:bg-cream-200/70 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleLocale}
            className="clay-btn-secondary px-3 py-1.5 text-xs uppercase tracking-wider"
            aria-label={t.nav.settings}
          >
            <Globe className="w-3.5 h-3.5 text-skycraft-600" aria-hidden="true" />
            {interfaceLocale === 'en' ? 'ES' : 'EN'}
          </button>
        </div>
      </header>

      {/* Status Banners */}
      {!isOnline && (
        <div
          className="bg-terracotta-500 text-cream-50 text-xs font-bold px-4 py-2 flex items-center justify-center gap-2"
          role="status"
        >
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.common.offlineBanner}</span>
        </div>
      )}
      {!isSupabaseConfigured && (
        <div
          className="bg-ochre-100 border-b border-ochre-300/60 text-clay-800 text-xs font-bold px-4 py-1.5 text-center"
          role="status"
        >
          {t.common.demoBanner}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 pt-6 pb-28 sm:pb-12">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t-2 border-cream-300 bg-cream-50/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-4 h-16 px-2">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl mx-1 my-1 text-[11px] font-extrabold transition-colors ${
                  isActive ? 'text-moss-700 bg-moss-100/80' : 'text-clay-500'
                }`
              }
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="truncate max-w-full px-1">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
