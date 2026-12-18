import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from '../data/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  isReady: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isReady }) => {
  const { personalInfo, t } = usePortfolioData();
  const sectionRef = useRef<HTMLElement | null>(null);
  const visualClipRef = useRef<HTMLDivElement | null>(null);
  const avatarImgRef = useRef<HTMLImageElement | null>(null);
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (!isReady) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalInfo.rotatingTitles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isReady, personalInfo.rotatingTitles.length]);

  useEffect(() => {
    if (!isReady || !sectionRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal-line',
        { yPercent: 105, opacity: 0, rotateX: -15 },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.hero-rule-draw',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      if (visualClipRef.current) {
        gsap.fromTo(
          visualClipRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', y: 30 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'bottom 12%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      }

      if (avatarImgRef.current && sectionRef.current) {
        gsap.fromTo(
          avatarImgRef.current,
          { yPercent: 0, scale: 1 },
          {
            yPercent: 5,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isReady]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeRotatingTitle = personalInfo.rotatingTitles[titleIndex];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] border-x border-b border-rule swiss-grid-bg"
    >
      {/* Giant Editorial Wordmark Banner */}
      <div className="relative border-b border-rule px-4 sm:px-8 pt-8 pb-6 md:pt-12 md:pb-10 bg-paper/80">
        <div className="hero-rule-draw absolute bottom-0 left-0 h-[1px] w-full bg-ink/20 origin-left" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="overflow-hidden py-1">
            <h1 className="hero-reveal-line font-mono text-[16vw] sm:text-[13vw] lg:text-[148px] font-bold leading-[0.88] tracking-tighter text-ink select-none">
              {personalInfo.brand}
            </h1>
          </div>

          <div className="flex flex-col items-start md:items-end justify-end pb-1 space-y-1 font-mono text-xs uppercase tracking-technical text-muted">
            <div className="overflow-hidden">
              <div className="hero-reveal-line text-ink font-semibold">
                {personalInfo.name} — {personalInfo.fullName}
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="hero-reveal-line">
                {personalInfo.university} · {personalInfo.academicLevel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 12-Column Editorial Hero Content + Square Cutout Avatar */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Headline, Introduction & CTAs */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-rule p-6 sm:p-10 md:p-14 flex flex-col justify-between bg-paper/90">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={isReady ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2.5 border border-ink px-3 py-1 bg-ink text-paper">
                <span className="h-1.5 w-1.5 bg-paper animate-pulse" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-technical">
                  {personalInfo.primaryTitle}
                </span>
              </div>

              <div
                aria-label={`Focus role: ${activeRotatingTitle}`}
                className="inline-flex items-center gap-2 border border-ink px-3 py-1 bg-paper font-mono text-[11px] uppercase tracking-technical text-ink min-w-[168px]"
              >
                <span className="text-muted">{t.hero.trackPrefix}</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRotatingTitle}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="font-semibold"
                  >
                    {activeRotatingTitle}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="space-y-3">
              <div className="overflow-hidden">
                <div className="hero-reveal-line font-mono text-xs sm:text-sm uppercase tracking-technical text-muted">
                  {personalInfo.role}
                </div>
              </div>
              <div className="overflow-hidden">
                <h2 className="hero-reveal-line font-mono text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-ink leading-[1.08]">
                  {t.hero.headlineLine1}
                </h2>
              </div>
              <div className="overflow-hidden">
                <h3 className="hero-reveal-line font-mono text-2xl sm:text-4xl font-semibold tracking-tight text-ink/85 leading-[1.15]">
                  {t.hero.headlineLine2}
                </h3>
              </div>
            </div>

            <div className="overflow-hidden max-w-2xl">
              <p className="hero-reveal-line font-sans text-base sm:text-lg md:text-xl text-muted leading-relaxed">
                {personalInfo.introduction}
              </p>
            </div>
          </div>

          {/* CTAs: Explore Projects, About Me, Download CV */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pt-12 mt-12 border-t border-rule flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              onClick={(e) => scrollTo(e, 'work')}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors duration-200"
            >
              <span>{t.hero.exploreProjects}</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#experience"
              onClick={(e) => scrollTo(e, 'experience')}
              data-cursor="ABOUT"
              className="group inline-flex items-center gap-3 bg-paper text-ink px-6 py-4 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <span>{t.hero.aboutMe}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={personalInfo.cvUrl}
              download={personalInfo.cvFileName}
              data-cursor="DOWNLOAD"
              className="group inline-flex items-center gap-3 bg-paper text-ink px-6 py-4 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>{t.hero.downloadCv}</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Square 1:1 Framed Cutout Portrait */}
        <div className="lg:col-span-5 p-6 sm:p-10 flex items-center justify-center bg-paper/75">
          <motion.div
            ref={visualClipRef}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full border border-ink bg-paper overflow-hidden group"
          >
            <div className="relative w-full aspect-square swiss-dot-bg overflow-hidden flex items-end justify-center pt-3 px-3">
              <img
                ref={avatarImgRef}
                src={personalInfo.avatarUrl}
                alt="Le Hoang Duy Minh (Diminn) portrait"
                className="w-full h-full object-contain object-bottom select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="border-t border-ink bg-paper px-4 py-3 flex items-center justify-between font-mono text-xs group-hover:bg-ink group-hover:text-paper transition-colors duration-300">
              <span className="font-semibold">{personalInfo.fullName}</span>
              <span className="text-muted group-hover:text-paper/75 text-[11px] uppercase tracking-technical transition-colors duration-300">
                {personalInfo.primaryTitle}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
