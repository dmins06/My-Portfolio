import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TechnicalMiniDiagram: React.FC<{ type: SkillCategory['diagramType'] }> = ({ type }) => {
  if (type === 'timeseries') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <line x1="8" y1="32" x2="252" y2="32" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="2 2" />
        <polyline
          fill="none"
          stroke="#111111"
          strokeWidth="1.5"
          points="10,48 45,36 80,42 115,20 150,28 185,14 220,22 250,10"
        />
        {[
          [10, 48],
          [45, 36],
          [80, 42],
          [115, 20],
          [150, 28],
          [185, 14],
          [220, 22],
          [250, 10],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.2" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        ))}
      </svg>
    );
  }

  if (type === 'pipeline') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <rect x="10" y="16" width="54" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="20" y="35" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
          EXTRACT
        </text>
        <line x1="64" y1="32" x2="102" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="102" y="16" width="56" height="32" fill="#111111" />
        <text x="112" y="35" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#FAFAF8">
          TRANSFORM
        </text>
        <line x1="158" y1="32" x2="196" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="196" y="16" width="54" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="212" y="35" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
          LOAD
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 64"
      className="w-full h-14 border border-rule bg-paper p-2"
      aria-hidden="true"
    >
      {[16, 32, 48].map((y1, i) =>
        [20, 44].map((y2, j) => (
          <line
            key={`l1-${i}-${j}`}
            x1="36"
            y1={y1}
            x2="130"
            y2={y2}
            stroke="#CCCCCC"
            strokeWidth="1"
          />
        ))
      )}
      {[20, 44].map((y1, i) => (
        <line
          key={`l2-${i}`}
          x1="130"
          y1={y1}
          x2="224"
          y2="32"
          stroke="#111111"
          strokeWidth="1.2"
        />
      ))}
      {[16, 32, 48].map((y, idx) => (
        <circle key={`n1-${idx}`} cx="36" cy={y} r="4" fill="#FAFAF8" stroke="#111111" strokeWidth="1.4" />
      ))}
      {[20, 44].map((y, idx) => (
        <circle key={`n2-${idx}`} cx="130" cy={y} r="5" fill="#111111" />
      ))}
      <rect x="214" y="22" width="20" height="20" fill="#FAFAF8" stroke="#111111" strokeWidth="1.4" />
    </svg>
  );
};

export const StackSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Section header reveal
      gsap.fromTo(
        '.stack-header-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Column cards staggered slide-up
      gsap.fromTo(
        '.stack-col-card',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.stack-divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.stack-cell-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.03,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="stack-header-reveal tech-label">TECHNICAL STACK</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden">
          <h2 className="stack-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Technical Stack.
          </h2>
        </div>
      </div>

      {/* 3-Column Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-rule">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="stack-col-card flex flex-col justify-between p-6 sm:p-10 hover:bg-paper/60 transition-colors"
          >
            <div className="space-y-6">
              {/* Top Index */}
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-technical text-muted">
                <span>{category.index}</span>
              </div>

              {/* Category Title */}
              <h3 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {category.title}
              </h3>

              {/* Animated Divider Line */}
              <div className="stack-divider-line h-[1px] w-full bg-ink origin-left" />

              {/* Category Description */}
              <p className="font-sans text-sm text-muted leading-relaxed">
                {category.description}
              </p>

              {/* Technical Mini Schematic */}
              <div className="pt-1">
                <TechnicalMiniDiagram type={category.diagramType} />
              </div>
            </div>

            {/* Strict Monochrome Skill Grid */}
            <div className="mt-8 pt-6 border-t border-rule">
              <div className="grid grid-cols-2 border-t border-l border-rule">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ x: 2 }}
                    className="stack-cell-reveal border-r border-b border-rule px-3.5 py-3 flex items-center bg-paper hover:bg-ink hover:text-paper transition-colors duration-150"
                  >
                    <span className="font-mono text-xs font-medium tracking-tight">
                      {skill}
                    </span>
                  </motion.div>
                ))}
                {category.skills.length % 2 !== 0 && (
                  <div className="border-r border-b border-rule px-3.5 py-3 bg-paper/50" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
