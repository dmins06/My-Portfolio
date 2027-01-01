import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  GitCommit,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolioData } from '../data/usePortfolioData';
import { CompetitionCard } from './CompetitionCard';

export type StudioDrawerMode = 'profile' | 'contact' | null;

interface StudioDrawerProps {
  mode: StudioDrawerMode;
  onClose: () => void;
  onOpenProjectById?: (projectId: string) => void;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const GH_LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: '#efe3da',
  1: '#e4b8ac',
  2: '#c97b77',
  3: '#9a3642',
  4: '#5e0e1e',
};

const GithubMiniCalendar: React.FC<{
  username: string;
  githubUrl: string;
  labels: {
    loading: string;
    contributionsLastYear: string;
    less: string;
    more: string;
  };
}> = ({ username, githubUrl, labels }) => {
  const [weeks, setWeeks] = useState<ContributionDay[][]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('failed');
        return res.json() as Promise<ContributionApiResponse>;
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          const recent = data.contributions.slice(-364);
          const grouped: ContributionDay[][] = [];
          for (let i = 0; i < recent.length; i += 7) {
            grouped.push(recent.slice(i, i + 7));
          }
          setWeeks(grouped);
          setTotal(
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : recent.reduce((sum, d) => sum + (d.count || 0), 0)
          );
          setStatus('live');
        } else {
          setStatus('fallback');
        }
      })
      .catch(() => {
        if (active) setStatus('fallback');
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  return (
    <div className="bg-white border border-[#dfcbc0] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.12em] text-[#6b0d21] font-semibold">
          <GitCommit className="w-4 h-4" />
          <span>
            {status === 'loading'
              ? labels.loading
              : total !== null
              ? `${total.toLocaleString()} ${labels.contributionsLastYear}`
              : `@${username}`}
          </span>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-[0.1em] text-[#4a0d18] hover:underline"
        >
          @{username}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {weeks.length > 0 ? (
        <div className="overflow-x-auto pb-2">
          <div className="inline-flex gap-[3px] min-w-max">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count}`}
                    className="w-[10px] h-[10px] rounded-[1px]"
                    style={{ backgroundColor: GH_LEVEL_COLORS[day.level] }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] font-mono-tech uppercase tracking-[0.12em] text-[#6c4a50]">
            <span>{labels.less}</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className="w-[10px] h-[10px] inline-block rounded-[1px]"
                style={{ backgroundColor: GH_LEVEL_COLORS[lvl] }}
              />
            ))}
            <span>{labels.more}</span>
          </div>
        </div>
      ) : (
        <div className="text-xs text-[#6c4a50] font-mono-tech">
          github.com/{username}
        </div>
      )}
    </div>
  );
};

export const StudioDrawer: React.FC<StudioDrawerProps> = ({
  mode,
  onClose,
  onOpenProjectById,
}) => {
  const {
    locale,
    personalInfo,
    skillCategories,
    educationEntry,
    timelineEntries,
    certificates,
    competitions,
    t,
  } = usePortfolioData();

  const [activeTab, setActiveTab] = useState<'about' | 'stack' | 'certs' | 'competitions'>('about');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const isVi = locale === 'vi';

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          key="studio-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#26060d]/70 backdrop-blur-[4px] flex justify-end"
        >
          <motion.aside
            key={mode}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-scroll relative w-full max-w-[780px] h-full bg-[#f7efe8] text-[#1a0b0f] shadow-2xl flex flex-col overflow-hidden border-l border-[#d8bfb2]"
          >
            {/* Top Burgundy Studio Header */}
            <div className="bg-gradient-to-r from-[#4a0d18] via-[#6b0d21] to-[#821f2d] text-white px-6 sm:px-8 py-5 flex items-center justify-between shrink-0">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#f0d6c6]">
                  {mode === 'profile'
                    ? `${personalInfo.fullName} // ${personalInfo.academicLevel}`
                    : `${t.contact.sectionLabel} // ${personalInfo.location}`}
                </div>
                <h2 className="font-anton text-3xl sm:text-4xl tracking-tight uppercase mt-1 leading-none">
                  {mode === 'profile'
                    ? isVi
                      ? 'HỒ SƠ, KỸ NĂNG & CHỨNG CHỈ'
                      : 'PROFILE, STACK & CREDENTIALS'
                    : isVi
                    ? 'LIÊN HỆ & TẢI CV'
                    : 'CONTACT & RESUME'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.modal.close}
                className="w-10 h-10 bg-white text-[#0d0f0e] flex items-center justify-center shadow-[0_3px_0_rgba(0,0,0,0.28)] hover:-translate-y-0.5 transition-transform cursor-pointer border-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Sub-tabs */}
            {mode === 'profile' && (
              <div
                role="tablist"
                aria-label={isVi ? 'Mục hồ sơ' : 'Profile sections'}
                className="bg-[#efe3da] border-b border-[#dfcbc0] px-6 sm:px-8 py-3 flex flex-wrap items-center gap-2 shrink-0"
              >
                {[
                  { id: 'about' as const, label: isVi ? '01 / Giới thiệu & Kinh nghiệm' : '01 / About & Experience' },
                  { id: 'stack' as const, label: isVi ? '02 / Năng lực Công nghệ' : '02 / Technical Stack' },
                  { id: 'certs' as const, label: isVi ? '03 / Chứng chỉ & GitHub' : '03 / Certificates & GitHub' },
                  { id: 'competitions' as const, label: t.competitions.tabLabel },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] cursor-pointer border transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#4a0d18] text-white border-[#4a0d18] shadow-[0_2px_0_rgba(0,0,0,0.25)]'
                        : 'bg-white text-[#1a0b0f] border-[#d8bfb2] hover:bg-[#f9f3ee]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
              {mode === 'profile' && activeTab === 'about' && (
                <>
                  {/* About Card */}
                  <section className="bg-white border border-[#dfcbc0] p-6 relative shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#c8a89a] pb-4 mb-5">
                      <div className="flex items-center gap-4">
                        <img
                          src={personalInfo.avatarUrl}
                          alt={personalInfo.fullName}
                          className="w-16 h-16 rounded-sm object-cover object-top bg-[#efe3da] border border-[#dfcbc0]"
                        />
                        <div>
                          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#821f2d] font-semibold">
                            {t.experience.aboutMeBadge}
                          </div>
                          <h3 className="text-xl font-extrabold tracking-tight text-[#1a0b0f]">
                            {personalInfo.fullName} ({personalInfo.name})
                          </h3>
                          <p className="text-xs text-[#6c4a50] font-medium mt-0.5">
                            {personalInfo.role}
                          </p>
                        </div>
                      </div>
                      <a
                        href={personalInfo.cvUrl}
                        download={personalInfo.cvFileName}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#4a0d18] text-white text-xs font-bold uppercase tracking-[0.08em] no-underline hover:bg-[#821f2d] transition-colors shadow-[0_3px_0_rgba(0,0,0,0.2)]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.experience.downloadCvPdf}</span>
                      </a>
                    </div>

                    <div className="space-y-3 text-sm leading-relaxed text-[#2e161b]">
                      {personalInfo.aboutParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-5 border-t border-[#efe3da]">
                      <div className="bg-[#f7efe8] p-3 border border-[#e6d5ca]">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                          {t.experience.careerPriority}
                        </div>
                        <div className="text-sm font-bold text-[#4a0d18] mt-1">
                          {t.experience.careerPriorityValue}
                        </div>
                      </div>
                      <div className="bg-[#f7efe8] p-3 border border-[#e6d5ca]">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                          {t.experience.secondary}
                        </div>
                        <div className="text-sm font-bold text-[#1a0b0f] mt-1">
                          {t.experience.secondaryValue}
                        </div>
                      </div>
                      <div className="bg-[#f7efe8] p-3 border border-[#e6d5ca]">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                          {t.experience.academicLevel}
                        </div>
                        <div className="text-sm font-bold text-[#1a0b0f] mt-1">
                          {personalInfo.academicLevel}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Education */}
                  <section>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold mb-3">
                      {t.experience.educationBadge}
                    </div>
                    <div className="bg-white border border-[#dfcbc0] p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-extrabold text-[#1a0b0f]">
                          {educationEntry.title}
                        </h4>
                        <span className="font-mono-tech text-[11px] font-semibold text-[#821f2d]">
                          {educationEntry.period}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#6c4a50] mt-1">
                        {educationEntry.institution} · {educationEntry.location}
                      </div>
                      <p className="text-sm text-[#2e161b] mt-3 leading-relaxed">
                        {educationEntry.description}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#4a262d] list-disc pl-5">
                        {educationEntry.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* Leadership & Project Experience */}
                  <section>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold mb-3">
                      {t.experience.leadershipBadge}
                    </div>
                    <div className="space-y-4">
                      {timelineEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="bg-white border border-[#dfcbc0] p-5 border-l-4 border-l-[#6b0d21]"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-base font-extrabold text-[#1a0b0f]">
                              {entry.institution} — {entry.title}
                            </h4>
                            <span className="font-mono-tech text-[11px] font-semibold text-[#821f2d]">
                              {entry.period}
                            </span>
                          </div>
                          <p className="text-sm text-[#2e161b] mt-2 leading-relaxed">
                            {entry.description}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-xs text-[#4a262d] list-disc pl-5">
                            {entry.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {mode === 'profile' && activeTab === 'stack' && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold">
                      {t.stack.sectionLabel} · {t.stack.subLabel}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {skillCategories.map((cat) => (
                      <div
                        key={cat.id}
                        className={`p-5 border ${
                          cat.featured
                            ? 'bg-[#4a0d18] text-white border-[#4a0d18]'
                            : 'bg-white text-[#1a0b0f] border-[#dfcbc0]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-base font-extrabold tracking-tight">
                            {cat.index} // {cat.title}
                          </h4>
                          {cat.featured && (
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 bg-white text-[#4a0d18] font-bold">
                              {t.stack.primaryFocus}
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-xs mt-2 leading-relaxed ${
                            cat.featured ? 'text-[#f0d6c6]' : 'text-[#5b3b41]'
                          }`}
                        >
                          {cat.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-2.5 py-1 text-[11px] font-semibold font-mono-tech ${
                                cat.featured
                                  ? 'bg-[#6b0d21] text-white border border-[#b45355]'
                                  : 'bg-[#f7efe8] text-[#3a0a14] border border-[#dfcbc0]'
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {mode === 'profile' && activeTab === 'certs' && (
                <>
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold">
                        {t.certificates.sectionLabel} ({certificates.length})
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                        {t.certificates.sortedLabel}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {certificates.map((cert) => (
                        <a
                          key={cert.id}
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white border border-[#dfcbc0] p-4 hover:border-[#6b0d21] transition-colors no-underline group"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div className="w-9 h-9 bg-[#4a0d18] text-[#f0d6c6] flex items-center justify-center shrink-0">
                                <Award className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#821f2d] font-semibold">
                                  {cert.index} · {cert.issuer} ({cert.platform})
                                </div>
                                <h4 className="text-sm font-extrabold text-[#1a0b0f] mt-0.5 group-hover:text-[#6b0d21]">
                                  {cert.title}
                                </h4>
                                <div className="text-[11px] text-[#6c4a50] mt-1 font-mono-tech">
                                  {t.certificates.issuedTo}: {cert.recipient} · {cert.issuedDate}
                                </div>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#6b0d21] shrink-0">
                              {t.certificates.verifyCredential}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-3">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold">
                      {t.github.sectionLabel}
                    </div>
                    <GithubMiniCalendar
                      username={personalInfo.githubUsername}
                      githubUrl={personalInfo.githubUrl}
                      labels={{
                        loading: t.github.loading,
                        contributionsLastYear: t.github.contributionsLastYear,
                        less: t.github.less,
                        more: t.github.more,
                      }}
                    />
                  </section>
                </>
              )}

              {mode === 'profile' && activeTab === 'competitions' && (
                <motion.section
                  key="competitions-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#821f2d] font-bold">
                      {t.competitions.sectionLabel} ({competitions.length})
                    </span>
                  </div>

                  {competitions.length > 0 ? (
                    <div className="space-y-4">
                      {competitions.map((competition) => (
                        <CompetitionCard
                          key={competition.id}
                          competition={competition}
                          labels={t.competitions}
                          onViewProject={onOpenProjectById}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white border border-[#dfcbc0] p-6 text-center text-sm text-[#6c4a50] font-mono-tech">
                      {t.competitions.emptyState}
                    </div>
                  )}
                </motion.section>
              )}

              {mode === 'contact' && (
                <div className="space-y-6">
                  {/* Punched-card Contact Hero */}
                  <div className="bg-white border border-[#dfcbc0] p-6 sm:p-7 relative shadow-md">
                    <span className="inline-block px-2.5 py-1 bg-[#4a0d18] text-[#f0d6c6] font-mono-tech text-[10.5px] uppercase tracking-[0.14em] font-semibold">
                      {personalInfo.availability}
                    </span>
                    <h3 className="font-anton text-3xl sm:text-4xl uppercase text-[#1a0b0f] leading-tight mt-4">
                      {t.contact.headline}
                    </h3>
                    <p className="text-sm text-[#4a262d] mt-3 leading-relaxed">
                      {personalInfo.introduction}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-[#6c4a50] mt-4">
                      <MapPin className="w-3.5 h-3.5 text-[#821f2d]" />
                      <span>
                        {personalInfo.university} · {personalInfo.location}
                      </span>
                    </div>
                  </div>

                  {/* Direct Contact Rows */}
                  <div className="space-y-3">
                    <div className="bg-white border border-[#dfcbc0] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#4a0d18] text-white flex items-center justify-center">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                            EMAIL
                          </div>
                          <a
                            href={`mailto:${personalInfo.email}`}
                            className="text-sm font-bold text-[#1a0b0f] hover:text-[#6b0d21] no-underline"
                          >
                            {personalInfo.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f7efe8] border border-[#dfcbc0] text-xs font-bold uppercase text-[#4a0d18] cursor-pointer hover:bg-[#efe3da]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Đã sao chép' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Sao chép' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-[#dfcbc0] p-4 flex items-center justify-between gap-3 no-underline hover:border-[#6b0d21] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#1a0b0f] text-white flex items-center justify-center">
                          <Github className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                            GITHUB
                          </div>
                          <div className="text-sm font-bold text-[#1a0b0f]">
                            github.com/{personalInfo.githubUsername}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#6b0d21]" />
                    </a>

                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-[#dfcbc0] p-4 flex items-center justify-between gap-3 no-underline hover:border-[#6b0d21] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#821f2d] text-white flex items-center justify-center">
                          <Linkedin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
                            LINKEDIN
                          </div>
                          <div className="text-sm font-bold text-[#1a0b0f]">
                            linkedin.com/in/{personalInfo.githubUsername}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#6b0d21]" />
                    </a>
                  </div>

                  {/* Direct CV Download */}
                  <a
                    href={personalInfo.cvUrl}
                    download={personalInfo.cvFileName}
                    className="w-full py-4 px-6 bg-[#4a0d18] text-white flex items-center justify-between no-underline hover:bg-[#6b0d21] transition-colors shadow-[0_4px_0_rgba(0,0,0,0.22)]"
                  >
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#f0d6c6]">
                        CURRICULUM VITAE // PDF
                      </div>
                      <div className="font-anton text-2xl uppercase tracking-wide mt-0.5">
                        {t.contact.downloadCv} — {personalInfo.cvFileName}
                      </div>
                    </div>
                    <Download className="w-6 h-6 text-[#f0d6c6] shrink-0" />
                  </a>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
