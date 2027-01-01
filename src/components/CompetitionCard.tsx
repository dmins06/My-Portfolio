import React from 'react';
import { ArrowUpRight, BookOpen, Trophy } from 'lucide-react';
import type { CompetitionItem, CompetitionStatus } from '../data/portfolioData';
import type { UiTranslations } from '../i18n/translations';

interface CompetitionCardProps {
  competition: CompetitionItem;
  labels: UiTranslations['competitions'];
  onViewProject?: (projectId: string) => void;
}

const STATUS_BADGE_STYLES: Record<CompetitionStatus, string> = {
  'in-progress': 'bg-[#4a0d18] text-[#f0d6c6] border-[#4a0d18]',
  submitted: 'bg-[#6b0d21] text-white border-[#821f2d]',
  completed: 'bg-[#efe3da] text-[#4a0d18] border-[#c8a89a]',
  upcoming: 'bg-[#f7efe8] text-[#6c4a50] border-[#dfcbc0]',
};

export const CompetitionCard: React.FC<CompetitionCardProps> = ({
  competition,
  labels,
  onViewProject,
}) => {
  const metadata = [
    competition.track
      ? { label: labels.trackLabel, value: competition.track, accent: true }
      : null,
    competition.stage
      ? { label: labels.stageLabel, value: competition.stage, accent: true }
      : null,
    competition.projectName
      ? { label: labels.projectLabel, value: competition.projectName, accent: false }
      : null,
    competition.category
      ? { label: labels.categoryLabel, value: competition.category, accent: false }
      : null,
    { label: labels.roleLabel, value: competition.role, accent: false },
    { label: labels.yearLabel, value: competition.year, accent: false },
  ].filter(Boolean) as { label: string; value: string; accent: boolean }[];

  const hasAchievements =
    Array.isArray(competition.achievements) && competition.achievements.length > 0;
  const hasBenchmarks =
    Array.isArray(competition.benchmarks) && competition.benchmarks.length > 0;
  const hasOfficialUrl = Boolean(competition.officialUrl?.trim());
  const hasLinkedProject = Boolean(competition.projectId && onViewProject);
  const hasTechnologies =
    Array.isArray(competition.technologies) && competition.technologies.length > 0;

  return (
    <article className="bg-white border border-[#dfcbc0] border-l-4 border-l-[#6b0d21] p-5 sm:p-6 shadow-sm space-y-4">
      {/* Header: Index, Organizer, Name & Status */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-[#c8a89a] pb-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-9 h-9 bg-[#4a0d18] text-[#f0d6c6] flex items-center justify-center shrink-0 mt-0.5">
            <Trophy className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#821f2d] font-semibold">
              {competition.index} · {competition.organizer}
            </div>
            <h4 className="text-lg font-extrabold tracking-tight text-[#1a0b0f] leading-snug mt-0.5">
              {competition.name}
            </h4>
          </div>
        </div>

        <span
          className={`inline-flex items-center px-2.5 py-1 border font-mono-tech text-[10px] uppercase tracking-[0.14em] font-bold shrink-0 ${
            STATUS_BADGE_STYLES[competition.status]
          }`}
        >
          {competition.statusLabel}
        </span>
      </div>

      {/* Metadata Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {metadata.map((item) => (
          <div
            key={item.label}
            className="bg-[#f7efe8] px-3 py-2.5 border border-[#e6d5ca]"
          >
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50]">
              {item.label}
            </div>
            <div
              className={`text-xs sm:text-[13px] font-bold mt-0.5 ${
                item.accent ? 'text-[#4a0d18]' : 'text-[#1a0b0f]'
              }`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Technical Description */}
      <p className="text-sm text-[#2e161b] leading-relaxed">
        {competition.description}
      </p>

      {/* Technical Focus Tags */}
      {hasTechnologies && (
        <div className="space-y-2 pt-1">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6c4a50] font-semibold">
            {labels.technicalFocusLabel}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {competition.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-semibold font-mono-tech bg-[#f7efe8] text-[#3a0a14] border border-[#dfcbc0]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Optional Achievements */}
      {hasAchievements && (
        <div className="space-y-1.5 pt-2 border-t border-[#efe3da]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#821f2d] font-semibold">
            {labels.achievementsLabel}
          </div>
          <ul className="space-y-1 text-xs text-[#4a262d] list-disc pl-5">
            {competition.achievements!.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Optional Verified Benchmarks */}
      {hasBenchmarks && (
        <div className="space-y-2 pt-2 border-t border-[#efe3da]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#821f2d] font-semibold">
            {labels.benchmarksLabel}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {competition.benchmarks!.map((metric) => (
              <div
                key={metric.label}
                className="bg-[#f7efe8] px-3 py-2 border border-[#e6d5ca] flex items-baseline justify-between gap-2"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#6c4a50]">
                  {metric.label}
                </span>
                <span className="text-xs font-extrabold text-[#4a0d18] text-right">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Footer: View Project + Optional Official Link */}
      {(hasLinkedProject || hasOfficialUrl) && (
        <div className="pt-3 border-t border-[#efe3da] flex flex-wrap items-center gap-2.5">
          {hasLinkedProject && (
            <button
              type="button"
              onClick={() => onViewProject!(competition.projectId!)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4a0d18] text-white text-xs font-bold uppercase tracking-[0.08em] cursor-pointer border-0 hover:bg-[#821f2d] transition-colors shadow-[0_3px_0_rgba(0,0,0,0.2)]"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{labels.viewProjectLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          {hasOfficialUrl && (
            <a
              href={competition.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f7efe8] border border-[#c8a89a] text-[#4a0d18] text-xs font-bold uppercase tracking-[0.08em] no-underline hover:bg-[#efe3da] transition-colors"
            >
              <span>{labels.officialLinkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </article>
  );
};
