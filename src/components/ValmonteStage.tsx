import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { usePortfolioData } from '../data/usePortfolioData';
import { LaptopProjectScreen } from './LaptopProjectScreen';
import {
  DEFAULT_ASSETS,
  TET_2027_ASSETS,
  isTet2027Theme,
  resolveSeasonalTheme,
} from '../seasonal/themeConfig';
import {
  TetGreetingBadge,
  TetWordmarkBackDecor,
  TetWordmarkFrontDecor,
} from '../seasonal/TetHeroDecor';
import { TetProjectDecor } from '../seasonal/TetProjectDecor';

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const HX = (u: string) =>
  'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u) + '&w=2048&q=85';

const SHARED_ASSETS = {
  casePlate: HX(CF + 'hf_20261204_135240_1f9d983c-0958-4d77-9e58-ccba9c43b525.png'),
  badge:
    'https://images.higgs.ai/?default=1&output=webp&url=' +
    encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') +
    '&w=1200&q=85',
  trans: '/laptop-spin.mp4',
};

interface ValmonteStageProps {
  isOverlayOpen: boolean;
  onOpenProfileDrawer: () => void;
  onOpenContactDrawer: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const BadgeInnerCard: React.FC<{
  avatarUrl: string;
  fullName: string;
  githubUsername: string;
  email: string;
  focusLabel: string;
  yearLabel?: string;
}> = ({ avatarUrl, fullName, githubUsername, email, focusLabel, yearLabel = '2026' }) => (
  <div className="card">
    <h4>
      STUDENT
      <br />
      CARD
    </h4>
    <div className="yr">{yearLabel}</div>
    <div className="role">DATA SCIENCE AND AI</div>
    <div
      className="ph"
      style={{
        backgroundImage: `url(${avatarUrl})`,
      }}
    />
    <div className="row">
      <span>NAME</span>
      <b>{fullName}</b>
    </div>
    <div className="row">
      <span>FOCUS</span>
      <b>{focusLabel}</b>
    </div>
    <div className="row">
      <span>GH</span>
      <b>@{githubUsername}</b>
    </div>
    <div className="row">
      <span>EMAIL</span>
      <b>{email}</b>
    </div>
  </div>
);

export const ValmonteStage: React.FC<ValmonteStageProps> = ({
  isOverlayOpen,
  onOpenProfileDrawer,
  onOpenContactDrawer,
  onOpenCaseStudy,
}) => {
  const { locale, toggleLocale, personalInfo, projects, t } = usePortfolioData();
  const isVi = locale === 'vi';
  const seasonalTheme = useMemo(() => resolveSeasonalTheme(), []);
  const isTet = isTet2027Theme(seasonalTheme);
  const heroAssets = isTet ? TET_2027_ASSETS : DEFAULT_ASSETS;

  useEffect(() => {
    document.documentElement.dataset.seasonalTheme = seasonalTheme;
    return () => {
      delete document.documentElement.dataset.seasonalTheme;
    };
  }, [seasonalTheme]);

  const [caseIndex, setCaseIndex] = useState(0);
  const [modeState, setModeState] = useState<'hero' | 'case'>('hero');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const plateRef = useRef<HTMLImageElement | null>(null);
  const wmRef = useRef<SVGSVGElement | null>(null);
  const cutRef = useRef<HTMLImageElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const scriptRef = useRef<HTMLDivElement | null>(null);
  const transRef = useRef<HTMLVideoElement | null>(null);
  const casePlateRef = useRef<HTMLImageElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const screenInnerRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);

  // Mobile-only copies
  const mWmRef = useRef<SVGSVGElement | null>(null);
  const mScriptRef = useRef<HTMLDivElement | null>(null);
  const mBadgeWrapRef = useRef<HTMLDivElement | null>(null);
  const mBadgeInnerRef = useRef<HTMLDivElement | null>(null);

  // Viewport-pinned UI refs
  const tag1Ref = useRef<HTMLButtonElement | null>(null);
  const tag2Ref = useRef<HTMLButtonElement | null>(null);
  const tag3Ref = useRef<HTMLButtonElement | null>(null);
  const tag4Ref = useRef<HTMLButtonElement | null>(null);
  const tagLangRef = useRef<HTMLButtonElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const ticketRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLDivElement | null>(null);

  // Mutable engine state
  const modeRef = useRef<'hero' | 'case'>('hero');
  const caseIdxRef = useRef(0);
  const busyRef = useRef(false);
  const targetModeRef = useRef<'hero' | 'case'>('hero');
  const transitionCleanupRef = useRef<(() => void) | null>(null);
  const timersRef = useRef(new Set<number>());
  const swayAnimRef = useRef<Animation | null>(null);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isOverlayOpenRef = useRef(isOverlayOpen);
  const projectsCountRef = useRef(projects.length);

  isOverlayOpenRef.current = isOverlayOpen;
  projectsCountRef.current = projects.length;

  const isRM = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dur = (ms: number) => (isRM() ? 0 : ms);

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer);
      callback();
    }, delay);
    timersRef.current.add(timer);
    return timer;
  }, []);

  useEffect(() => () => {
    transitionCleanupRef.current?.();
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current.clear();
    document.body.classList.remove('busy', 'is-case');
  }, []);

  const setBusy = useCallback((val: boolean) => {
    busyRef.current = val;
    document.body.classList.toggle('busy', val);
  }, []);

  const fitHero = useCallback((p: { s: number; x: number; y: number }) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    if (W <= 820) return;
    const { s, x, y } = p;
    const vl = Math.max(0, -x / s);
    const vr = Math.min(1440, (W - x) / s);
    const pad = 18 / s;

    if (wmRef.current) {
      wmRef.current.style.left = `${vl + 0.6 * pad}px`;
      wmRef.current.style.width = `${Math.max(400, vr - vl - 1.2 * pad)}px`;
    }
    if (badgeRef.current) {
      const vb = Math.min(810, (H - y) / s);
      badgeRef.current.style.left = `${Math.min(986, vr - pad - 417)}px`;
      badgeRef.current.style.top = `${Math.min(-165, vb - 56 / s - 935)}px`;
    }
    if (scriptRef.current) {
      scriptRef.current.style.left = `${vl + pad + 70}px`;
    }
  }, []);

  const pose = useCallback((m: 'hero' | 'case') => {
    const W = window.innerWidth;
    const H = window.innerHeight;

    if (W > 820) {
      const cover = Math.max(W / 1440, H / 810);
      const u = Math.min(W / 1440, H / 900);
      if (m === 'hero') {
        const s = cover;
        return { s, x: (W - 1440 * s) / 2, y: 0 };
      }
      const top = 66 * u;
      const fit = (H - top - 28 * u) / (762 - 79);
      let s: number;
      let y: number;
      if (fit >= cover) {
        s = cover;
        y = Math.min(0, Math.max(H - 810 * s, top - 79 * s));
      } else {
        s = fit;
        y = top - 79 * fit;
      }
      return { s, x: (W - 1440 * s) / 2, y };
    }

    // Mobile / tablet (<= 820px)
    if (m === 'hero') {
      const s = Math.min(W / 650, (0.62 * H) / 810);
      return { s, x: W / 2 - 805 * s, y: H - 790 * s };
    }
    const navH = 0.022 * H + 42 + 22;
    const ticketH = ticketRef.current?.getBoundingClientRect().height || 165;
    const descH = descRef.current?.getBoundingClientRect().height || 80;
    const uiBottom = 62 + ticketH + 18 + Math.max(60, descH) + 14;
    const s = Math.min((W - 28) / 905, Math.max(0.2, (H - navH - uiBottom) / (762 - 95)));
    return { s, x: W / 2 - 720 * s, y: H - navH - 762 * s };
  }, []);

  const place = useCallback(
    (m: 'hero' | 'case') => {
      const frame = frameRef.current;
      const stage = stageRef.current;
      if (!frame || !stage) return;

      const W = window.innerWidth;
      const isMobile = W <= 820;

      frame.classList.toggle('d-fade', !isMobile);
      frame.classList.toggle('m-fade', isMobile);
      frame.classList.toggle('m-case', m === 'case');
      stage.classList.toggle('m-case', m === 'case');

      if (isMobile) {
        const mbW = mBadgeWrapRef.current?.getBoundingClientRect().width || W * 0.27;
        const th = ticketRef.current?.getBoundingClientRect().height || 165;
        document.documentElement.style.setProperty('--mbs', String(mbW / 582));
        document.documentElement.style.setProperty('--th', `${th}px`);
      }

      const p = pose(m);
      frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;

      if (!isMobile && m === 'hero') {
        fitHero(p);
      }
    },
    [fitHero, pose]
  );

  const startSway = useCallback(() => {
    if (isRM()) return;
    swayAnimRef.current?.cancel();
    const target = window.innerWidth <= 820 ? mBadgeInnerRef.current : badgeRef.current;
    if (!target) return;
    swayAnimRef.current = target.animate(
      [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
      {
        duration: 3200,
        iterations: Infinity,
        direction: 'alternate',
        easing: 'ease-in-out',
        composite: window.innerWidth <= 820 ? 'add' : 'replace',
      }
    );
    if (document.hidden || isOverlayOpenRef.current) swayAnimRef.current.pause();
  }, []);

  const stopSway = useCallback(() => {
    swayAnimRef.current?.cancel();
    swayAnimRef.current = null;
  }, []);

  useEffect(() => {
    const syncAmbientMotion = () => {
      const paused = document.hidden || isOverlayOpenRef.current;
      if (stageRef.current) stageRef.current.dataset.paused = String(paused);
      const sway = swayAnimRef.current;
      if (!sway) return;
      if (paused) sway.pause();
      else if (modeRef.current === 'hero' && !busyRef.current) sway.play();
    };
    syncAmbientMotion();
    document.addEventListener('visibilitychange', syncAmbientMotion);
    return () => document.removeEventListener('visibilitychange', syncAmbientMotion);
  }, [isOverlayOpen]);

  const handleBadgeHover = useCallback(() => {
    if (modeRef.current !== 'hero' || isRM() || !badgeRef.current) return;
    badgeRef.current.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)' },
        { transform: 'rotate(4deg)' },
        { transform: 'rotate(-2deg)' },
        { transform: 'rotate(0deg)' },
      ],
      {
        duration: 1400,
        easing: 'ease-out',
        composite: 'add',
      }
    );
  }, []);

  const playFlash = useCallback((peak: number, durationMs: number) => {
    const fl = flashRef.current;
    if (!fl || isRM()) return;
    fl.getAnimations().forEach((a) => a.cancel());
    fl.animate([{ opacity: 0 }, { opacity: peak, offset: 0.22 }, { opacity: 0 }], {
      duration: durationMs,
      easing: 'ease-out',
      fill: 'forwards',
    });
  }, []);

  const caseIn = useCallback((first: boolean) => {
    const ticket = ticketRef.current;
    const desc = descRef.current;
    const isMob = window.innerWidth <= 820;

    if (ticket) {
      ticket.getAnimations().forEach((a) => a.cancel());
      const baseX = isMob ? 'translateX(-50%) ' : '';
      ticket.animate(
        [
          { opacity: 0, transform: `${baseX}translateY(-60px) rotate(-6deg)` },
          { opacity: 1, transform: `${baseX}translateY(6px) rotate(1.2deg)`, offset: 0.7 },
          { opacity: 1, transform: `${baseX}translateY(0) rotate(0deg)` },
        ],
        {
          duration: dur(800),
          delay: first ? dur(150) : 0,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both',
        }
      );
    }

    if (desc) {
      const children = Array.from(desc.children) as HTMLElement[];
      children.forEach((el, k) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: dur(600),
            delay: dur((first ? 250 : 80) + k * 70),
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'both',
          }
        );
      });
    }
  }, []);

  const caseOut = useCallback(() => {
    const ticket = ticketRef.current;
    const desc = descRef.current;
    const isMob = window.innerWidth <= 820;

    if (ticket) {
      ticket.getAnimations().forEach((a) => a.cancel());
      const baseX = isMob ? 'translateX(-50%) ' : '';
      ticket.animate(
        [
          { opacity: 1, transform: `${baseX}translateY(0) rotate(0deg)` },
          { opacity: 0, transform: `${baseX}translateY(-40px) rotate(4deg)` },
        ],
        {
          duration: dur(380),
          easing: 'cubic-bezier(.5,0,.75,0)',
          fill: 'forwards',
        }
      );
    }

    if (desc) {
      const children = Array.from(desc.children) as HTMLElement[];
      children.forEach((el, k) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          {
            duration: dur(300),
            delay: dur(k * 40),
            easing: 'cubic-bezier(.5,0,.75,0)',
            fill: 'forwards',
          }
        );
      });
    }
  }, []);

  const heroOut = useCallback(() => {
    stopSway();
    // Both responsive copies must leave, including the currently hidden copy.

    const opts: KeyframeAnimationOptions = {
      duration: dur(380),
      easing: 'cubic-bezier(.5,0,.75,0)',
      fill: 'forwards',
    };

    [wmRef.current, mWmRef.current, scriptRef.current, mScriptRef.current,
      badgeRef.current, mBadgeWrapRef.current].forEach((el) =>
      el?.getAnimations().forEach((animation) => animation.cancel())
    );

    [wmRef.current, mWmRef.current].forEach((el) => el?.animate(
      [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-40px)' },
      ],
      opts
    ));

    [scriptRef.current, mScriptRef.current].forEach((el) =>
      el?.animate([{ opacity: 1 }, { opacity: 0 }], opts)
    );

    [badgeRef.current, mBadgeWrapRef.current].forEach((el) => el?.animate(
      [
        { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
        { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
      ],
      opts
    ));
  }, [stopSway]);

  const heroIn = useCallback(() => {
    const isMob = window.innerWidth <= 820;
    const wm = isMob ? mWmRef.current : wmRef.current;
    const sc = isMob ? mScriptRef.current : scriptRef.current;
    const bg = isMob ? mBadgeWrapRef.current : badgeRef.current;

    wm?.getAnimations().forEach((a) => a.cancel());
    wm?.animate(
      [
        { opacity: 0, transform: 'translateY(40px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: dur(700), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
    );

    sc?.getAnimations().forEach((a) => a.cancel());
    sc?.animate(
      [
        { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
      ],
      {
        duration: dur(700),
        delay: dur(250),
        easing: 'cubic-bezier(.5,0,.3,1)',
        fill: 'both',
      }
    );

    if (bg) {
      bg.getAnimations().forEach((a) => a.cancel());
      const drop = bg.animate(
        [
          { opacity: 0, transform: 'translateY(-110%) rotate(6deg)' },
          { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
          { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
        ],
        {
          duration: dur(1100),
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'forwards',
        }
      );
      drop.onfinish = () => {
        if (modeRef.current === 'hero') startSway();
      };
    }
  }, [startSway]);

  const arriveCase = useCallback(() => {
    modeRef.current = 'case';
    setModeState('case');
    caseIdxRef.current = 0;
    setCaseIndex(0);
    document.body.classList.add('is-case');

    if (plateRef.current) plateRef.current.style.visibility = 'hidden';
    if (cutRef.current) {
      cutRef.current.getAnimations().forEach((a) => a.cancel());
      cutRef.current.style.opacity = '0';
    }
    if (screenRef.current) {
      screenRef.current.getAnimations().forEach((a) => a.cancel());
      screenRef.current.style.opacity = '1';
    }

    playFlash(0.55, 600);

    if (screenInnerRef.current) {
      screenInnerRef.current.getAnimations().forEach((a) => a.cancel());
      screenInnerRef.current.animate(
        [
          { opacity: 0, transform: 'scale(1.06)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: dur(700), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
      );
    }

    // Recalculate mobile case pose once ticket is populated
    requestAnimationFrame(() => {
      if (window.innerWidth <= 820) place('case');
      caseIn(true);
    });

    schedule(() => {
      setBusy(false);
      frameRef.current?.classList.remove('glide');
    }, dur(950));
  }, [caseIn, place, playFlash, schedule, setBusy]);

  const toCase = useCallback(() => {
    if (busyRef.current || modeRef.current === 'case') return;
    setBusy(true);
    targetModeRef.current = 'case';
    heroOut();

    schedule(() => {
      const trans = transRef.current;
      const plate = plateRef.current;
      const cut = cutRef.current;
      const casePlate = casePlateRef.current;
      const frame = frameRef.current;
      let finished = false;
      let started = false;
      let watchdog = 0;
      let frameRequest = 0;
      let handoff: Animation | undefined;

      const cleanup = () => {
        window.clearTimeout(watchdog);
        timersRef.current.delete(watchdog);
        if (trans) {
          trans.removeEventListener('ended', finishDive);
          trans.removeEventListener('error', finishDive);
          if (frameRequest) trans.cancelVideoFrameCallback(frameRequest);
          trans.pause();
        }
      };
      transitionCleanupRef.current = () => {
        finished = true;
        cleanup();
        handoff?.cancel();
      };

      const startDive = (withVideo: boolean) => {
        if (started || finished) return;
        started = true;
        document.documentElement.style.setProperty('--glide', '1.35s');
        frame?.classList.add('glide');
        place('case');

        const keyframes: Keyframe[] = [
          { transform: 'scale(1) translateZ(0)', opacity: 1 },
          { transform: 'scale(1.75) translateZ(0)', opacity: 1, offset: 0.55 },
          { transform: 'scale(1.95) translateZ(0)', opacity: 0 },
        ];
        [plate, cut].forEach((el) => {
          if (!el) return;
          el.style.visibility = 'visible';
          el.style.transformOrigin = '67% 55%';
          el.getAnimations().forEach((a) => a.cancel());
          el.animate(keyframes, {
            duration: dur(420), easing: 'cubic-bezier(.55,0,.35,1)', fill: 'forwards',
          });
        });
        if (withVideo && trans) {
          trans.getAnimations().forEach((a) => a.cancel());
          trans.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: dur(260), easing: 'ease-out', fill: 'forwards',
          });
        }
      };

      // Keep the final decoded frame visible until the still has faded over it.
      // Neither playback startup nor completion is inferred from wall-clock time.
      function finishDive() {
        if (finished) return;
        if (!started) startDive(false);
        finished = true;
        cleanup();
        casePlate?.getAnimations().forEach((a) => a.cancel());
        const settle = () => {
          [plate, cut].forEach((el) => {
            if (!el) return;
            el.getAnimations().forEach((a) => a.cancel());
            el.style.transform = '';
            el.style.transformOrigin = '50% 50%';
          });
          if (plate) { plate.style.visibility = 'hidden'; plate.style.opacity = ''; }
          if (cut) cut.style.opacity = '0';
          if (casePlate) {
            casePlate.style.opacity = '1';
            casePlate.style.transform = '';
          }
          if (trans) {
            trans.getAnimations().forEach((a) => a.cancel());
            trans.style.opacity = '0';
          }
          transitionCleanupRef.current = null;
          arriveCase();
        };
        if (casePlate && !isRM()) {
          handoff = casePlate.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 320, easing: 'ease-in-out', fill: 'forwards',
          });
          handoff.onfinish = settle;
        } else {
          settle();
        }
      }

      // Remove the retained reverse fade before replaying the scene.
      casePlate?.getAnimations().forEach((a) => a.cancel());
      if (casePlate) casePlate.style.opacity = '0';
      if (isRM()) {
        place('case');
        finishDive();
        return;
      }
      if (!trans || trans.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        startDive(false);
        // Overlap the fallback still with the portrait fade; never expose an empty frame.
        watchdog = schedule(finishDive, 170);
        return;
      }

      trans.playbackRate = 1;
      trans.currentTime = 0;
      trans.addEventListener('ended', finishDive);
      trans.addEventListener('error', finishDive);
      trans.play().then(() => {
        if (finished) { trans.pause(); return; }
        if ('requestVideoFrameCallback' in trans) {
          frameRequest = trans.requestVideoFrameCallback(() => startDive(true));
        } else {
          startDive(true);
        }
      }).catch(finishDive);
      // Recovery only: allow decoding/buffering time beyond the actual clip duration.
      watchdog = schedule(finishDive, Math.max(4000, (trans.duration || 0) * 1000 + 2500));
    }, dur(260));
  }, [arriveCase, heroOut, place, schedule, setBusy]);

  const toHero = useCallback(() => {
    if (busyRef.current || modeRef.current === 'hero') return;
    setBusy(true);
    targetModeRef.current = 'hero';
    caseOut();

    if (screenRef.current) {
      screenRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: dur(260),
        easing: 'ease-out',
        fill: 'forwards',
      });
    }

    document.body.classList.remove('is-case');
    modeRef.current = 'hero';
    setModeState('hero');

    document.documentElement.style.setProperty('--glide', '0.85s');
    frameRef.current?.classList.add('glide');
    place('hero');

    if (plateRef.current) {
      plateRef.current.style.visibility = 'visible';
      plateRef.current.style.transformOrigin = '67% 55%';
      plateRef.current.getAnimations().forEach((a) => a.cancel());
      plateRef.current.animate(
        [
          { transform: 'scale(1.14) translateZ(0)', opacity: 0.65 },
          { transform: 'scale(1) translateZ(0)', opacity: 1 },
        ],
        { duration: dur(820), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
      );
    }

    if (cutRef.current) {
      cutRef.current.style.transformOrigin = '67% 55%';
      cutRef.current.getAnimations().forEach((a) => a.cancel());
      cutRef.current.animate(
        [
          { opacity: 0, transform: 'scale(1.14) translateZ(0)' },
          { opacity: 1, transform: 'scale(1) translateZ(0)' },
        ],
        {
          duration: dur(820),
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'forwards',
        }
      );
    }

    if (casePlateRef.current) {
      casePlateRef.current.getAnimations().forEach((a) => a.cancel());
      casePlateRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: dur(680),
        easing: 'cubic-bezier(.65,0,.35,1)',
        fill: 'forwards',
      });
    }

    schedule(() => {
      heroIn();
    }, dur(220));

    schedule(() => {
      setBusy(false);
      frameRef.current?.classList.remove('glide');
    }, dur(920));
  }, [caseOut, heroIn, place, schedule, setBusy]);

  const swapTo = useCallback(
    (nextIdx: number) => {
      if (busyRef.current || modeRef.current !== 'case') return;
      setBusy(true);

      caseOut();
      if (screenInnerRef.current) {
        screenInnerRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: dur(350),
          easing: 'ease-out',
          fill: 'forwards',
        });
      }

      schedule(() => {
        caseIdxRef.current = nextIdx;
        setCaseIndex(nextIdx);
        playFlash(0.35, 420);

        if (screenInnerRef.current) {
          screenInnerRef.current.getAnimations().forEach((a) => a.cancel());
          screenInnerRef.current.animate(
            [
              { opacity: 0, transform: 'scale(1.04)' },
              { opacity: 1, transform: 'scale(1)' },
            ],
            { duration: dur(500), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
          );
        }

        requestAnimationFrame(() => {
          if (window.innerWidth <= 820) place('case');
          caseIn(false);
        });

        schedule(() => {
          setBusy(false);
        }, dur(520));
      }, dur(360));
    },
    [caseIn, caseOut, place, playFlash, schedule, setBusy]
  );

  const goNext = useCallback(() => {
    if (modeRef.current === 'hero') {
      toCase();
    } else {
      const next = (caseIdxRef.current + 1) % projectsCountRef.current;
      swapTo(next);
    }
  }, [swapTo, toCase]);

  const goPrev = useCallback(() => {
    if (modeRef.current !== 'case') return;
    if (caseIdxRef.current === 0) {
      toHero();
    } else {
      swapTo(caseIdxRef.current - 1);
    }
  }, [swapTo, toHero]);

  // Entrance sequence (once, with fonts + plate ready + 2.5s race + 4s failsafe)
  useEffect(() => {
    place('hero');

    const runEntrance = () => {
      if (document.documentElement.dataset.in === '1') return;
      document.documentElement.dataset.in = '1';

      const preEls = Array.from(document.querySelectorAll('.pre')) as HTMLElement[];
      if (isRM()) {
        preEls.forEach((el) => {
          el.classList.remove('pre');
          el.style.opacity = '';
        });
        return;
      }

      const tags = [
        tag1Ref.current,
        tag2Ref.current,
        tag3Ref.current,
        tag4Ref.current,
        tagLangRef.current,
      ].filter(Boolean) as HTMLElement[];

      tags.forEach((el, i) => {
        el.classList.remove('pre');
        el.animate(
          [
            { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 700,
            delay: 120 + i * 80,
            easing: 'cubic-bezier(.3,1.5,.5,1)',
            fill: 'both',
          }
        );
      });

      const isMob = window.innerWidth <= 820;
      const wm = isMob ? mWmRef.current : wmRef.current;
      const sc = isMob ? mScriptRef.current : scriptRef.current;
      const bg = isMob ? mBadgeWrapRef.current : badgeRef.current;

      // Clear .pre on hidden counterpart too so resize works seamlessly
      [wmRef.current, mWmRef.current, scriptRef.current, mScriptRef.current, badgeRef.current, mBadgeWrapRef.current].forEach(
        (el) => el?.classList.remove('pre')
      );

      wm?.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0)' },
        ],
        {
          duration: 1100,
          delay: 260,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both',
        }
      );

      sc?.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        {
          duration: 900,
          delay: 1050,
          easing: 'cubic-bezier(.5,0,.3,1)',
          fill: 'both',
        }
      );

      if (bg) {
        const drop = bg.animate(
          [
            { opacity: 0, transform: 'translateY(-120%) rotate(8deg)' },
            { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
            { opacity: 1, transform: 'translateY(0) rotate(1.6deg)', offset: 0.8 },
            { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
          ],
          {
            duration: 1500,
            delay: 700,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'both',
          }
        );
        drop.onfinish = () => {
          if (modeRef.current === 'hero') startSway();
        };
      }

      if (hintRef.current) {
        hintRef.current.classList.remove('pre');
        hintRef.current.animate([{ opacity: 0 }, { opacity: 0.85 }], {
          duration: 600,
          delay: 1800,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both',
        });
      }
    };

    const plateReady = new Promise<void>((resolve) => {
      const img = plateRef.current;
      if (!img || img.complete) return resolve();
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const timeoutRace = new Promise<void>((resolve) => schedule(resolve, 2500));

    Promise.race([Promise.all([fontsReady, plateReady]), timeoutRace]).then(() => {
      requestAnimationFrame(runEntrance);
    });

    const failsafe = schedule(runEntrance, 4000);
    return () => {
      window.clearTimeout(failsafe);
      stopSway();
    };
  }, [place, schedule, startSway, stopSway]);

  // Coalesce viewport events into one reflow per frame (rotation/browser chrome).
  useEffect(() => {
    let wasMobile = window.innerWidth <= 820;
    let resizeFrame = 0;
    const onResize = () => {
      if (resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        frameRef.current?.classList.remove('glide');
        place(targetModeRef.current);
        const isMobile = window.innerWidth <= 820;
        if (isMobile !== wasMobile) {
          if (targetModeRef.current === 'hero') heroIn();
          else if (modeRef.current === 'case') caseIn(false);
          wasMobile = isMobile;
        }
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(resizeFrame);
    };
  }, [caseIn, heroIn, place]);

  // Input capture: wheel, touch, keyboard
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (isOverlayOpenRef.current) return;
      e.preventDefault();
      if (busyRef.current) return;
      if (Math.abs(e.deltaY) < 18) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 900) return;
      wheelLockRef.current = now;

      if (e.deltaY > 0) {
        goNext();
      } else {
        goPrev();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (isOverlayOpenRef.current) return;
      if (e.touches.length !== 1) return;
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isOverlayOpenRef.current || !touchStartRef.current) return;
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (busyRef.current) return;
      const tEnd = e.changedTouches[0];
      const dx = tEnd.clientX - start.x;
      const dy = tEnd.clientY - start.y;

      if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy <= -40) goNext();
        else if (dy >= 40) goPrev();
      } else if (modeRef.current === 'case') {
        if (dx <= -40) goNext();
        else if (dx >= 40) goPrev();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isOverlayOpenRef.current) return;
      if (busyRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight' && modeRef.current === 'case') {
        e.preventDefault();
        goNext();
      } else if (
        e.key === 'ArrowUp' ||
        e.key === 'PageUp' ||
        (e.key === 'ArrowLeft' && modeRef.current === 'case')
      ) {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goNext, goPrev]);

  const activeProject = projects[caseIndex] || projects[0];
  const caseNumberLabel = `${String(caseIndex + 1).padStart(2, '0')} / ${String(
    projects.length
  ).padStart(2, '0')}`;

  return (
    <div ref={stageRef} className="stage" data-seasonal-theme={seasonalTheme}>
      {/* ===================================================
          PHOTOGRAPHIC SCENE FRAME (1440x810 units)
         =================================================== */}
      <div ref={frameRef} className="frame d-fade">
        <img
          ref={plateRef}
          className="plate"
          src={heroAssets.plate}
          alt={isTet ? 'DIMINN Tet 2027 studio hero stage' : 'Studio hero stage'}
          decoding="async"
        />

        {/* Layer 1: Background botanical hoa mai branches BEHIND wordmark */}
        {isTet && <TetWordmarkBackDecor visible={modeState === 'hero'} />}

        {/* Layer 2: Giant wordmark BEHIND cutout */}
        <svg
          ref={wmRef}
          className="wm pre"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-label="DIMINN"
        >
          <defs>
            <linearGradient id="wmGradDesktop" x1="0" y1="0" x2="0" y2="1">
              {isTet ? (
                <>
                  <stop offset="0%" stopColor="#F7EFE8" stopOpacity="1" />
                  <stop offset="52%" stopColor="#F5DFB0" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#C9A45C" stopOpacity="0.34" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="50%" stopColor="#f8ece4" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ead3c1" stopOpacity="0.28" />
                </>
              )}
            </linearGradient>
          </defs>
          <text
            x="14"
            y="214"
            textLength="1412"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wmGradDesktop)"
            fontFamily="'Inter Tight', sans-serif"
            fontWeight="900"
            fontSize="268"
            letterSpacing="-6"
          >
            DIMINN
          </text>
        </svg>

        {/* Layer 3: Pixel-aligned cutout IN FRONT of wordmark */}
        <img
          ref={cutRef}
          className="cut"
          src={heroAssets.cut}
          alt=""
          aria-hidden="true"
          decoding="async"
        />

        {/* Layer 4: Selective foreground blossoms, red envelopes & drifting petals */}
        {isTet && <TetWordmarkFrontDecor visible={modeState === 'hero'} />}

        {/* Lanyard ID Badge */}
        <div ref={badgeRef} className="badge pre">
          <img src={SHARED_ASSETS.badge} alt="Diminn Engineer ID Lanyard" decoding="async" />
          <BadgeInnerCard
            avatarUrl={personalInfo.avatarUrl}
            fullName="Le Hoang Duy Minh // Diminn"
            githubUsername={personalInfo.githubUsername}
            email={personalInfo.email}
            focusLabel="DATA ENG"
            yearLabel={isTet ? '2027' : '2026'}
          />
          <div className="hit" onPointerEnter={handleBadgeHover} />
        </div>

        {/* Handwritten Script */}
        <div ref={scriptRef} className="script pre">
          data-engineering
        </div>

        {/* Native preload avoids duplicate Blob fetches and StrictMode source races. */}
        <video
          ref={transRef}
          className="trans"
          src={SHARED_ASSETS.trans}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
        />

        {/* Case Plate (Laptop dead-centre) */}
        <img
          ref={casePlateRef}
          className="caseplate"
          src={SHARED_ASSETS.casePlate}
          alt="Portfolio showcase laptop"
          decoding="async"
        />

        {/* Per-project bespoke Vietnamese Tet 2027 scene decorations */}
        {isTet && (
          <TetProjectDecor
            visualType={activeProject.visualType}
            visible={modeState === 'case'}
          />
        )}

        {/* Laptop Screen */}
        <div ref={screenRef} className="screen">
          <div ref={screenInnerRef} className="absolute inset-0 w-full h-full">
            <LaptopProjectScreen
              project={activeProject}
              onOpenCaseStudy={onOpenCaseStudy}
              labels={{
                projectDetails: t.projects.projectDetails,
                github: t.projects.github,
                liveDemo: t.projects.liveDemo,
                clickNextCase: t.projects.clickNextCase,
              }}
            />
          </div>
          <div ref={flashRef} className="flash" />
        </div>

        {/* Screen click hit area (top portion above action bar) -> next case */}
        <div
          className="screen-hit"
          onClick={goNext}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              goNext();
            }
          }}
          role="button"
          tabIndex={modeState === 'case' ? 0 : -1}
          aria-label="Next project case"
        />
      </div>

      {/* ===================================================
          VIEWPORT-PINNED UI LAYER (.ui)
         =================================================== */}
      <div className="ui">
        {/* Mobile-only Hero Copies */}
        <svg
          ref={mWmRef}
          className="m-only m-wm pre"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wmGradMobile" x1="0" y1="0" x2="0" y2="1">
              {isTet ? (
                <>
                  <stop offset="0%" stopColor="#F7EFE8" stopOpacity="1" />
                  <stop offset="52%" stopColor="#F5DFB0" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#C9A45C" stopOpacity="0.34" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="50%" stopColor="#f8ece4" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ead3c1" stopOpacity="0.3" />
                </>
              )}
            </linearGradient>
          </defs>
          <text
            x="10"
            y="210"
            textLength="1420"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wmGradMobile)"
            fontFamily="'Inter Tight', sans-serif"
            fontWeight="900"
            fontSize="268"
            letterSpacing="-6"
          >
            DIMINN
          </text>
        </svg>

        <div ref={mScriptRef} className="m-only m-script pre" aria-hidden="true">
          data-engineering
        </div>

        <div ref={mBadgeWrapRef} className="m-only m-badge pre" aria-hidden="true">
          <div ref={mBadgeInnerRef} className="badge">
            <img src={SHARED_ASSETS.badge} alt="" decoding="async" />
            <BadgeInnerCard
              avatarUrl={personalInfo.avatarUrl}
              fullName="Le Hoang Duy Minh // Diminn"
              githubUsername={personalInfo.githubUsername}
              email={personalInfo.email}
              focusLabel="DATA ENG"
              yearLabel={isTet ? '2027' : '2026'}
            />
          </div>
        </div>

        {/* Floating White Nav Tags */}
        <button ref={tag1Ref} type="button" className="tag t1 pre" onClick={toHero}>
          {isVi ? 'trang chủ' : 'my studio'}
        </button>

        <button ref={tag2Ref} type="button" className="tag t2 pre" onClick={toCase}>
          {isVi ? `dự án (${String(projects.length).padStart(2, '0')})` : 'portfolio'}
        </button>

        <button
          ref={tag3Ref}
          type="button"
          className="tag t3 pre"
          onClick={onOpenProfileDrawer}
        >
          {isVi ? 'hồ sơ & kỹ năng' : 'profile & stack'}
        </button>

        <button
          ref={tag4Ref}
          type="button"
          className="tag t4 pre"
          onClick={onOpenContactDrawer}
        >
          {isVi ? 'liên hệ & cv' : 'contact & cv'}
        </button>

        <button
          ref={tagLangRef}
          type="button"
          className="tag t-lang pre"
          onClick={toggleLocale}
          title={t.nav.switchLanguage}
        >
          {isVi ? 'EN' : 'VI'}
        </button>

        {/* Centre Logo in Case Mode */}
        <button type="button" className="center-logo" onClick={toHero}>
          {isTet ? (
            <>
              DIMINN <span className="tet-center-edition">· TẾT 2027</span>
            </>
          ) : (
            'DIMINN'
          )}
        </button>

        {/* Restrained Lunar New Year 2027 Editorial Greeting (Hero Mode only) */}
        {isTet && <TetGreetingBadge locale={locale} visible={modeState === 'hero'} />}

        {/* Scroll Hint (Hero Mode) */}
        <div ref={hintRef} className="hint pre">
          <div className="line" />
          <span>{isVi ? 'cuộn để xem dự án' : 'scroll into the work'}</span>
        </div>

        {/* Punched Paper Ticket Card (Case Mode) */}
        <div ref={ticketRef} className="ticket">
          <span className="hole h1" />
          <span className="hole h2" />
          <span className="hole h3" />
          <span className="hole h4" />
          <h2>{activeProject.title.toUpperCase()}</h2>
          <div className="rows">
            <div>
              {activeProject.projectCode} // {activeProject.role.split('|')[0].trim()}
            </div>
            <div>{activeProject.category.split('·')[0].trim()}</div>
            <div>
              {activeProject.year} // {activeProject.statusBadge}
            </div>
          </div>
        </div>

        {/* Case Description (Left) */}
        <div ref={descRef} className="desc">
          <div className="k">// {activeProject.title.toLowerCase()}</div>
          <p>— {activeProject.subtitle}.</p>
          <div className="num">{caseNumberLabel}</div>
          <button
            type="button"
            className="case-cta"
            onClick={() => onOpenCaseStudy(activeProject)}
          >
            <span>{t.projects.projectDetails}</span>
            <ArrowUpRight className="w-[14px] h-[14px]" />
          </button>
        </div>

        {/* Prev / Next Case Buttons */}
        <button
          type="button"
          className={`nav-case prev${caseIndex === 0 ? ' dim' : ''}`}
          onClick={goPrev}
          aria-label="Previous case"
        >
          <span className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="lbl">
            {isVi ? (
              <>
                dự án <br />
                trước
              </>
            ) : (
              <>
                previous <br />
                case
              </>
            )}
          </span>
        </button>

        <button
          type="button"
          className="nav-case next"
          onClick={goNext}
          aria-label="Next case"
        >
          <span className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="lbl">
            {isVi ? (
              <>
                dự án <br />
                tiếp theo
              </>
            ) : (
              <>
                next <br />
                case
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};
