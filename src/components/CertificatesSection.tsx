import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CertificateItem } from '../data/portfolioData';
import { usePortfolioData } from '../data/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

const IssuerMark: React.FC<{ type: CertificateItem['issuerLogoType'] }> = ({ type }) => {
  if (type === 'openai') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 shrink-0 text-ink group-hover:text-paper transition-colors"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="12 2.5 20.2 7.25 20.2 16.75 12 21.5 3.8 16.75 3.8 7.25" />
        <polygon points="12 7.5 15.9 9.75 15.9 14.25 12 16.5 8.1 14.25 8.1 9.75" />
      </svg>
    );
  }

  if (type === 'claude') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 shrink-0 text-ink group-hover:text-paper transition-colors"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
      </svg>
    );
  }

  if (type === 'ibm') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center border border-current px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest leading-none"
      >
        IBM
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0 text-ink group-hover:text-paper transition-colors"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
    </svg>
  );
};

export const CertificatesSection: React.FC = () => {
  const { certificates, t } = usePortfolioData();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert-header-reveal',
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
        '.cert-card-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.cert-divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'expo.out',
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
      id="certificates"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="cert-header-reveal tech-label">{t.certificates.sectionLabel}</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="cert-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.certificates.sectionHeading}
          </h2>
          <span className="cert-header-reveal font-mono text-xs uppercase tracking-technical text-muted">
            {t.certificates.sortedLabel}
          </span>
        </div>
      </div>

      {/* Balanced 2-Column Editorial Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {certificates.map((cert, idx) => {
          const isOddLast =
            certificates.length % 2 !== 0 && idx === certificates.length - 1;
          const isSecondToLastEven =
            certificates.length % 2 === 0 && idx === certificates.length - 2;

          return (
            <motion.a
              key={cert.id}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VERIFY"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`cert-card-reveal group flex flex-col justify-between p-6 sm:p-10 bg-paper hover:bg-ink hover:text-paper transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ink border-rule ${
                isOddLast ? 'md:col-span-2' : idx % 2 === 0 ? 'md:border-r' : ''
              } ${idx < certificates.length - 1 ? 'border-b' : ''} ${
                isSecondToLastEven ? 'md:border-b-0' : ''
              }`}
            >
            <div className="space-y-6">
              {/* Top Row: Index, Issuer Mark & Platform Badge */}
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-technical">
                <div className="flex items-center gap-3">
                  <span className="text-muted group-hover:text-paper/60 transition-colors">
                    {cert.index}
                  </span>
                  <IssuerMark type={cert.issuerLogoType} />
                </div>

                <span className="inline-flex items-center gap-1.5 border border-ink group-hover:border-paper/40 px-2.5 py-0.5 text-[10px] font-semibold text-ink group-hover:text-paper transition-colors">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{cert.platform}</span>
                </span>
              </div>

              {/* Issuer & Certificate Title */}
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-technical text-muted group-hover:text-paper/70 transition-colors">
                  {cert.issuer}
                </div>
                <h3 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-ink group-hover:text-paper leading-snug transition-colors">
                  {cert.title}
                </h3>
              </div>

              {/* Animated Divider Line */}
              <div className="cert-divider-line h-[1px] w-full bg-ink group-hover:bg-paper/40 origin-left transition-colors" />

              {/* Metadata Specification Rows */}
              <div className="space-y-2.5 font-mono text-xs pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-muted group-hover:text-paper/60 uppercase tracking-technical">
                    {t.certificates.issuedTo}
                  </span>
                  <span className="font-medium text-ink group-hover:text-paper">
                    {cert.recipient}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted group-hover:text-paper/60 uppercase tracking-technical">
                    {t.certificates.date}
                  </span>
                  <span className="font-medium text-ink group-hover:text-paper">
                    {cert.issuedDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Call-to-Action Bar */}
            <div className="mt-10 pt-6 border-t border-rule group-hover:border-paper/20 flex items-center justify-between font-mono text-xs uppercase tracking-technical transition-colors">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Award className="w-4 h-4" />
                <span>{t.certificates.verifyCredential}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
};
