import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioData } from '../data/usePortfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { t } = usePortfolioData();
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 100);
      }, 150);
      return () => clearTimeout(timer);
    }

    let current = 0;
    const interval = setInterval(() => {
      const increment = current < 65 ? Math.floor(Math.random() * 8) + 4 : Math.floor(Math.random() * 4) + 2;
      current = Math.min(100, current + increment);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 650);
        }, 220);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink text-paper p-6 md:p-12 select-none"
          aria-label="Loading DIMINN portfolio"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-paper/15 pb-4 font-mono text-[11px] tracking-technical uppercase">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 bg-paper" />
              <span>DIMINN</span>
            </div>
            <span className="text-paper/60">HO CHI MINH CITY, VN</span>
          </div>

          {/* Center Brand Reveal */}
          <div className="my-auto py-12">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-technical text-paper/60 mb-3"
              >
                {t.preloader.subtitle}
              </motion.div>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter"
              >
                DIMINN.
              </motion.h1>
            </div>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="space-y-4">
            <div className="flex items-end justify-between font-mono">
              <div className="text-[11px] uppercase tracking-technical text-paper/60">
                {t.preloader.portfolio}
              </div>
              <div className="text-4xl sm:text-6xl font-bold tabular-nums leading-none">
                {String(progress).padStart(3, '0')}
                <span className="text-lg sm:text-2xl text-paper/50 ml-1">%</span>
              </div>
            </div>

            <div className="h-[1px] w-full bg-paper/20 overflow-hidden">
              <motion.div
                className="h-full bg-paper"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
