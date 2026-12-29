import { useI18n } from '../i18n/I18nContext';
import { OddlyMascot } from './OddlyMascot';

export function LanguageModal() {
  const { hasChosenLocale, t, setInitialLocale, suggestedLocale } = useI18n();

  if (hasChosenLocale) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-clay-900/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oddly-lang-title"
    >
      <div className="clay-card w-full max-w-md p-6 sm:p-8 text-center animate-fade-in">
        <div className="mx-auto mb-4 flex justify-center">
          <OddlyMascot className="w-16 h-16 drop-shadow-sm" />
        </div>
        <h2 id="oddly-lang-title" className="text-2xl sm:text-3xl font-bold text-clay-900">
          {t.languageModal.title}
        </h2>
        <p className="mt-2 text-sm font-semibold text-clay-500">{t.languageModal.subtitle}</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setInitialLocale('es')}
            className={`clay-btn px-5 py-4 text-lg border-2 rounded-pebble transition-all ${
              suggestedLocale === 'es'
                ? 'bg-moss-500 text-cream-50 border-moss-700/30 shadow-clay hover:bg-moss-600'
                : 'bg-cream-50 text-clay-900 border-cream-300 shadow-clay-sm hover:bg-cream-200/70'
            }`}
          >
            Español
          </button>
          <button
            type="button"
            onClick={() => setInitialLocale('en')}
            className={`clay-btn px-5 py-4 text-lg border-2 rounded-pebble transition-all ${
              suggestedLocale === 'en'
                ? 'bg-moss-500 text-cream-50 border-moss-700/30 shadow-clay hover:bg-moss-600'
                : 'bg-cream-50 text-clay-900 border-cream-300 shadow-clay-sm hover:bg-cream-200/70'
            }`}
          >
            English
          </button>
        </div>

        <p className="mt-5 text-xs font-medium text-clay-500 leading-relaxed">
          {t.languageModal.note}
        </p>
      </div>
    </div>
  );
}
