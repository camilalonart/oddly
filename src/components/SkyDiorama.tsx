import type { Locale } from '../types/game';

export const DIORAMA_STAGES: Array<{
  stage: number;
  label: { en: string; es: string };
  sky: string;
  hill1: string;
  hill2: string;
  isDark?: boolean;
}> = [
  { stage: 1, label: { en: 'Morning Mist', es: 'Bruma matinal' }, sky: 'linear-gradient(180deg, #DDE6E1 0%, #EEF2EC 55%, #F8F5EE 100%)', hill1: '#C5D3CA', hill2: '#9BB0A1' },
  { stage: 2, label: { en: 'Canopy', es: 'Copas altas' }, sky: 'linear-gradient(180deg, #C8DDD2 0%, #E6EFE8 60%, #F4F5EF 100%)', hill1: '#9BB8A3', hill2: '#6B8A75' },
  { stage: 3, label: { en: 'Highlands', es: 'Altiplano' }, sky: 'linear-gradient(180deg, #BFD4DC 0%, #E3ECEF 60%, #F2F1EA 100%)', hill1: '#91AEBA', hill2: '#65808E' },
  { stage: 4, label: { en: 'Alpine', es: 'Cumbres' }, sky: 'linear-gradient(180deg, #B5CBE0 0%, #DEE8F2 65%, #F4F6F9 100%)', hill1: '#8CA3BA', hill2: '#5B7086' },
  { stage: 5, label: { en: 'Cloudline', es: 'Sobre las nubes' }, sky: 'linear-gradient(180deg, #A3BDD9 0%, #D9E5F0 60%, #FAF8F4 100%)', hill1: '#FFFFFF', hill2: '#E7ECF2' },
  { stage: 6, label: { en: 'Golden Hour', es: 'Hora dorada' }, sky: 'linear-gradient(180deg, #D99B82 0%, #F2CDB0 52%, #FAF0E2 100%)', hill1: '#CFA18A', hill2: '#9C6C58' },
  { stage: 7, label: { en: 'Dusk', es: 'Crepúsculo' }, sky: 'linear-gradient(180deg, #4B4A67 0%, #8A7C9E 52%, #E2C5C1 100%)', hill1: '#6F6384', hill2: '#483F5C', isDark: true },
  { stage: 8, label: { en: 'Aurora', es: 'Aurora' }, sky: 'linear-gradient(180deg, #1E3342 0%, #31595E 55%, #65998E 100%)', hill1: '#284B4E', hill2: '#1A3236', isDark: true },
  { stage: 9, label: { en: 'Orbit', es: 'Órbita' }, sky: 'linear-gradient(180deg, #151824 0%, #262A42 60%, #3E3E61 100%)', hill1: '#262942', hill2: '#181B2E', isDark: true },
  { stage: 10, label: { en: 'Zenith', es: 'Cénit lunar' }, sky: 'linear-gradient(180deg, #0E101A 0%, #1C2038 58%, #343456 100%)', hill1: '#1E2138', hill2: '#121426', isDark: true },
];

/**
 * Clean, cinematic layered atmospheric backdrop (Alto's Odyssey mood).
 */
export function SkyDiorama({
  stage,
  locale,
  children,
}: {
  stage: number;
  locale: Locale;
  children: React.ReactNode;
}) {
  const safeStage = Math.max(1, Math.min(10, stage));
  const current = DIORAMA_STAGES[safeStage - 1];

  return (
    <div
      className="relative flex-1 min-h-0 rounded-[1.75rem] border border-black/[0.06] shadow-[0_28px_60px_-28px_rgba(24,24,27,0.22)] overflow-hidden transition-all duration-1000 flex flex-col"
      style={{ background: current.sky }}
    >
      {/* Minimal atmospheric silhouettes & celestial glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {safeStage >= 6 && safeStage <= 7 && (
          <div className="absolute right-8 top-14 w-28 h-28 rounded-full bg-white/30 blur-2xl" />
        )}
        {safeStage === 8 && (
          <div className="absolute -top-10 inset-x-0 h-48 bg-gradient-to-r from-emerald-300/20 via-teal-200/30 to-sky-300/20 blur-3xl" />
        )}
        {safeStage >= 9 && (
          <svg className="absolute inset-0 w-full h-full opacity-75" viewBox="0 0 400 600">
            <circle cx="72" cy="88" r="1.6" fill="#FFFFFF" />
            <circle cx="320" cy="70" r="2" fill="#F6E2B3" />
            <circle cx="265" cy="145" r="1.2" fill="#FFFFFF" />
            <circle cx="115" cy="190" r="1.5" fill="#FFFFFF" />
            <circle cx="348" cy="210" r="1.2" fill="#FFFFFF" />
            {safeStage === 10 && (
              <circle cx="308" cy="96" r="26" fill="#F5E8C8" opacity="0.92" />
            )}
          </svg>
        )}

        {/* Smooth sweeping horizon silhouettes */}
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-44 transition-colors duration-1000"
          viewBox="0 0 480 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0 95 Q120 42 260 92 T480 78 L480 180 L0 180 Z"
            fill={current.hill1}
            opacity="0.72"
          />
          <path
            d="M0 128 Q160 88 320 126 T480 112 L480 180 L0 180 Z"
            fill={current.hill2}
            opacity="0.88"
          />
        </svg>
      </div>

      {/* Subtle altitude stage caption */}
      <div className="relative z-10 flex justify-center pt-4 px-4">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-md border ${
            current.isDark
              ? 'bg-white/10 text-white/85 border-white/15'
              : 'bg-white/60 text-[#3A3A3C] border-black/[0.06]'
          }`}
        >
          <span>{String(safeStage).padStart(2, '0')} / 10</span>
          <span className="opacity-40">·</span>
          <span>{current.label[locale]}</span>
        </span>
      </div>

      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center p-4 sm:p-5">{children}</div>
    </div>
  );
}
