import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { QuestionResult } from '../types/game';
import { WoodenBalloon } from './WoodenBalloon';

const SCALE_SEGMENTS = [
  { key: 'common', label: { en: 'Common', es: 'Común' }, color: 'bg-[#E5E5EA]' },
  { key: 'mid', label: { en: 'Solid', es: 'Sólida' }, color: 'bg-[#A6C1D4]' },
  { key: 'uncommon', label: { en: 'Uncommon', es: 'Poco común' }, color: 'bg-[#DEC087]' },
  { key: 'rare', label: { en: 'Odd Gem', es: 'Joya rara' }, color: 'bg-[#4E6E58]' },
] as const;

const TIER_POSITION: Record<QuestionResult['rarityTier'], number> = {
  invalid: 0,
  common: 16,
  mid: 45,
  uncommon: 73,
  rare: 94,
};

export function RarityReveal({
  result,
  runningScore,
  onContinue,
}: {
  result: QuestionResult;
  runningScore: number;
  onContinue: () => void;
}) {
  const { t, interfaceLocale } = useI18n();
  const altitudeGain = result.points * 10;
  const markerLeft = TIER_POSITION[result.rarityTier];

  return (
    <div className="clay-card p-6 text-center space-y-5 animate-pop-in">
      <div className="flex justify-center">
        <WoodenBalloon className="w-20 h-24" boosting={result.points > 0} />
      </div>

      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E8E93]">
          {result.rawWord === '—'
            ? interfaceLocale === 'es'
              ? 'Saltada'
              : 'Skipped'
            : result.rawWord}
        </p>
        <h2 className="text-3xl font-semibold text-[#1D1D1F]">
          {t.results.tiers[result.rarityTier]}
        </h2>
        <p className="text-sm font-semibold text-[#4E6E58] tabular-nums">
          +{result.points} pts · +{altitudeGain}m
        </p>
        {result.isValid && result.validTotal > 1 && (
          <p className="text-xs font-medium text-[#6E6E73] tabular-nums">
            {interfaceLocale === 'es'
              ? `${Math.round((result.groupCount / result.validTotal) * 100)}% respondió igual (${result.groupCount} de ${result.validTotal})`
              : `${Math.round((result.groupCount / result.validTotal) * 100)}% answered the same (${result.groupCount} of ${result.validTotal})`}
          </p>
        )}
        {result.isValid && result.validTotal === 1 && (
          <p className="text-xs font-medium text-[#8E8E93]">
            {interfaceLocale === 'es'
              ? 'Primera respuesta registrada en vivo'
              : 'First live answer recorded so far'}
          </p>
        )}
        {!result.isValid && result.rawWord !== '—' && (
          <p className="pt-1 text-xs font-medium text-[#C46B50]">
            {interfaceLocale === 'es'
              ? 'No contó: parece texto sin sentido o fuera del tema.'
              : 'Did not count: looks like gibberish or off-topic.'}
          </p>
        )}
      </div>

      {/* Minimal Rarity Scale */}
      <div className="space-y-2 pt-1">
        <div className="relative h-2.5 rounded-full overflow-hidden grid grid-cols-4 bg-[#F0EEEA]">
          {SCALE_SEGMENTS.map((seg) => (
            <div key={seg.key} className={`${seg.color} h-full`} />
          ))}
          {result.rarityTier !== 'invalid' && (
            <span
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#1D1D1F] shadow transition-all duration-500"
              style={{ left: `${markerLeft}%` }}
              aria-hidden="true"
            />
          )}
        </div>
        <div className="grid grid-cols-4 text-[10px] font-semibold text-[#8E8E93]">
          {SCALE_SEGMENTS.map((seg) => (
            <span key={seg.key}>{seg.label[interfaceLocale]}</span>
          ))}
        </div>
      </div>

      <p className="text-xs font-medium text-[#6E6E73] tabular-nums">
        {interfaceLocale === 'es' ? 'Acumulado' : 'Total'}{' '}
        <span className="font-bold text-[#1D1D1F]">{runningScore} pts</span> ·{' '}
        {runningScore * 10}m
      </p>

      <button type="button" onClick={onContinue} className="clay-btn-primary w-full py-3.5 text-sm">
        {interfaceLocale === 'es' ? 'Continuar' : 'Continue'}
        <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
