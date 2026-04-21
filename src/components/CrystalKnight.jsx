/**
 * Chess Fist Logo
 * A chess piece (pawn/rook body) with a raised fist on top — blue tones
 */
export default function CrystalKnight({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size * 1.18}
      viewBox="0 0 100 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="cf-body" x1="20" y1="10" x2="80" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%"  stopColor="#1e6fc4" />
          <stop offset="60%" stopColor="#1558a8" />
          <stop offset="100%" stopColor="#0d3d7a" />
        </linearGradient>
        <linearGradient id="cf-shine" x1="30" y1="20" x2="55" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%"  stopColor="#4a9de0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1558a8" stopOpacity="0" />
        </linearGradient>
        <filter id="cf-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0a2d5e" floodOpacity="0.5" />
        </filter>
      </defs>

      <g filter="url(#cf-shadow)">

        {/* ══════════════════════
            CHESS PIECE BASE
        ══════════════════════ */}

        {/* Bottom flat base */}
        <ellipse cx="50" cy="111" rx="34" ry="6" fill="#0d3d7a" />
        <rect x="16" y="105" width="68" height="8" rx="4" fill="url(#cf-body)" />
        {/* Base highlight dots */}
        <ellipse cx="30" cy="110" rx="4" ry="2" fill="white" opacity="0.25" />
        <ellipse cx="50" cy="112" rx="5" ry="2" fill="white" opacity="0.2" />
        <ellipse cx="70" cy="110" rx="4" ry="2" fill="white" opacity="0.25" />

        {/* Wide lower body */}
        <path d="M18,105 Q14,88 22,78 Q30,70 50,68 Q70,70 78,78 Q86,88 82,105 Z"
          fill="url(#cf-body)" />

        {/* Lower body highlight */}
        <ellipse cx="38" cy="90" rx="6" ry="3" fill="white" opacity="0.2" transform="rotate(-20,38,90)" />
        <ellipse cx="50" cy="95" rx="4" ry="2" fill="white" opacity="0.18" />

        {/* Mid ring / collar */}
        <path d="M28,78 Q50,72 72,78 L70,70 Q50,64 30,70 Z" fill="#0d3d7a" opacity="0.6" />
        <path d="M30,70 Q50,64 70,70 Q50,62 30,70 Z" fill="white" opacity="0.15" />

        {/* Neck / stem */}
        <path d="M34,70 Q32,52 36,44 L64,44 Q68,52 66,70 Q50,66 34,70 Z"
          fill="url(#cf-body)" />

        {/* Stem highlight */}
        <ellipse cx="44" cy="57" rx="3" ry="6" fill="white" opacity="0.22" transform="rotate(-5,44,57)" />
        <ellipse cx="50" cy="62" rx="2" ry="3" fill="white" opacity="0.15" />

        {/* Upper collar ring */}
        <path d="M32,46 Q50,40 68,46 L66,44 Q50,38 34,44 Z" fill="#0d3d7a" opacity="0.5" />
        <ellipse cx="50" cy="44" rx="18" ry="3.5" fill="url(#cf-body)" />
        <ellipse cx="50" cy="43" rx="16" ry="2.5" fill="white" opacity="0.12" />

        {/* ══════════════════════
            RAISED FIST
        ══════════════════════ */}

        {/* Wrist */}
        <rect x="38" y="28" width="24" height="18" rx="4" fill="url(#cf-body)" />

        {/* Palm base */}
        <rect x="34" y="14" width="32" height="22" rx="6" fill="url(#cf-body)" />

        {/* Index finger */}
        <rect x="56" y="6" width="9" height="16" rx="4" fill="url(#cf-body)" />
        {/* Middle finger */}
        <rect x="46" y="4" width="9" height="17" rx="4" fill="url(#cf-body)" />
        {/* Ring finger */}
        <rect x="36" y="6" width="9" height="15" rx="4" fill="url(#cf-body)" />
        {/* Pinky */}
        <rect x="27" y="9" width="8" height="13" rx="4" fill="url(#cf-body)" />

        {/* Thumb (side) */}
        <path d="M64,20 Q72,18 72,24 Q72,30 64,30 Z" fill="url(#cf-body)" />

        {/* Knuckle highlights */}
        <ellipse cx="60" cy="8"  rx="3"   ry="2"   fill="white" opacity="0.3" />
        <ellipse cx="50" cy="6"  rx="3"   ry="2"   fill="white" opacity="0.3" />
        <ellipse cx="40" cy="8"  rx="3"   ry="2"   fill="white" opacity="0.3" />
        <ellipse cx="31" cy="11" rx="2.5" ry="1.8" fill="white" opacity="0.25" />

        {/* Finger separation lines */}
        <line x1="55" y1="14" x2="55" y2="22" stroke="#0d3d7a" strokeWidth="1.5" opacity="0.6" />
        <line x1="45" y1="14" x2="45" y2="22" stroke="#0d3d7a" strokeWidth="1.5" opacity="0.6" />
        <line x1="35" y1="14" x2="35" y2="22" stroke="#0d3d7a" strokeWidth="1.5" opacity="0.5" />

        {/* Palm crease lines */}
        <path d="M36,28 Q50,32 64,28" stroke="#0d3d7a" strokeWidth="1.2" fill="none" opacity="0.5" />
        <path d="M38,33 Q50,36 62,33" stroke="#0d3d7a" strokeWidth="1"   fill="none" opacity="0.4" />

        {/* Overall shine overlay */}
        <path d="M34,14 Q38,8 50,6 Q62,8 66,14 L66,36 Q50,30 34,36 Z"
          fill="url(#cf-shine)" />

      </g>
    </svg>
  );
}
