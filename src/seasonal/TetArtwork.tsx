import React from 'react';

/**
 * Botanical five-petal Vietnamese Hoa Mai blossom (Ochna integerrima).
 * Distinct from cherry blossoms: rounded golden-yellow petals with warm saffron
 * center and delicate radiating stamens.
 */
const MaiBlossom: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    {[0, 72, 144, 216, 288].map((deg) => (
      <g key={deg} transform={`rotate(${deg})`}>
        <path
          d="M 0 -2 C -7 -6 -12 -15 -7 -21 C -3 -25 3 -25 7 -21 C 12 -15 7 -6 0 -2 Z"
          fill="url(#maiPetalGrad)"
          stroke="#D49B24"
          strokeWidth="0.6"
        />
        <path
          d="M 0 -4 C -3 -9 -3 -16 0 -19"
          fill="none"
          stroke="#FFF3B0"
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />
      </g>
    ))}
    {/* Warm center & fine stamens */}
    <circle cx="0" cy="0" r="4.2" fill="#C97E12" />
    <circle cx="0" cy="0" r="2.4" fill="#F5C542" />
    {[18, 54, 90, 126, 162, 198, 234, 270, 306, 342].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const x1 = Math.cos(rad) * 2.5;
      const y1 = Math.sin(rad) * 2.5;
      const x2 = Math.cos(rad) * 7.2;
      const y2 = Math.sin(rad) * 7.2;
      return (
        <g key={deg}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#B86B14" strokeWidth="0.6" />
          <circle cx={x2} cy={y2} r="0.95" fill="#FFE066" />
        </g>
      );
    })}
  </g>
);

const MaiBud: React.FC<{ x: number; y: number; rotate?: number; scale?: number }> = ({
  x,
  y,
  rotate = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M 0 0 C -3 -4 -3 -10 0 -14 C 3 -10 3 -4 0 0 Z" fill="#F5C542" stroke="#C98A1A" strokeWidth="0.5" />
    <path d="M -2.5 -1 C -1.5 -5 1.5 -5 2.5 -1 C 1 2 -1 2 -2.5 -1 Z" fill="#6F7A38" />
  </g>
);

const MaiLeaf: React.FC<{ x: number; y: number; rotate?: number; scale?: number }> = ({
  x,
  y,
  rotate = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M 0 0 C -5 -7 -5 -18 0 -25 C 5 -18 5 -7 0 0 Z"
      fill="#7A863B"
      fillOpacity="0.88"
      stroke="#4E5825"
      strokeWidth="0.5"
    />
    <line x1="0" y1="0" x2="0" y2="-22" stroke="#A6B05B" strokeWidth="0.6" strokeOpacity="0.7" />
  </g>
);

export const MaiBranchSVG: React.FC<{
  variant: 'canopy-left' | 'canopy-right' | 'sprig';
  className?: string;
}> = ({ variant, className = '' }) => {
  if (variant === 'canopy-left') {
    return (
      <svg
        viewBox="0 0 420 260"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="maiPetalGrad" cx="50%" cy="68%" r="62%">
            <stop offset="0%" stopColor="#E49F1C" />
            <stop offset="55%" stopColor="#F5C542" />
            <stop offset="100%" stopColor="#FCE17A" />
          </radialGradient>
        </defs>
        {/* Main woody branch */}
        <path
          d="M -12 36 C 56 54 128 84 202 106 C 258 122 316 126 368 156"
          stroke="#4E3122"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M -12 35 C 56 53 128 83 202 105"
          stroke="#7A5039"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        {/* Secondary twigs */}
        <path d="M 96 72 C 132 46 176 34 228 24" stroke="#533424" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 164 95 C 194 128 214 166 254 194" stroke="#533424" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 244 118 C 282 94 318 82 358 76" stroke="#5A3927" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 52 56 C 72 96 92 128 118 154" stroke="#5A3927" strokeWidth="2.8" strokeLinecap="round" />

        {/* Tender leaves */}
        <MaiLeaf x={134} y={54} rotate={-42} scale={0.72} />
        <MaiLeaf x={294} y={96} rotate={24} scale={0.68} />
        <MaiLeaf x={208} y={146} rotate={132} scale={0.65} />

        {/* Unopened buds */}
        <MaiBud x={228} y={24} rotate={62} scale={0.95} />
        <MaiBud x={368} y={156} rotate={118} scale={0.9} />
        <MaiBud x={358} y={76} rotate={78} scale={0.85} />
        <MaiBud x={118} y={154} rotate={148} scale={0.85} />

        {/* Five-petal golden blossoms */}
        <MaiBlossom x={74} y={62} scale={0.95} rotate={-14} />
        <MaiBlossom x={152} y={42} scale={0.78} rotate={22} />
        <MaiBlossom x={196} y={32} scale={0.68} rotate={-8} />
        <MaiBlossom x={182} y={102} scale={1.04} rotate={12} />
        <MaiBlossom x={264} y={120} scale={0.88} rotate={-25} />
        <MaiBlossom x={316} y={90} scale={0.74} rotate={16} />
        <MaiBlossom x={332} y={140} scale={0.82} rotate={34} />
        <MaiBlossom x={226} y={172} scale={0.72} rotate={-18} />
        <MaiBlossom x={94} y={122} scale={0.76} rotate={28} />
      </svg>
    );
  }

  if (variant === 'canopy-right') {
    return (
      <svg
        viewBox="0 0 420 260"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="maiPetalGrad" cx="50%" cy="68%" r="62%">
            <stop offset="0%" stopColor="#E49F1C" />
            <stop offset="55%" stopColor="#F5C542" />
            <stop offset="100%" stopColor="#FCE17A" />
          </radialGradient>
        </defs>
        <path
          d="M 432 28 C 362 56 290 78 214 96 C 154 110 104 134 54 166"
          stroke="#4E3122"
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <path d="M 322 68 C 284 40 242 30 192 22" stroke="#533424" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 248 88 C 222 124 202 162 164 192" stroke="#533424" strokeWidth="3" strokeLinecap="round" />
        <path d="M 152 118 C 118 96 86 86 48 84" stroke="#5A3927" strokeWidth="2.5" strokeLinecap="round" />

        <MaiLeaf x={286} y={48} rotate={42} scale={0.7} />
        <MaiLeaf x={118} y={102} rotate={-36} scale={0.64} />

        <MaiBud x={192} y={22} rotate={-68} scale={0.9} />
        <MaiBud x={54} y={166} rotate={-118} scale={0.88} />
        <MaiBud x={48} y={84} rotate={-84} scale={0.82} />

        <MaiBlossom x={346} y={58} scale={0.92} rotate={18} />
        <MaiBlossom x={264} y={42} scale={0.76} rotate={-22} />
        <MaiBlossom x={232} y={94} scale={1.0} rotate={-12} />
        <MaiBlossom x={162} y={114} scale={0.84} rotate={24} />
        <MaiBlossom x={96} y={92} scale={0.72} rotate={-16} />
        <MaiBlossom x={104} y={142} scale={0.78} rotate={-32} />
        <MaiBlossom x={192} y={164} scale={0.7} rotate={14} />
      </svg>
    );
  }

  // 'sprig' — compact delicate branch for project boundaries
  return (
    <svg viewBox="0 0 260 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="maiPetalGrad" cx="50%" cy="68%" r="62%">
          <stop offset="0%" stopColor="#E49F1C" />
          <stop offset="55%" stopColor="#F5C542" />
          <stop offset="100%" stopColor="#FCE17A" />
        </radialGradient>
      </defs>
      <path
        d="M 8 158 C 66 132 126 98 184 62 C 206 48 228 38 248 28"
        stroke="#4E3122"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path d="M 92 118 C 118 82 142 54 166 26" stroke="#5A3927" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 146 86 C 178 96 208 106 238 118" stroke="#5A3927" strokeWidth="2.4" strokeLinecap="round" />

      <MaiLeaf x={118} y={84} rotate={-28} scale={0.62} />
      <MaiLeaf x={182} y={98} rotate={68} scale={0.58} />

      <MaiBud x={248} y={28} rotate={52} scale={0.85} />
      <MaiBud x={166} y={26} rotate={24} scale={0.8} />
      <MaiBud x={238} y={118} rotate={108} scale={0.8} />

      <MaiBlossom x={72} y={128} scale={0.84} rotate={-16} />
      <MaiBlossom x={136} y={62} scale={0.76} rotate={18} />
      <MaiBlossom x={168} y={76} scale={0.9} rotate={-8} />
      <MaiBlossom x={212} y={48} scale={0.7} rotate={28} />
      <MaiBlossom x={202} y={104} scale={0.74} rotate={-24} />
    </svg>
  );
};

/**
 * Luxury embossed Vietnamese Red Envelope (Bao Lì Xì) with gold foil detail.
 */
export const RedEnvelopeSVG: React.FC<{
  variant?: 'classic' | 'seal' | 'minimal';
  className?: string;
}> = ({ variant = 'classic', className = '' }) => (
  <svg viewBox="0 0 110 176" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id={`lixiBody-${variant}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C4313A" />
        <stop offset="52%" stopColor="#B52A32" />
        <stop offset="100%" stopColor="#821F2D" />
      </linearGradient>
      <linearGradient id={`lixiGold-${variant}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EBD08A" />
        <stop offset="50%" stopColor="#C9A45C" />
        <stop offset="100%" stopColor="#A67F3C" />
      </linearGradient>
    </defs>

    {/* Paper body */}
    <rect
      x="6"
      y="6"
      width="98"
      height="164"
      rx="6"
      fill={`url(#lixiBody-${variant})`}
      stroke="#6E1621"
      strokeWidth="1.2"
    />

    {/* Top curved envelope flap */}
    <path
      d="M 6 22 Q 55 62 104 22 L 104 12 Q 104 6 98 6 L 12 6 Q 6 6 6 12 Z"
      fill="#9F222A"
      stroke={`url(#lixiGold-${variant})`}
      strokeWidth="1"
      strokeOpacity="0.8"
    />

    {/* Fine embossed inner gold border */}
    <rect
      x="14"
      y="14"
      width="82"
      height="148"
      rx="3"
      fill="none"
      stroke={`url(#lixiGold-${variant})`}
      strokeWidth="0.9"
      strokeOpacity="0.72"
    />

    {/* Corner Vietnamese fret accents */}
    <path
      d="M 18 148 L 18 158 L 28 158 M 92 148 L 92 158 L 82 158"
      stroke={`url(#lixiGold-${variant})`}
      strokeWidth="1.2"
      strokeLinecap="square"
    />

    {variant === 'classic' && (
      <g>
        {/* Minimalist embossed gold medallion */}
        <circle
          cx="55"
          cy="86"
          r="21"
          fill="#991E26"
          stroke={`url(#lixiGold-${variant})`}
          strokeWidth="1.4"
        />
        <circle
          cx="55"
          cy="86"
          r="16.5"
          fill="none"
          stroke={`url(#lixiGold-${variant})`}
          strokeWidth="0.7"
          strokeDasharray="2.5 2"
        />
        {/* Subtle 5-petal mai emblem inside seal */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="55"
            cy="79"
            rx="3.2"
            ry="5.2"
            fill={`url(#lixiGold-${variant})`}
            transform={`rotate(${deg} 55 86)`}
          />
        ))}
        <circle cx="55" cy="86" r="2.6" fill="#991E26" />
        <text
          x="55"
          y="132"
          textAnchor="middle"
          fill={`url(#lixiGold-${variant})`}
          fontFamily="'Inter Tight', sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2.4"
        >
          TẾT 2027
        </text>
      </g>
    )}

    {variant === 'seal' && (
      <g>
        <rect
          x="36"
          y="64"
          width="38"
          height="54"
          rx="2"
          fill="none"
          stroke={`url(#lixiGold-${variant})`}
          strokeWidth="1.3"
        />
        <text
          x="55"
          y="88"
          textAnchor="middle"
          fill={`url(#lixiGold-${variant})`}
          fontFamily="'Inter Tight', sans-serif"
          fontSize="13"
          fontWeight="800"
          letterSpacing="1.6"
        >
          XUÂN
        </text>
        <line x1="42" y1="95" x2="68" y2="95" stroke={`url(#lixiGold-${variant})`} strokeWidth="0.8" />
        <text
          x="55"
          y="109"
          textAnchor="middle"
          fill={`url(#lixiGold-${variant})`}
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.4"
        >
          2027
        </text>
      </g>
    )}

    {variant === 'minimal' && (
      <g>
        <path
          d="M 55 62 L 72 88 L 55 114 L 38 88 Z"
          fill="none"
          stroke={`url(#lixiGold-${variant})`}
          strokeWidth="1.3"
        />
        <circle cx="55" cy="88" r="5" fill={`url(#lixiGold-${variant})`} />
        <text
          x="55"
          y="136"
          textAnchor="middle"
          fill={`url(#lixiGold-${variant})`}
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2"
        >
          ĐINH MÙI
        </text>
      </g>
    )}
  </svg>
);
