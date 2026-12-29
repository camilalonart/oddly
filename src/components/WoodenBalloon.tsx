/**
 * Sculptural minimalist paper-cut hot-air balloon (refined Monument Valley / Alto mood).
 */
export function WoodenBalloon({
  className = 'w-24 h-32',
  boosting = false,
}: {
  className?: string;
  boosting?: boolean;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {boosting && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {[
            { tx: '-30px', ty: '26px', color: '#FFFFFF', delay: '0ms' },
            { tx: '30px', ty: '24px', color: '#F3D299', delay: '70ms' },
            { tx: '-14px', ty: '40px', color: '#D8E3DC', delay: '110ms' },
            { tx: '18px', ty: '42px', color: '#FFFFFF', delay: '40ms' },
          ].map((s, i) => (
            <span
              key={i}
              className="absolute left-1/2 bottom-6 w-2 h-2 rounded-full animate-star-burst"
              style={
                {
                  backgroundColor: s.color,
                  animationDelay: s.delay,
                  '--tx': s.tx,
                  '--ty': s.ty,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <svg
        viewBox="0 0 120 150"
        className={`w-full h-full drop-shadow-[0_24px_28px_rgba(24,24,27,0.18)] ${
          boosting ? 'animate-wood-boost' : 'animate-wood-float'
        }`}
        role="img"
        aria-label="Oddly balloon"
      >
        <defs>
          <linearGradient id="balLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDFBF7" />
            <stop offset="100%" stopColor="#E9E2D4" />
          </linearGradient>
          <linearGradient id="balCenter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DC8F70" />
            <stop offset="100%" stopColor="#B86246" />
          </linearGradient>
          <linearGradient id="balRight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DFD5C4" />
            <stop offset="100%" stopColor="#C9BFA9" />
          </linearGradient>
        </defs>

        <line x1="50" y1="88" x2="53" y2="112" stroke="#1D1D1F" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="70" y1="88" x2="67" y2="112" stroke="#1D1D1F" strokeOpacity="0.35" strokeWidth="1.2" />

        <path
          d="M60 12 C26 12 16 40 24 64 C30 80 44 88 60 88 C76 88 90 80 96 64 C104 40 94 12 60 12 Z"
          fill="url(#balLeft)"
        />
        <path
          d="M60 12 C74 12 85 40 80 64 C77 80 70 88 60 88 C76 88 90 80 96 64 C104 40 94 12 60 12 Z"
          fill="url(#balRight)"
        />
        <path
          d="M60 12 C44 12 40 40 44 64 C47 80 53 88 60 88 C67 88 73 80 76 64 C80 40 76 12 60 12 Z"
          fill="url(#balCenter)"
        />
        <path
          d="M22 57 Q60 66 98 57"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        <rect x="49" y="112" width="22" height="15" rx="5" fill="#2C2C2E" />
        <rect x="52" y="115" width="16" height="2" rx="1" fill="#FFFFFF" fillOpacity="0.22" />
      </svg>
    </div>
  );
}
