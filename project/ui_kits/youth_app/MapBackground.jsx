// MapBackground.jsx — fake dark Mapbox-style map with streets, water, parks, district labels,
// and an animated navigation route from the user's location to an AR Spot.

function MapBackground({ showRoute = true }) {
  return (
    <svg
      width="100%" height="100%"
      viewBox="0 0 400 800"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, display: 'block' }}
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(38,166,154,0.06)" strokeWidth="1"/>
        </pattern>
        <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(38,166,154,0.18)" />
          <stop offset="100%" stopColor="rgba(38,166,154,0)" />
        </radialGradient>
        <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(245,166,35,0.15)" />
          <stop offset="100%" stopColor="rgba(245,166,35,0)" />
        </radialGradient>
      </defs>

      {/* base */}
      <rect width="400" height="800" fill="#20305E" />
      <rect width="400" height="800" fill="url(#grid)" />

      {/* ambient glows */}
      <circle cx="120" cy="280" r="180" fill="url(#glow1)" />
      <circle cx="300" cy="500" r="220" fill="url(#glow2)" />

      {/* water — Chao Phraya */}
      <path d="M 0 200 Q 80 220 120 280 T 200 420 Q 220 480 180 560 T 220 720 L 0 800 Z"
            fill="rgba(40,53,147,0.55)" stroke="rgba(79,195,247,0.30)" strokeWidth="1"/>

      {/* parks / green blobs */}
      <ellipse cx="280" cy="220" rx="60" ry="36" fill="rgba(46,125,91,0.30)" />
      <ellipse cx="80" cy="600" rx="48" ry="40" fill="rgba(46,125,91,0.25)" />

      {/* building blocks — soft fills */}
      <g fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5">
        <rect x="220" y="60" width="50" height="40" rx="2" />
        <rect x="280" y="120" width="60" height="32" rx="2" />
        <rect x="240" y="170" width="40" height="28" rx="2" />
        <rect x="40" y="430" width="38" height="60" rx="2" />
        <rect x="100" y="460" width="50" height="44" rx="2" />
        <rect x="250" y="600" width="60" height="50" rx="2" />
        <rect x="320" y="660" width="42" height="48" rx="2" />
        <rect x="60" y="700" width="46" height="38" rx="2" />
      </g>

      {/* major roads */}
      <g stroke="rgba(255,255,255,0.16)" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M 0 380 Q 100 360 200 380 T 400 360" />
        <path d="M 200 0 Q 220 200 200 380 T 220 800" />
      </g>
      {/* secondary roads */}
      <g stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d="M 0 540 Q 150 550 300 530 T 400 540" />
        <path d="M 60 0 Q 80 200 60 540" />
        <path d="M 340 0 Q 320 300 340 600" />
        <path d="M 100 240 L 380 220" />
        <path d="M 80 650 L 380 680" />
      </g>
      {/* alleys */}
      <g stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none">
        <path d="M 0 120 L 400 100" />
        <path d="M 120 0 L 140 800" />
        <path d="M 280 0 L 260 800" />
      </g>

      {/* navigation route — user-puck (200,400) to AR Spot (110,260) */}
      {showRoute && (
        <g>
          <path
            d="M 200 400 Q 195 370 180 350 T 150 310 Q 130 290 110 260"
            fill="none"
            stroke="#26A69A"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />
          <path
            d="M 200 400 Q 195 370 180 350 T 150 310 Q 130 290 110 260"
            fill="none"
            stroke="#80CBC4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="6 8"
            strokeDashoffset="0"
            style={{ animation: 'route-march 1.2s linear infinite' }}
          />
        </g>
      )}

      {/* labels */}
      <text x="40" y="120" fontFamily="Prompt" fontSize="11" fontWeight="500" fill="rgba(255,255,255,0.50)" letterSpacing="2">บางรัก</text>
      <text x="280" y="640" fontFamily="Prompt" fontSize="11" fontWeight="500" fill="rgba(255,255,255,0.50)" letterSpacing="2">สาทร</text>
      <text x="260" y="180" fontFamily="Prompt" fontSize="10" fontWeight="500" fill="rgba(255,255,255,0.35)" letterSpacing="1">วัดราชบพิธ</text>
      <text x="200" y="300" fontFamily="Inter" fontSize="9" fontWeight="500" fill="rgba(79,195,247,0.55)" letterSpacing="1">CHAO PHRAYA</text>
    </svg>
  );
}

window.MapBackground = MapBackground;
