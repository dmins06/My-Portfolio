import React from 'react';
import { MaiBranchSVG, RedEnvelopeSVG } from './TetArtwork';
import { TET_2027_GREETING } from './themeConfig';

const PETALS = [
  { id: 'p1', left: '14%', delay: '0s', duration: '13s', size: 12 },
  { id: 'p2', left: '31%', delay: '3.2s', duration: '15.5s', size: 10 },
  { id: 'p3', left: '58%', delay: '1.6s', duration: '14s', size: 11 },
  { id: 'p4', left: '76%', delay: '5.1s', duration: '16.5s', size: 9 },
  { id: 'p5', left: '89%', delay: '2.4s', duration: '13.8s', size: 12 },
  { id: 'p6', left: '43%', delay: '7.4s', duration: '17s', size: 10 },
];

/**
 * Layer 1 (z-index: 2, BEHIND the giant DIMINN wordmark):
 * Subtle framing botanical hoa mai branches that create editorial depth
 * without ever obscuring the brand letters.
 */
export const TetWordmarkBackDecor: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div
    className={`tet-layer tet-wm-back${visible ? ' is-visible' : ''}`}
    aria-hidden="true"
  >
    <div className="tet-branch tet-branch-tl tet-sway-slow">
      <MaiBranchSVG variant="canopy-left" className="w-full h-auto" />
    </div>
    <div className="tet-branch tet-branch-tr tet-sway-alt">
      <MaiBranchSVG variant="canopy-right" className="w-full h-auto" />
    </div>
  </div>
);

/**
 * Layer 4 (z-index: 5, selectively IN FRONT of wordmark edges & portrait):
 * Subtle foreground blossom sprig, two small embossed red envelopes at the
 * frame periphery, and a restrained drift of golden mai petals.
 */
export const TetWordmarkFrontDecor: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div
    className={`tet-layer tet-wm-front${visible ? ' is-visible' : ''}`}
    aria-hidden="true"
  >
    {/* Selective foreground mai sprig overlapping far-left edge of D */}
    <div className="tet-fg-sprig tet-sway-gentle">
      <MaiBranchSVG variant="sprig" className="w-full h-auto" />
    </div>

    {/* Small premium red envelope accent tucked near upper-right edge */}
    <div className="tet-hero-lixi tet-float-slow">
      <RedEnvelopeSVG variant="classic" className="w-full h-auto drop-shadow-[0_12px_20px_rgba(23,19,19,0.38)]" />
    </div>

    {/* Subtle drifting golden mai petals (only 6 lightweight nodes) */}
    <div className="tet-petals">
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className="tet-petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.68)}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  </div>
);

/**
 * Restrained Vietnamese Lunar New Year 2027 editorial greeting.
 * Placed cleanly in the lower-right editorial margin on desktop and
 * above the scroll hint on mobile — never blocks navigation or CTAs.
 */
export const TetGreetingBadge: React.FC<{
  locale: 'en' | 'vi';
  visible: boolean;
}> = ({ locale, visible }) => {
  const copy = TET_2027_GREETING[locale];

  return (
    <aside
      className={`tet-greeting${visible ? ' is-visible' : ''}`}
      aria-label="Lunar New Year 2027 greeting"
    >
      <div className="tet-greeting-eyebrow">
        <span className="tet-greeting-dot" aria-hidden="true" />
        <span>{copy.eyebrow}</span>
      </div>
      <div className="tet-greeting-tagline">{copy.tagline}</div>
      <div className="tet-greeting-wish">{copy.wish}</div>
    </aside>
  );
};
