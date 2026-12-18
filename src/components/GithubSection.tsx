import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GitCommit, RefreshCw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from '../data/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-paper border border-rule',
  1: 'bg-[#D4D4D0] border border-[#C0C0BC]',
  2: 'bg-[#8E8E8A] border border-[#7A7A76]',
  3: 'bg-[#454543] border border-[#333331]',
  4: 'bg-ink border border-ink',
};

function buildEmptyCalendarGrid(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  const today = new Date();
  const totalDays = 52 * 7;
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - totalDays + 1);

  let currentWeek: ContributionDay[] = [];
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    currentWeek.push({
      date: d.toISOString().split('T')[0],
      count: 0,
      level: 0,
    });
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  return weeks;
}

export const GithubSection: React.FC = () => {
  const { personalInfo, t } = usePortfolioData();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [weeks, setWeeks] = useState<ContributionDay[][]>(() => buildEmptyCalendarGrid());
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'live' | 'unverified'>('loading');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function fetchRealGithubContributions() {
      setStatus('loading');
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${personalInfo.githubUsername}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('API request failed');

        const data: ContributionApiResponse = await res.json();
        if (!isMounted) return;

        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          const recentDays = data.contributions.slice(-364);
          const groupedWeeks: ContributionDay[][] = [];
          for (let i = 0; i < recentDays.length; i += 7) {
            groupedWeeks.push(recentDays.slice(i, i + 7));
          }

          const total =
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : recentDays.reduce((acc, item) => acc + (item.count || 0), 0);

          setWeeks(groupedWeeks);
          setTotalContributions(total);
          setStatus('live');
        } else {
          setStatus('unverified');
        }
      } catch {
        if (!isMounted) return;
        setStatus('unverified');
      }
    }

    fetchRealGithubContributions();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [personalInfo.githubUsername]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gh-reveal-item',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.gh-week-col',
        { opacity: 0, scaleY: 0.35 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.45,
          stagger: 0.008,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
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
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="gh-reveal-item tech-label">{t.github.sectionLabel}</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="gh-reveal-item font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.github.sectionHeading}
          </h2>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GITHUB"
            className="gh-reveal-item inline-flex items-center gap-2 border border-ink bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-technical text-ink hover:bg-ink hover:text-paper transition-colors self-start sm:self-end"
          >
            <span>github.com/{personalInfo.githubUsername}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Contribution Matrix Container */}
      <div className="p-6 sm:p-10 md:p-12 space-y-6">
        <div className="gh-reveal-item flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rule pb-4 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <GitCommit className="w-4 h-4 text-ink" />
            {status === 'loading' && (
              <span className="uppercase tracking-technical text-muted flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                {t.github.loading}
              </span>
            )}
            {status === 'live' && totalContributions !== null && (
              <span className="uppercase tracking-technical text-ink font-semibold">
                {totalContributions} {t.github.contributionsLastYear}
              </span>
            )}
            {status === 'unverified' && (
              <span className="uppercase tracking-technical text-muted">
                @{personalInfo.githubUsername}
              </span>
            )}
          </div>

          {hoveredDay && (
            <div className="font-mono text-[11px] uppercase tracking-technical text-ink">
              {hoveredDay.date} — {hoveredDay.count} {t.github.contributionsSuffix}
            </div>
          )}
        </div>

        {/* Scrollable Monochrome Contribution Grid */}
        <div className="gh-reveal-item overflow-x-auto pb-2">
          <div className="min-w-[740px] border border-ink p-4 bg-paper">
            <div className="grid grid-flow-col auto-cols-fr gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="gh-week-col grid grid-rows-7 gap-[3px] origin-bottom">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={
                        status === 'live'
                          ? `${day.date}: ${day.count} contributions`
                          : `${day.date}`
                      }
                      className={`w-full aspect-square transition-transform duration-150 hover:scale-125 ${
                        LEVEL_CLASSES[day.level]
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Matrix Legend */}
        <div className="gh-reveal-item flex items-center justify-end gap-2 pt-2 font-mono text-[11px] uppercase tracking-technical text-muted">
          <span>{t.github.less}</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`inline-block w-3 h-3 ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>{t.github.more}</span>
        </div>
      </div>
    </section>
  );
};
