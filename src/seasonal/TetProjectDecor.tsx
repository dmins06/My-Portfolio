import React from 'react';
import { ProjectItem } from '../data/portfolioData';
import { MaiBranchSVG, RedEnvelopeSVG } from './TetArtwork';

interface TetProjectDecorProps {
  visualType: ProjectItem['visualType'];
  visible: boolean;
}

/**
 * Per-project bespoke Vietnamese Tet 2027 scene composition around the
 * dead-centre showcase laptop. Every project has a distinct, restrained
 * arrangement of hoa mai branches and embossed red envelopes that never
 * obstructs the laptop display, action bar, ticket, or navigation controls.
 */
export const TetProjectDecor: React.FC<TetProjectDecorProps> = ({ visualType, visible }) => {
  return (
    <div
      className={`tet-case-decor tet-case-${visualType}${visible ? ' is-visible' : ''}`}
      aria-hidden="true"
    >
      {visualType === 'petrotwin' && (
        <>
          {/* Upper-left subtle flowering mai branch framing the laptop boundary */}
          <div className="tet-case-item tet-sway-gentle" style={{ left: '126px', top: '40px', width: '210px', transform: 'rotate(-8deg)' }}>
            <MaiBranchSVG variant="sprig" className="w-full h-auto" />
          </div>
          {/* Small embossed red envelope resting neatly beside mid-right laptop bezel (clear of ticket & next button) */}
          <div className="tet-case-item tet-float-slow" style={{ right: '154px', top: '382px', width: '60px', transform: 'rotate(11deg)' }}>
            <RedEnvelopeSVG variant="classic" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(23,19,19,0.42)]" />
          </div>
        </>
      )}

      {visualType === 'drone-analytics' && (
        <>
          {/* Delicate mai sprig entering from mid-right edge above next-case button */}
          <div className="tet-case-item tet-sway-alt" style={{ right: '52px', top: '364px', width: '205px', transform: 'scaleX(-1) rotate(-8deg)' }}>
            <MaiBranchSVG variant="sprig" className="w-full h-auto" />
          </div>
          {/* Minimalist gold-foil red envelope near top-left bezel */}
          <div className="tet-case-item tet-float-slow" style={{ left: '188px', top: '112px', width: '56px', transform: 'rotate(-10deg)' }}>
            <RedEnvelopeSVG variant="minimal" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(23,19,19,0.42)]" />
          </div>
        </>
      )}

      {visualType === 'agentix' && (
        <>
          {/* Restrained golden mai canopy along upper-right scene edge */}
          <div className="tet-case-item tet-sway-slow" style={{ right: '86px', top: '22px', width: '256px', opacity: 0.92 }}>
            <MaiBranchSVG variant="canopy-right" className="w-full h-auto" />
          </div>
          {/* Paired angled red envelopes beside mid-right laptop edge (clear of ticket & next button) */}
          <div className="tet-case-item tet-float-slow" style={{ right: '164px', top: '386px', width: '56px', transform: 'rotate(10deg)' }}>
            <RedEnvelopeSVG variant="seal" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(23,19,19,0.42)]" />
          </div>
          <div className="tet-case-item" style={{ right: '132px', top: '410px', width: '50px', transform: 'rotate(24deg)', opacity: 0.92 }}>
            <RedEnvelopeSVG variant="minimal" className="w-full h-auto drop-shadow-[0_12px_18px_rgba(23,19,19,0.38)]" />
          </div>
        </>
      )}

      {visualType === 'minh-harness' && (
        <>
          {/* Sculptural flowering mai branch curving along upper-left */}
          <div className="tet-case-item tet-sway-slow" style={{ left: '84px', top: '28px', width: '266px', opacity: 0.92 }}>
            <MaiBranchSVG variant="canopy-left" className="w-full h-auto" />
          </div>
          {/* Single gold-sealed red envelope tucked near mid-right bezel */}
          <div className="tet-case-item tet-float-slow" style={{ right: '158px', top: '392px', width: '58px', transform: 'rotate(-8deg)' }}>
            <RedEnvelopeSVG variant="seal" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(23,19,19,0.42)]" />
          </div>
        </>
      )}

      {visualType === 'resuvo' && (
        <>
          {/* Delicate editorial mai branch framing upper-left boundary */}
          <div className="tet-case-item tet-sway-gentle" style={{ left: '116px', top: '46px', width: '216px', transform: 'rotate(4deg)' }}>
            <MaiBranchSVG variant="sprig" className="w-full h-auto" />
          </div>
          {/* Upright editorial red envelope integrated cleanly at mid-right bezel */}
          <div className="tet-case-item tet-float-slow" style={{ right: '158px', top: '378px', width: '60px', transform: 'rotate(7deg)' }}>
            <RedEnvelopeSVG variant="classic" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(23,19,19,0.42)]" />
          </div>
        </>
      )}
    </div>
  );
};
