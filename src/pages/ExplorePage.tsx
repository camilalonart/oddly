import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, TreePine } from 'lucide-react';
import { CATEGORIES } from '../data/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { listChallenges } from '../services/gameService';

export function ExplorePage() {
  const { t, interfaceLocale, contentLocale } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const allChallenges = listChallenges().filter((c) => c.type !== 'daily_general');
  const filtered =
    selectedCategory === 'all'
      ? allChallenges
      : allChallenges.filter((c) => c.categorySlug === selectedCategory);

  const dailies = filtered.filter(
    (c) => c.type === 'daily_category' || c.type === 'daily_subcategory'
  );
  const curated = filtered.filter((c) => c.type === 'explore');

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <div className="flex items-center gap-2 text-moss-600">
          <Compass className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-extrabold uppercase tracking-wider">{t.nav.explore}</span>
        </div>
        <h1 className="text-3xl font-bold text-clay-900">{t.explore.title}</h1>
        <p className="text-sm font-semibold text-clay-600 max-w-2xl">{t.explore.subtitle}</p>
      </header>

      {/* Trees Subcategory Spotlight */}
      <Link
        to="/play/daily-trees"
        className="clay-card p-5 bg-gradient-to-r from-moss-100/80 to-cream-50 flex items-center gap-4 hover:-translate-y-0.5 transition-transform"
      >
        <div className="w-12 h-12 rounded-pebble bg-moss-500 text-cream-50 flex items-center justify-center shrink-0 shadow-clay-sm">
          <TreePine className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold text-clay-900">{t.explore.treesSpotlightTitle}</h2>
          <p className="text-xs sm:text-sm font-medium text-clay-700 mt-0.5">
            {t.explore.treesSpotlightDesc}
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-moss-700 shrink-0" aria-hidden="true" />
      </Link>

      {/* 16 Main Categories Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4" role="tablist" aria-label="Categories">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-colors ${
            selectedCategory === 'all'
              ? 'bg-moss-500 text-cream-50 border-moss-700/30'
              : 'bg-cream-50 text-clay-700 border-cream-300 hover:bg-cream-200/70'
          }`}
        >
          {t.explore.allCategories} ({CATEGORIES.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-moss-500 text-cream-50 border-moss-700/30'
                : 'bg-cream-50 text-clay-700 border-cream-300 hover:bg-cream-200/70'
            }`}
          >
            {cat.name[interfaceLocale]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="clay-card p-8 text-center text-sm font-semibold text-clay-500">
          {t.explore.emptyState}
        </div>
      ) : (
        <div className="space-y-6">
          {dailies.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-clay-900">{t.explore.dailySection}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dailies.map((ch) => (
                  <Link
                    key={ch.instanceId}
                    to={`/play/${ch.instanceId}`}
                    className="clay-card p-5 hover:-translate-y-0.5 transition-transform flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-clay-900">
                        {ch.title[contentLocale]}
                      </h3>
                      <p className="text-sm font-medium text-clay-600 mt-1">
                        {ch.description[contentLocale]}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-moss-700 inline-flex items-center gap-1">
                      {t.explore.startChallenge}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {curated.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-clay-900">{t.explore.curatedSection}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {curated.map((ch) => (
                  <Link
                    key={ch.instanceId}
                    to={`/play/${ch.instanceId}`}
                    className="clay-card p-5 hover:-translate-y-0.5 transition-transform flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-clay-900">
                        {ch.title[contentLocale]}
                      </h3>
                      <p className="text-sm font-medium text-clay-600 mt-1">
                        {ch.description[contentLocale]}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="text-clay-500">
                        {t.common.questionsCount(ch.questionCount)}
                      </span>
                      <span className="text-skycraft-600 inline-flex items-center gap-1">
                        {t.explore.startChallenge}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
