import React, { useEffect, useRef } from 'react';
import { Download, FolderGit2, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION_ENTRY, PERSONAL_INFO, TIMELINE_ENTRIES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        '.exp-header-reveal',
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

      // Left Education card reveal
      gsap.fromTo(
        '.exp-left-reveal',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Progressive vertical timeline line draw on scroll
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          }
        );
      }

      // Timeline items slide in (both scroll down & scroll up)
      gsap.fromTo(
        '.timeline-entry-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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
      id="experience"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Top Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="exp-header-reveal tech-label">EDUCATION &amp; EXPERIENCE</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="exp-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Education &amp; Projects.
          </h2>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={PERSONAL_INFO.cvUrl}
            download={PERSONAL_INFO.cvFileName}
            data-cursor="DOWNLOAD"
            className="exp-header-reveal inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-3 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors self-start sm:self-end"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV (PDF)</span>
          </motion.a>
        </div>
      </div>

      {/* Main Split: Left Education / Right Project Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Education (UTH) */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-rule p-6 sm:p-10 md:p-12 flex flex-col justify-between bg-paper">
          <div className="exp-left-reveal space-y-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 border border-ink px-3 py-1">
                <GraduationCap className="w-3.5 h-3.5 text-ink" />
                <span className="font-mono text-[11px] uppercase tracking-technical text-ink">
                  EDUCATION
                </span>
              </div>
              <span className="font-mono text-xs uppercase tracking-technical text-muted">
                {EDUCATION_ENTRY.period}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-snug">
                {EDUCATION_ENTRY.institution}
              </h3>
              <div className="font-mono text-sm font-semibold text-ink">
                {EDUCATION_ENTRY.title}
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-muted pt-1">
                <MapPin className="w-3.5 h-3.5 text-ink" />
                <span>{EDUCATION_ENTRY.location}</span>
              </div>
            </div>

            <p className="font-sans text-sm sm:text-base text-muted leading-relaxed pt-2 border-t border-rule">
              {EDUCATION_ENTRY.description}
            </p>

            {/* Core Coursework / Highlights */}
            <div className="space-y-2.5 pt-2">
              <div className="tech-label">KEY COURSEWORK</div>
              <ul className="space-y-2 border-t border-rule pt-3">
                {EDUCATION_ENTRY.highlights.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-xs text-ink flex items-start gap-2.5"
                  >
                    <span className="text-muted select-none">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Info Table */}
            <div className="border-t border-rule divide-y divide-rule font-mono text-xs pt-2">
              <div className="py-3 flex items-center justify-between">
                <span className="text-muted uppercase tracking-technical">STUDENT</span>
                <span className="text-ink font-semibold">{PERSONAL_INFO.fullName}</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-muted uppercase tracking-technical">MAJOR</span>
                <span className="text-ink font-semibold">{PERSONAL_INFO.major}</span>
              </div>
            </div>

            <div className="pt-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                data-cursor="DOWNLOAD"
                className="w-full inline-flex items-center justify-center gap-2.5 border border-ink bg-paper text-ink px-5 py-3.5 font-mono text-xs uppercase tracking-technical hover:bg-ink hover:text-paper transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Full CV</span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Right Column: Project Experience Timeline (Separate from Education) */}
        <div className="lg:col-span-7 p-6 sm:p-10 md:p-12">
          <div className="timeline-entry-reveal mb-8 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 border border-ink px-3 py-1">
              <FolderGit2 className="w-3.5 h-3.5 text-ink" />
              <span className="font-mono text-[11px] uppercase tracking-technical text-ink">
                PROJECT EXPERIENCE
              </span>
            </div>
            <span className="font-mono text-xs uppercase tracking-technical text-muted">
              2026
            </span>
          </div>

          <div className="relative ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-12">
            {/* Background Guide Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-rule" />
            {/* Scroll-Animated Ink Line */}
            <div
              ref={timelineLineRef}
              className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-ink origin-top"
            />

            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div key={entry.id} className="timeline-entry-reveal relative group">
                <span
                  className={`absolute -left-[28px] sm:-left-[44px] top-1.5 h-2.5 w-2.5 border border-ink transition-transform duration-300 group-hover:scale-125 ${
                    idx === 0 ? 'bg-ink' : 'bg-paper group-hover:bg-ink'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-rule">
                  <span className="font-mono text-xs font-semibold uppercase tracking-technical text-ink">
                    {entry.institution}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-technical text-muted">
                    {entry.period}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {entry.title}
                  </h4>
                </div>

                <p className="mt-3 font-sans text-sm sm:text-base text-muted leading-relaxed">
                  {entry.description}
                </p>

                <ul className="mt-4 space-y-1.5 pt-3 border-t border-rule/70">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs text-ink flex items-start gap-2.5"
                    >
                      <span className="text-muted select-none">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
