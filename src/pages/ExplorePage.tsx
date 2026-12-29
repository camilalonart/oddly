import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  Clapperboard,
  Compass,
  Feather,
  FlaskConical,
  Gamepad2,
  Globe2,
  Landmark,
  Music,
  Palette,
  Sigma,
  Sparkles,
  Trees,
  Trophy,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { playWoodClick } from '../lib/sound';

const CATEGORY_ICON: Record<string, LucideIcon> = {
  music: Music,
  geography: Globe2,
  'science-technology': FlaskConical,
  sports: Trophy,
  'movies-tv': Clapperboard,
  'animals-nature': Trees,
  'food-drink': Utensils,
  'art-culture': Palette,
  'video-games': Gamepad2,
  'history-world': Landmark,
  'travel-places': Compass,
  'pop-culture-lifestyle': Sparkles,
  'mathematics-logic': Sigma,
  'business-economics': Briefcase,
  'language-words': BookOpen,
  'mythology-folklore': Feather,
};

const ICON_TONE: Record<string, string> = {
  moss: 'bg-[#E9F0EB] text-[#3F5E48]',
  skycraft: 'bg-[#E9F0F5] text-[#3B5972]',
  ochre: 'bg-[#F5EFE0] text-[#8F6B28]',
  terracotta: 'bg-[#F6EAE5] text-[#9E5039]',
  violetcraft: 'bg-[#EFEBF4] text-[#5D4C78]',
};

export function ExplorePage() {
  const { interfaceLocale } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(searchParams.get('cat'));

  useEffect(() => {
    setSelectedSlug(searchParams.get('cat'));
  }, [searchParams]);

  const activeCategory = selectedSlug ? getCategoryBySlug(selectedSlug) : undefined;

  const openCategory = (slug: string) => {
    playWoodClick();
    setSelectedSlug(slug);
    setSearchParams({ cat: slug });
  };

  const clearCategory = () => {
    playWoodClick();
    setSelectedSlug(null);
    setSearchParams({});
  };

  if (activeCategory) {
    const Icon = CATEGORY_ICON[activeCategory.slug] ?? Compass;
    return (
      <div className="space-y-4 animate-pop-in">
        <button
          type="button"
          onClick={clearCategory}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] py-1"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
          {interfaceLocale === 'es' ? 'Categorías' : 'Categories'}
        </button>

        <section className="clay-card p-6 space-y-4">
          <div className="flex items-center gap-3.5">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_TONE[activeCategory.accent]}`}>
              <Icon className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-[#1D1D1F]">
                {activeCategory.name[interfaceLocale]}
              </h1>
              <p className="text-xs font-medium text-[#6E6E73]">
                {activeCategory.subcategories.length}{' '}
                {interfaceLocale === 'es' ? 'subcategorías' : 'subcategories'}
              </p>
            </div>
          </div>

          <Link
            to={`/play/cat-${activeCategory.slug}`}
            onClick={() => playWoodClick()}
            className="clay-btn-primary w-full py-3.5 text-sm"
          >
            {interfaceLocale === 'es' ? 'Jugar categoría completa' : 'Play full category'}
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </section>

        <div className="divide-y divide-black/[0.06] rounded-[1.5rem] bg-white/85 border border-black/[0.06] overflow-hidden shadow-[0_14px_34px_-22px_rgba(24,24,27,0.16)]">
          {activeCategory.subcategories.map((sub) => (
            <Link
              key={sub.id}
              to={`/play/cat-${activeCategory.slug}--${sub.slug}`}
              onClick={() => playWoodClick()}
              className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#1D1D1F] hover:bg-black/[0.02] transition-colors"
            >
              <span>{sub.name[interfaceLocale]}</span>
              <ChevronRight className="w-4 h-4 text-[#AEAEB2]" strokeWidth={1.8} />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <header className="px-1 pt-1">
        <h1 className="text-3xl font-semibold text-[#1D1D1F]">
          {interfaceLocale === 'es' ? 'Categorías' : 'Categories'}
        </h1>
        <p className="text-xs font-medium text-[#6E6E73] mt-1">
          {interfaceLocale === 'es'
            ? '16 temas · 300 preguntas bilingües cada uno'
            : '16 topics · 300 bilingual prompts each'}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICON[cat.slug] ?? Compass;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => openCategory(cat.slug)}
              className="game-tile p-4 text-left flex flex-col justify-between gap-4 min-h-[118px]"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ICON_TONE[cat.accent]}`}>
                <Icon className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <div>
                <span className="font-semibold text-[13px] text-[#1D1D1F] leading-snug block">
                  {cat.name[interfaceLocale]}
                </span>
                <span className="text-[11px] font-medium text-[#8E8E93] mt-0.5 block">
                  {cat.subcategories.length} {interfaceLocale === 'es' ? 'temas' : 'topics'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
