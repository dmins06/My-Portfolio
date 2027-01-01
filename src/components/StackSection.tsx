import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SkillCategory } from '../data/portfolioData';
import { usePortfolioData } from '../data/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

const TechnicalMiniDiagram: React.FC<{ type: SkillCategory['diagramType'] }> = ({ type }) => {
  if (type === 'pipeline') {
    return (
      <svg
        viewBox="0 0 560 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        {[
          { x: 10, w: 96, label: 'COLLECT', dark: false },
          { x: 128, w: 96, label: 'CLEAN / NORM', dark: false },
          { x: 246, w: 98, label: 'VALIDATE', dark: true },
          { x: 366, w: 86, label: 'QUARANTINE', dark: false },
          { x: 472, w: 78, label: 'DB / BI', dark: false },
        ].map((node, idx, arr) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y="14"
              width={node.w}
              height="36"
              fill={node.dark ? '#111111' : '#FAFAF8'}
              stroke="#111111"
              strokeWidth="1.2"
            />
            <text
              x={node.x + node.w / 2}
              y="35"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              fontWeight={node.dark ? '700' : '600'}
              fill={node.dark ? '#FAFAF8' : '#111111'}
            >
              {node.label}
            </text>
            {idx < arr.length - 1 && (
              <line
                x1={node.x + node.w}
                y1="32"
                x2={arr[idx + 1].x}
                y2="32"
                stroke="#111111"
                strokeWidth="1.2"
              />
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'code') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <rect x="12" y="14" width="236" height="36" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="24" y="36" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#111111">
          &gt; py · sql · ts · js
        </text>
      </svg>
    );
  }

  if (type === 'database') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <rect x="18" y="14" width="66" height="36" fill="#111111" />
        <text x="51" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#FAFAF8">
          TABLES
        </text>
        <line x1="84" y1="32" x2="118" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="118" y="14" width="124" height="36" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="180" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
          MIGRATIONS + RLS
        </text>
      </svg>
    );
  }

  if (type === 'automation') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <circle cx="38" cy="32" r="10" fill="#FAFAF8" stroke="#111111" strokeWidth="1.3" />
        <text x="38" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#111111">
          CRON
        </text>
        <line x1="48" y1="32" x2="96" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="96" y="18" width="68" height="28" fill="#111111" />
        <text x="130" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#FAFAF8">
          CI GATES
        </text>
        <line x1="164" y1="32" x2="206" y2="32" stroke="#111111" strokeWidth="1.2" />
        <circle cx="218" cy="32" r="10" fill="#FAFAF8" stroke="#111111" strokeWidth="1.3" />
        <text x="218" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#111111">
          RUN
        </text>
      </svg>
    );
  }

  if (type === 'ml') {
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
  }

  if (type === 'fullstack') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <rect x="14" y="16" width="66" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="47" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
          CLIENT UI
        </text>
        <line x1="80" y1="32" x2="106" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="106" y="16" width="62" height="32" fill="#111111" />
        <text x="137" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#FAFAF8">
          FASTAPI
        </text>
        <line x1="168" y1="32" x2="194" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="194" y="16" width="52" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="220" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
          DATA
        </text>
      </svg>
    );
  }

  if (type === 'agent') {
    return (
      <svg
        viewBox="0 0 260 64"
        className="w-full h-14 border border-rule bg-paper p-2"
        aria-hidden="true"
      >
        <rect x="10" y="16" width="54" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="37" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#111111">
          ORCH
        </text>
        <line x1="64" y1="32" x2="86" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="86" y="16" width="66" height="32" fill="#111111" />
        <text x="119" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#FAFAF8">
          LLM/TOOLS
        </text>
        <line x1="152" y1="32" x2="174" y2="32" stroke="#111111" strokeWidth="1.2" />
        <rect x="174" y="16" width="76" height="32" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="212" y="35" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#111111">
          VERIFY+ATIF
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
      <circle cx="130" cy="18" r="7" fill="#111111" />
      <line x1="130" y1="25" x2="54" y2="42" stroke="#111111" strokeWidth="1.2" />
      <line x1="130" y1="25" x2="130" y2="42" stroke="#111111" strokeWidth="1.2" />
      <line x1="130" y1="25" x2="206" y2="42" stroke="#111111" strokeWidth="1.2" />
      <circle cx="54" cy="46" r="5" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
      <circle cx="130" cy="46" r="5" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
      <circle cx="206" cy="46" r="5" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
    </svg>
  );
};

export const StackSection: React.FC = () => {
  const { skillCategories, t } = usePortfolioData();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        '.stack-col-card',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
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
          stagger: 0.12,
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
          stagger: 0.025,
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

  const primaryCategory = skillCategories.find((cat) => cat.featured);
  const secondaryCategories = skillCategories.filter((cat) => !cat.featured);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="stack-header-reveal tech-label">{t.stack.sectionLabel}</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="stack-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.stack.sectionHeading}
          </h2>
          <span className="stack-header-reveal font-mono text-xs uppercase tracking-technical text-muted">
            {t.stack.subLabel}
          </span>
        </div>
      </div>

      {/* Primary Focus Band: 01 Data Engineering & Analytics */}
      {primaryCategory && (
        <div className="stack-col-card border-b border-rule p-6 sm:p-10 md:p-12 swiss-grid-bg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-technical text-muted">
                  {primaryCategory.index} // {t.stack.primaryFocus}
                </span>
                <span className="border border-ink bg-ink text-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-technical">
                  {t.stack.coreSpecialty}
                </span>
              </div>

              <h3 className="font-mono text-2xl sm:text-4xl font-bold tracking-tight text-ink">
                {primaryCategory.title}
              </h3>

              <div className="stack-divider-line h-[1.5px] w-full bg-ink origin-left" />

              <p className="font-sans text-sm sm:text-base text-muted leading-relaxed">
                {primaryCategory.description}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <TechnicalMiniDiagram type={primaryCategory.diagramType} />

              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-rule">
                {primaryCategory.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ x: 2 }}
                    className="stack-cell-reveal border-r border-b border-rule px-3.5 py-3.5 flex items-center bg-paper hover:bg-ink hover:text-paper transition-colors duration-150"
                  >
                    <span className="font-mono text-xs font-semibold tracking-tight">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Secondary Editorial Grid (Categories 02+) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {secondaryCategories.map((category, idx) => {
          const total = secondaryCategories.length;
          const mdLastRowStart = Math.floor((total - 1) / 2) * 2;
          const lgLastRowStart = Math.floor((total - 1) / 3) * 3;
          return (
            <div
              key={category.id}
              className={`stack-col-card flex flex-col justify-between p-6 sm:p-10 hover:bg-paper/60 transition-colors border-rule ${
                idx < total - 1 ? 'border-b' : ''
              } ${idx % 2 === 0 ? 'md:border-r' : 'md:border-r-0'} ${
                idx >= mdLastRowStart ? 'md:border-b-0' : 'md:border-b'
              } ${(idx + 1) % 3 !== 0 ? 'lg:border-r' : 'lg:border-r-0'} ${
                idx >= lgLastRowStart ? 'lg:border-b-0' : 'lg:border-b'
              }`}
            >
            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-technical text-muted">
                <span>{category.index}</span>
              </div>

              <h3 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-ink">
                {category.title}
              </h3>

              <div className="stack-divider-line h-[1px] w-full bg-ink origin-left" />

              <p className="font-sans text-sm text-muted leading-relaxed">
                {category.description}
              </p>

              <div className="pt-1">
                <TechnicalMiniDiagram type={category.diagramType} />
              </div>
            </div>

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
          );
        })}
      </div>
    </section>
  );
};
