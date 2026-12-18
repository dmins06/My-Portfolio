import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from '../data/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const { personalInfo, t } = usePortfolioData();
  const sectionRef = useRef<HTMLElement | null>(null);

  const contactChannels = [
    {
      id: 'github',
      label: 'GitHub',
      value: `github.com/${personalInfo.githubUsername}`,
      href: personalInfo.githubUrl,
      icon: Github,
      cursor: 'GITHUB',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/dmins06',
      href: personalInfo.linkedinUrl,
      icon: Linkedin,
      cursor: 'LINKEDIN',
    },
    {
      id: 'email',
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      cursor: 'EMAIL',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal-item',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Top Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule px-6 sm:px-10 py-4 flex items-center">
          <span className="contact-reveal-item tech-label">{t.contact.sectionLabel}</span>
        </div>
        <div className="md:col-span-8 px-6 sm:px-10 py-4 flex items-center">
          <div className="contact-reveal-item flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ink animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-technical text-ink">
              {personalInfo.availability}
            </span>
          </div>
        </div>
      </div>

      {/* Main Editorial Callout */}
      <div className="p-6 sm:p-12 md:p-16 lg:p-20 border-b border-rule swiss-grid-bg">
        <div className="max-w-4xl space-y-8">
          <h2 className="contact-reveal-item font-mono text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-ink leading-[1.04]">
            {t.contact.headline}
          </h2>

          <div className="contact-reveal-item pt-2 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${personalInfo.email}`}
              data-cursor="EMAIL"
              className="group inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors duration-200"
            >
              <span>{personalInfo.email}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={personalInfo.cvUrl}
              download={personalInfo.cvFileName}
              data-cursor="DOWNLOAD"
              className="group inline-flex items-center gap-3 bg-paper text-ink px-7 py-4 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>{t.contact.downloadCv}</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* 3-Column Direct Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
        {contactChannels.map((channel) => {
          const IconComponent = channel.icon;
          return (
            <a
              key={channel.id}
              href={channel.href}
              target={channel.id === 'email' ? undefined : '_blank'}
              rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
              data-cursor={channel.cursor}
              className="contact-reveal-item group p-6 sm:p-10 flex flex-col justify-between bg-paper hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <div className="flex items-center justify-end mb-10">
                <IconComponent className="w-4 h-4 text-ink group-hover:text-paper transition-transform duration-200 group-hover:scale-110" />
              </div>

              <div className="space-y-2">
                <div className="font-mono text-2xl font-bold tracking-tight flex items-center justify-between">
                  <span>{channel.label}</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="font-mono text-xs text-muted group-hover:text-paper/75 truncate">
                  {channel.value}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
