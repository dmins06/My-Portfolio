import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isTouch, setIsTouch] = useState(true);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!hasFinePointer || prefersReduced) {
      setIsTouch(true);
      return;
    }

    setIsTouch(false);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target.closest('a, button, [role="button"]');

      if (labelEl) {
        const label = labelEl.getAttribute('data-cursor') || '';
        setCursorLabel(label);
        setIsHovered(true);
      } else if (interactiveEl) {
        setCursorLabel('');
        setIsHovered(true);
      } else {
        setCursorLabel('');
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (isTouch) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
        width: hasLabel ? 84 : isHovered ? 32 : 12,
        height: hasLabel ? 30 : isHovered ? 32 : 12,
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <div
        className={`flex h-full w-full items-center justify-center transition-colors duration-150 ${
          hasLabel
            ? 'bg-ink text-paper border border-ink px-2'
            : isHovered
            ? 'border border-ink bg-ink/10'
            : 'bg-ink'
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-technical uppercase whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </div>
    </motion.div>
  );
};
