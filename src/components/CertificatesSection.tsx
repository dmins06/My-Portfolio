import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const CertificatesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Section header reveal (both scroll down & scroll up)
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

      // Certificate cards staggered entrance
      gsap.fromTo(
        '.cert-card-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Divider line draw
      gsap.fromTo(
        '.cert-divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.14,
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
          <span className="cert-header-reveal tech-label">CERTIFICATIONS</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden">
          <h2 className="cert-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Verified Certifications.
          </h2>
        </div>
      </div>

      {/* 3-Column Editorial Certificates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-rule">
        {CERTIFICATES.map((cert) => (
          <motion.a
            key={cert.id}
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VERIFY"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="cert-card-reveal group flex flex-col justify-between p-6 sm:p-10 bg-paper hover:bg-ink hover:text-paper transition-colors duration-200 focus:outline-none"
          >
            <div className="space-y-6">
              {/* Top Row: Index & Platform Badge */}
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-technical">
                <span className="text-muted group-hover:text-paper/60 transition-colors">
                  {cert.index}
                </span>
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
                    ISSUED TO
                  </span>
                  <span className="font-medium text-ink group-hover:text-paper">
                    {cert.recipient}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted group-hover:text-paper/60 uppercase tracking-technical">
                    DATE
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
                <span>View Credential</span>
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
