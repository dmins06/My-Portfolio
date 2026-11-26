import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

gsap.registerPlugin(ScrollTrigger);

const ProjectVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.visualType === 'otter-assistant') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="Otter Assistant AI academic assistant system diagram"
      >
        <defs>
          <pattern id="otterGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="680" height="440" fill="#FAFAF8" />
        <rect width="680" height="440" fill="url(#otterGrid)" />

        {/* Outer Technical Border */}
        <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />

        {/* Header Bar */}
        <rect x="16" y="16" width="648" height="36" fill="#111111" />
        <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
          OTTER ASSISTANT — AI ACADEMIC ASSISTANT
        </text>
        <text
          x="648"
          y="38"
          textAnchor="end"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fill="#E5E5E5"
        >
          GEMINI + FASTAPI + TELEGRAM
        </text>

        {/* Tier 1: Clients & Channels */}
        <g transform="translate(32, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            CLIENTS &amp; CHANNELS
          </text>

          <rect x="16" y="48" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="74" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            REACT 19 + VITE
          </text>
          <text x="26" y="94" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Web Dashboard UI
          </text>

          <rect x="16" y="140" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            TELEGRAM BOT
          </text>
          <text x="26" y="186" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Webhook &amp; OTP Link
          </text>

          <rect x="16" y="232" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            PORTAL &amp; LMS SYNC
          </text>
          <text x="26" y="278" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Schedules &amp; Deadlines
          </text>
        </g>

        {/* Tier 2: FastAPI + AI Agent */}
        <g transform="translate(248, 76)">
          <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="184" height="28" fill="#111111" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            FASTAPI + AI AGENT
          </text>

          <rect x="16" y="48" width="152" height="124" fill="#111111" />
          <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700" fill="#FAFAF8">
            GEMINI AI AGENT
          </text>
          <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Tool Execution
          </text>
          <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Session Memory
          </text>
          <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Academic Queries
          </text>
          <text x="28" y="152" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • FastAPI /api/v1
          </text>

          <rect x="16" y="190" width="152" height="114" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="28" y="218" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            APSCHEDULER
          </text>
          <text x="28" y="240" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Class Reminders
          </text>
          <text x="28" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Deadline Alerts
          </text>
          <text x="28" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Daily Summaries
          </text>
        </g>

        {/* Tier 3: Data & Infra */}
        <g transform="translate(468, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            DATA &amp; INFRA
          </text>

          {[
            { label: 'MYSQL 8.4', sub: 'SQLAlchemy + Alembic' },
            { label: 'REDIS 7', sub: 'Cache & Job Locks' },
            { label: 'GOOGLE GEMINI', sub: 'LLM & Tool Calling' },
          ].map((item, idx) => (
            <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
              <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
              <text x="12" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
                0{idx + 1}
              </text>
              <text x="12" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
                {item.label}
              </text>
              <text x="12" y="54" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
                {item.sub}
              </text>
            </g>
          ))}
        </g>

        {/* Connectors */}
        <line x1="212" y1="160" x2="248" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="260" x2="248" y2="260" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="160" x2="468" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="260" x2="468" y2="260" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  if (project.visualType === 'petrotwin') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="PetroTwin Vietnamese fuel price forecasting system diagram"
      >
        <defs>
          <pattern id="petroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="680" height="440" fill="#FAFAF8" />
        <rect width="680" height="440" fill="url(#petroGrid)" />

        {/* Outer Technical Border */}
        <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />

        {/* Header Bar */}
        <rect x="16" y="16" width="648" height="36" fill="#111111" />
        <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
          PETROTWIN — VIETNAMESE FUEL PRICE FORECASTING
        </text>
        <text x="530" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E5E5E5">
          SARIMAX + XGBOOST
        </text>

        {/* Left Panel: Pipeline Stages */}
        <g transform="translate(32, 72)">
          <rect x="0" y="0" width="184" height="332" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            DATA PIPELINE
          </text>
          <line x1="0" y1="34" x2="184" y2="34" stroke="#E5E5E5" strokeWidth="1" />

          {[
            { step: '01', name: 'DATA COLLECTION', sub: 'Fuel Price Series' },
            { step: '02', name: 'DATA CLEANING', sub: 'Missing & Outlier Check' },
            { step: '03', name: 'DATA VALIDATION', sub: 'Schema & SQL Checks' },
            { step: '04', name: 'FEATURE ENGINEERING', sub: 'Lags & Rolling Windows' },
            { step: '05', name: 'FORECASTING', sub: 'SARIMAX / XGBoost' },
          ].map((st, idx) => (
            <g key={st.step} transform={`translate(14, ${50 + idx * 54})`}>
              <rect x="0" y="0" width="156" height="42" fill={idx === 4 ? '#111111' : '#FAFAF8'} stroke="#111111" strokeWidth="1" />
              <text
                x="10"
                y="16"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
                fill={idx === 4 ? '#FAFAF8' : '#111111'}
              >
                {st.step} / {st.name}
              </text>
              <text
                x="10"
                y="31"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
                fill={idx === 4 ? '#E5E5E5' : '#777777'}
              >
                {st.sub}
              </text>
            </g>
          ))}
        </g>

        {/* Right Panel: Time-Series Forecasting Plot */}
        <g transform="translate(234, 72)">
          <rect x="0" y="0" width="414" height="224" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="16" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            TIME SERIES FORECASTING
          </text>
          <line x1="0" y1="34" x2="414" y2="34" stroke="#E5E5E5" strokeWidth="1" />

          {/* Vertical Split for Forecast Horizon */}
          <line x1="286" y1="34" x2="286" y2="200" stroke="#111111" strokeWidth="1" strokeDasharray="4 4" />
          <text x="294" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
            FORECAST →
          </text>

          {/* Confidence Interval Shade */}
          <polygon
            points="286,98 320,82 355,88 392,70 392,118 355,126 320,120 286,98"
            fill="#E5E5E5"
          />

          {/* Historical Curve */}
          <polyline
            fill="none"
            stroke="#111111"
            strokeWidth="2"
            points="24,166 62,152 100,158 138,130 175,138 212,112 248,120 286,98"
          />

          {/* Forecasted Curve */}
          <polyline
            fill="none"
            stroke="#111111"
            strokeWidth="2"
            strokeDasharray="5 3"
            points="286,98 320,100 355,107 392,94"
          />

          {/* Plot Points */}
          {[
            [24, 166],
            [62, 152],
            [100, 158],
            [138, 130],
            [175, 138],
            [212, 112],
            [248, 120],
            [286, 98],
            [320, 100],
            [355, 107],
            [392, 94],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill={i >= 8 ? '#111111' : '#FAFAF8'}
              stroke="#111111"
              strokeWidth="1.5"
            />
          ))}

          <line x1="16" y1="200" x2="398" y2="200" stroke="#111111" strokeWidth="1" />
        </g>

        {/* Bottom Right Panel: Stack Summary */}
        <g transform="translate(234, 312)">
          <rect x="0" y="0" width="200" height="92" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#111111">
            DATA &amp; STORAGE
          </text>
          <text x="14" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Python / Pandas
          </text>
          <text x="14" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            SQL / MySQL
          </text>

          <rect x="214" y="0" width="200" height="92" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="228" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#111111">
            MODELS
          </text>
          <text x="228" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            SARIMAX
          </text>
          <text x="228" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            XGBoost
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 680 440"
      className="w-full h-auto block"
      role="img"
      aria-label="Nexamin AI-powered learning platform diagram"
    >
      <defs>
        <pattern id="nexaminGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="680" height="440" fill="#FAFAF8" />
      <rect width="680" height="440" fill="url(#nexaminGrid)" />

      {/* Outer Technical Border */}
      <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />

      {/* Header Bar */}
      <rect x="16" y="16" width="648" height="36" fill="#111111" />
      <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
        NEXAMIN — AI-POWERED LEARNING PLATFORM
      </text>
      <text x="515" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E5E5E5">
        FASTAPI + REACT + RAG
      </text>

      {/* Tier 1: Frontend */}
      <g transform="translate(32, 76)">
        <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          FRONTEND
        </text>

        <rect x="16" y="48" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="74" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          REACT + TYPESCRIPT
        </text>
        <text x="26" y="94" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Web Application UI
        </text>

        <rect x="16" y="140" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          DOCUMENT VIEWER
        </text>
        <text x="26" y="186" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Study Materials
        </text>

        <rect x="16" y="232" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          LEARNING WORKFLOW
        </text>
        <text x="26" y="278" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Interactive Q&amp;A
        </text>
      </g>

      {/* Tier 2: Backend */}
      <g transform="translate(248, 76)">
        <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="184" height="28" fill="#111111" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
          BACKEND &amp; DATA
        </text>

        <rect x="16" y="48" width="152" height="114" fill="#111111" />
        <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#FAFAF8">
          FASTAPI
        </text>
        <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • API Services
        </text>
        <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • Backend Engineering
        </text>
        <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • Data Management
        </text>

        <rect x="16" y="184" width="152" height="120" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="28" y="212" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          MYSQL DATABASE
        </text>
        <text x="28" y="234" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Relational Storage
        </text>
        <text x="28" y="252" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Structured Data
        </text>
      </g>

      {/* Tier 3: AI & RAG */}
      <g transform="translate(468, 76)">
        <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          AI INTEGRATION
        </text>

        {[
          { label: 'DOCUMENT PARSING' },
          { label: 'RAG RETRIEVAL' },
          { label: 'LLM GENERATION' },
        ].map((item, idx) => (
          <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
            <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
            <text x="12" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
              0{idx + 1}
            </text>
            <text x="12" y="44" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#111111">
              {item.label}
            </text>
          </g>
        ))}
      </g>

      {/* Connectors */}
      <line x1="212" y1="160" x2="248" y2="160" stroke="#111111" strokeWidth="1.5" />
      <line x1="212" y1="260" x2="248" y2="260" stroke="#111111" strokeWidth="1.5" />
      <line x1="432" y1="160" x2="468" y2="160" stroke="#111111" strokeWidth="1.5" />
      <line x1="432" y1="260" x2="468" y2="260" stroke="#111111" strokeWidth="1.5" />
    </svg>
  );
};

interface ProjectRowProps {
  project: ProjectItem;
  reversed: boolean;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({
  project,
  reversed,
  onOpenCaseStudy,
}) => {
  const rowRef = useRef<HTMLElement | null>(null);
  const visualWrapRef = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    if (!rowRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Modern scroll-triggered clip-path + scale entrance (both scroll down and scroll up)
      if (visualWrapRef.current) {
        gsap.fromTo(
          visualWrapRef.current,
          { clipPath: 'inset(16% 12% 16% 12%)', opacity: 0, y: 36, scale: 0.94 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 86%',
              end: 'bottom 14%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      }

      if (numberRef.current) {
        gsap.fromTo(
          numberRef.current,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 86%',
              end: 'bottom 14%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      }

      gsap.fromTo(
        '.project-stagger-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 84%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, rowRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const hasCaseStudy = Boolean(project.caseStudy);

  return (
    <article
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 border-b border-rule last:border-b-0"
    >
      {/* Visual Column */}
      <div
        className={`lg:col-span-7 p-6 sm:p-10 md:p-12 flex flex-col justify-center bg-paper border-b lg:border-b-0 ${
          reversed ? 'lg:order-2 lg:border-l border-rule' : 'lg:order-1 lg:border-r border-rule'
        }`}
      >
        {hasCaseStudy ? (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            data-cursor="CASE STUDY"
            aria-label={`Open ${project.title} technical case study`}
            className="group block w-full text-left focus:outline-none focus:ring-2 focus:ring-ink"
          >
            <div
              ref={visualWrapRef}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 0.25s ease-out',
              }}
              className="overflow-hidden border border-ink bg-paper transition-transform duration-300"
            >
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <ProjectVisual project={project} />
              </div>
            </div>
          </button>
        ) : (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VIEW"
            aria-label={`View ${project.title} project on GitHub`}
            className="group block focus:outline-none focus:ring-2 focus:ring-ink"
          >
            <div
              ref={visualWrapRef}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 0.25s ease-out',
              }}
              className="overflow-hidden border border-ink bg-paper transition-transform duration-300"
            >
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <ProjectVisual project={project} />
              </div>
            </div>
          </a>
        )}
      </div>

      {/* Editorial Metadata & Description Column */}
      <div
        className={`lg:col-span-5 p-6 sm:p-10 md:p-12 flex flex-col justify-between bg-paper ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="space-y-8">
          {/* Project Index & Year Header */}
          <div className="flex items-baseline justify-between border-b border-rule pb-6">
            <div className="overflow-hidden">
              <span
                ref={numberRef}
                className="inline-block font-mono text-5xl sm:text-6xl font-bold tracking-tighter text-ink"
              >
                {project.number}
              </span>
            </div>
            <div className="text-right font-mono text-xs uppercase tracking-technical space-y-1.5">
              <div className="text-muted">{project.year}</div>
              {project.statusBadge && (
                <div className="inline-flex items-center gap-1.5 border border-ink px-2.5 py-0.5 text-[10px] font-semibold text-ink bg-paper">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink animate-pulse" />
                  <span>{project.statusBadge}</span>
                </div>
              )}
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="project-stagger-item space-y-2">
            <div className="font-mono text-xs uppercase tracking-technical text-muted">
              {project.role}
            </div>
            <h3 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="font-mono text-sm text-ink/80 font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="project-stagger-item font-sans text-base text-muted leading-relaxed">
            {project.description}
          </p>

          {/* Focus List */}
          <div className="project-stagger-item space-y-3 pt-2">
            <div className="tech-label">FOCUS</div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-3">
              {project.focus.map((item) => (
                <li
                  key={item}
                  className="font-mono text-xs text-ink flex items-center gap-2"
                >
                  <span className="h-1 w-1 bg-ink shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Tags */}
          <div className="project-stagger-item space-y-3">
            <div className="tech-label">TECHNOLOGIES</div>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -2 }}
                  className="border border-ink bg-paper px-2.5 py-1 font-mono text-[11px] uppercase tracking-technical text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Action Links */}
        <div className="project-stagger-item pt-10 mt-10 border-t border-rule flex flex-wrap items-center gap-3">
          {hasCaseStudy && (
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="CASE STUDY"
              className="group inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-3.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ink"
            >
              <BookOpen className="w-4 h-4" />
              <span>Case Study</span>
            </motion.button>
          )}

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GITHUB"
            aria-label={`View ${project.title} source code on GitHub`}
            className={`group inline-flex items-center gap-2.5 px-5 py-3.5 font-mono text-xs uppercase tracking-technical border border-ink transition-colors duration-200 ${
              hasCaseStudy
                ? 'bg-paper text-ink hover:bg-ink hover:text-paper'
                : 'bg-ink text-paper hover:bg-paper hover:text-ink'
            }`}
          >
            <Github className="w-4 h-4" />
            <span>{hasCaseStudy ? 'GitHub' : 'View Project'}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 88%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // Support URL hash #case-study-<id> for direct sharing
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.replace('#case-study-', '').replace('#', '');
      const matched = PROJECTS.find((p) => p.id === hash && p.caseStudy);
      if (matched) {
        setSelectedCaseStudy(matched);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedCaseStudy(project);
    window.history.replaceState(null, '', `#case-study-${project.id}`);
  };

  const handleCloseCaseStudy = () => {
    setSelectedCaseStudy(null);
    window.history.replaceState(null, '', '#work');
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper"
    >
      {/* Section Header */}
      <div ref={headerRef} className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-rule p-6 sm:p-10 flex items-center">
          <span className="projects-header-reveal tech-label">SELECTED PROJECTS</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden">
          <h2 className="projects-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Selected Projects.
          </h2>
        </div>
      </div>

      {/* Project Rows */}
      <div>
        {PROJECTS.map((project, idx) => (
          <ProjectRow
            key={project.id}
            project={project}
            reversed={idx % 2 === 1}
            onOpenCaseStudy={handleOpenCaseStudy}
          />
        ))}
      </div>

      {/* Case Study Detail Drawer / Modal */}
      <ProjectCaseStudyModal
        project={selectedCaseStudy}
        onClose={handleCloseCaseStudy}
      />
    </section>
  );
};
