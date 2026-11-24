import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Cpu, Globe, Github, Layers, Shield, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectItem } from '../data/portfolioData';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const CaseStudyArchitectureDiagram: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.id === 'nexamin') {
    return (
      <svg
        viewBox="0 0 880 310"
        className="w-full min-w-[680px] h-auto block"
        role="img"
        aria-label="Technical architecture diagram of Nexamin including React 18 Frontend, FastAPI Async Backend, Emin AI RAG Pipeline, PostgreSQL pgvector, Redis Celery, and MinIO S3"
      >
        <rect width="880" height="310" fill="#FAFAF8" />
        <rect
          x="12"
          y="12"
          width="856"
          height="286"
          fill="none"
          stroke="#111111"
          strokeWidth="1.2"
        />

        {/* Top Bar */}
        <rect x="12" y="12" width="856" height="32" fill="#111111" />
        <text
          x="26"
          y="32"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10.5"
          fontWeight="700"
          fill="#FAFAF8"
        >
          NEXAMIN // SYSTEM TOPOLOGY (REACT 18 · ASYNC FASTAPI · EMIN AI RAG · PGVECTOR · CELERY · MINIO)
        </text>

        {/* Column 1: Client Layer */}
        <g transform="translate(32, 66)">
          <rect
            x="0"
            y="0"
            width="175"
            height="96"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="24"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill="#777777"
          >
            CLIENT 01 // WEB SPA
          </text>
          <text
            x="14"
            y="46"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="700"
            fill="#111111"
          >
            React 18 + Vite
          </text>
          <text
            x="14"
            y="66"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="#777777"
          >
            TypeScript · React Router 7
          </text>

          <rect
            x="0"
            y="116"
            width="175"
            height="96"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="140"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill="#777777"
          >
            CLIENT 02 // WORKSPACE
          </text>
          <text
            x="14"
            y="162"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="700"
            fill="#111111"
          >
            CodeMirror 6 &amp; WASI
          </text>
          <text
            x="14"
            y="182"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="#777777"
          >
            In-Browser Code · SQL.js · 3D
          </text>
        </g>

        {/* Column 2: Async FastAPI Core */}
        <g transform="translate(255, 66)">
          <rect
            x="0"
            y="0"
            width="350"
            height="212"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <rect x="0" y="0" width="350" height="28" fill="#111111" />
          <text
            x="14"
            y="18"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="700"
            fill="#FAFAF8"
          >
            FASTAPI ASYNC BACKEND (/api/v1)
          </text>

          <rect
            x="16"
            y="44"
            width="152"
            height="72"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1"
          />
          <text
            x="26"
            y="66"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="700"
            fill="#111111"
          >
            Academic &amp; Social
          </text>
          <text
            x="26"
            y="84"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            426 Universities · 6,783
          </text>
          <text
            x="26"
            y="98"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            Programs · Quizzes · Feed
          </text>

          <rect
            x="182"
            y="44"
            width="152"
            height="72"
            fill="#111111"
          />
          <text
            x="192"
            y="66"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="700"
            fill="#FAFAF8"
          >
            Emin AI &amp; RAG Engine
          </text>
          <text
            x="192"
            y="84"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#E5E5E5"
          >
            PDF/DOCX/PPTX/TXT Parse
          </text>
          <text
            x="192"
            y="98"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#E5E5E5"
          >
            Cited Context Retrieval
          </text>

          <rect
            x="16"
            y="128"
            width="152"
            height="68"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1"
          />
          <text
            x="26"
            y="150"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="700"
            fill="#111111"
          >
            Security &amp; Quota
          </text>
          <text
            x="26"
            y="168"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            JWT · Argon2 · SlowAPI
          </text>
          <text
            x="26"
            y="182"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            AI Quota &amp; Upload Limits
          </text>

          <rect
            x="182"
            y="128"
            width="152"
            height="68"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1"
          />
          <text
            x="192"
            y="150"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="700"
            fill="#111111"
          >
            Celery &amp; Storage
          </text>
          <text
            x="192"
            y="168"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            Async Document Tasks
          </text>
          <text
            x="192"
            y="182"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill="#777777"
          >
            Local / S3 / MinIO Adapter
          </text>
        </g>

        {/* Column 3: Data, Vector & Storage */}
        <g transform="translate(652, 66)">
          <rect
            x="0"
            y="0"
            width="196"
            height="62"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="24"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="700"
            fill="#111111"
          >
            PostgreSQL + pgvector
          </text>
          <text
            x="14"
            y="44"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="#777777"
          >
            AsyncAlchemy 2.0 · Alembic
          </text>

          <rect
            x="0"
            y="75"
            width="196"
            height="62"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="99"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="700"
            fill="#111111"
          >
            Redis + Celery Broker
          </text>
          <text
            x="14"
            y="119"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="#777777"
          >
            Task Queue &amp; Rate Cache
          </text>

          <rect
            x="0"
            y="150"
            width="196"
            height="62"
            fill="#FAFAF8"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="174"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="700"
            fill="#111111"
          >
            Gemini API &amp; MinIO/S3
          </text>
          <text
            x="14"
            y="194"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill="#777777"
          >
            LLM Provider · Object Store
          </text>
        </g>

        {/* Connectors */}
        <line x1="207" y1="114" x2="255" y2="114" stroke="#111111" strokeWidth="1.5" />
        <line x1="207" y1="226" x2="255" y2="226" stroke="#111111" strokeWidth="1.5" />
        <line x1="605" y1="97" x2="652" y2="97" stroke="#111111" strokeWidth="1.5" />
        <line x1="605" y1="172" x2="652" y2="172" stroke="#111111" strokeWidth="1.5" />
        <line x1="605" y1="247" x2="652" y2="247" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 880 310"
      className="w-full min-w-[680px] h-auto block"
      role="img"
      aria-label="Technical architecture diagram of Otter Assistant including React Frontend, Telegram Bot, FastAPI Backend, Gemini AI Agent, APScheduler, MySQL, and Redis"
    >
      <rect width="880" height="310" fill="#FAFAF8" />
      <rect
        x="12"
        y="12"
        width="856"
        height="286"
        fill="none"
        stroke="#111111"
        strokeWidth="1.2"
      />

      {/* Top Bar */}
      <rect x="12" y="12" width="856" height="32" fill="#111111" />
      <text
        x="26"
        y="32"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="10.5"
        fontWeight="700"
        fill="#FAFAF8"
      >
        OTTER ASSISTANT // SYSTEM TOPOLOGY (REACT 19 · FASTAPI · GEMINI AGENT · MYSQL · REDIS · TELEGRAM)
      </text>

      {/* Column 1: Clients */}
      <g transform="translate(32, 66)">
        <rect
          x="0"
          y="0"
          width="175"
          height="96"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="24"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="#777777"
        >
          CLIENT 01 // WEB
        </text>
        <text
          x="14"
          y="46"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          fontWeight="700"
          fill="#111111"
        >
          React 19 + Vite
        </text>
        <text
          x="14"
          y="66"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          fill="#777777"
        >
          TypeScript UI (Nginx)
        </text>

        <rect
          x="0"
          y="116"
          width="175"
          height="96"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="140"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="#777777"
        >
          CLIENT 02 // MESSAGING
        </text>
        <text
          x="14"
          y="162"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          fontWeight="700"
          fill="#111111"
        >
          Telegram Bot
        </text>
        <text
          x="14"
          y="182"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          fill="#777777"
        >
          HTTPS Webhook + OTP Link
        </text>
      </g>

      {/* Column 2: FastAPI Core */}
      <g transform="translate(255, 66)">
        <rect
          x="0"
          y="0"
          width="350"
          height="212"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.5"
        />
        <rect x="0" y="0" width="350" height="28" fill="#111111" />
        <text
          x="14"
          y="18"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="700"
          fill="#FAFAF8"
        >
          FASTAPI BACKEND CORE (/api/v1)
        </text>

        <rect
          x="16"
          y="44"
          width="152"
          height="72"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1"
        />
        <text
          x="26"
          y="66"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="700"
          fill="#111111"
        >
          Academic Services
        </text>
        <text
          x="26"
          y="84"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          Schedules, Subjects,
        </text>
        <text
          x="26"
          y="98"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          Assignments, Portal/LMS
        </text>

        <rect
          x="182"
          y="44"
          width="152"
          height="72"
          fill="#111111"
        />
        <text
          x="192"
          y="66"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="700"
          fill="#FAFAF8"
        >
          AI Agent &amp; Tools
        </text>
        <text
          x="192"
          y="84"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#E5E5E5"
        >
          LLM Provider Interface
        </text>
        <text
          x="192"
          y="98"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#E5E5E5"
        >
          Memory &amp; Tool Executor
        </text>

        <rect
          x="16"
          y="128"
          width="152"
          height="68"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1"
        />
        <text
          x="26"
          y="150"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="700"
          fill="#111111"
        >
          Auth &amp; Security
        </text>
        <text
          x="26"
          y="168"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          JWT, Fernet Encryption
        </text>
        <text
          x="26"
          y="182"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          Rate Limit &amp; Isolation
        </text>

        <rect
          x="182"
          y="128"
          width="152"
          height="68"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1"
        />
        <text
          x="192"
          y="150"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          fontWeight="700"
          fill="#111111"
        >
          APScheduler Worker
        </text>
        <text
          x="192"
          y="168"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          Reminders, Summaries
        </text>
        <text
          x="192"
          y="182"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8"
          fill="#777777"
        >
          Idempotent Job Locks
        </text>
      </g>

      {/* Column 3: Data & External AI */}
      <g transform="translate(652, 66)">
        <rect
          x="0"
          y="0"
          width="196"
          height="62"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="24"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="700"
          fill="#111111"
        >
          Google Gemini API
        </text>
        <text
          x="14"
          y="44"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          fill="#777777"
        >
          google-genai SDK
        </text>

        <rect
          x="0"
          y="75"
          width="196"
          height="62"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="99"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="700"
          fill="#111111"
        >
          MySQL 8.4 Database
        </text>
        <text
          x="14"
          y="119"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          fill="#777777"
        >
          SQLAlchemy 2.0 + Alembic
        </text>

        <rect
          x="0"
          y="150"
          width="196"
          height="62"
          fill="#FAFAF8"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text
          x="14"
          y="174"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="700"
          fill="#111111"
        >
          Redis 7 Alpine
        </text>
        <text
          x="14"
          y="194"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          fill="#777777"
        >
          Cache &amp; Distributed Locks
        </text>
      </g>

      {/* Connectors */}
      <line x1="207" y1="114" x2="255" y2="114" stroke="#111111" strokeWidth="1.5" />
      <line x1="207" y1="226" x2="255" y2="226" stroke="#111111" strokeWidth="1.5" />
      <line x1="605" y1="97" x2="652" y2="97" stroke="#111111" strokeWidth="1.5" />
      <line x1="605" y1="172" x2="652" y2="172" stroke="#111111" strokeWidth="1.5" />
      <line x1="605" y1="247" x2="652" y2="247" stroke="#111111" strokeWidth="1.5" />
    </svg>
  );
};

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const caseStudy = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && caseStudy && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-ink/60 backdrop-blur-xs overflow-y-auto p-2 sm:p-6 md:p-10 flex items-start justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.article
            key="case-study-dialog"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1160px] bg-paper text-ink border border-ink my-auto overflow-hidden"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-ink bg-paper/95 backdrop-blur-xs px-4 sm:px-8 py-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-technical">
                <span className="border border-ink px-2 py-0.5 font-bold">
                  {project.number}
                </span>
                <span className="text-muted hidden sm:inline">CASE STUDY //</span>
                <span className="font-semibold text-ink truncate">
                  {project.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 border border-ink bg-paper text-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-technical hover:bg-ink hover:text-paper transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex items-center gap-1.5 border border-ink bg-ink text-paper px-3 py-1.5 font-mono text-[11px] uppercase tracking-technical hover:bg-paper hover:text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-ink"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Hero Header & Visual Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-rule">
              <div
                className={`${
                  project.bannerImage
                    ? 'lg:col-span-6 border-b lg:border-b-0 lg:border-r border-rule'
                    : 'lg:col-span-12'
                } p-6 sm:p-10 flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 border border-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-technical">
                      <span>{project.role}</span>
                    </div>
                    {project.statusBadge && (
                      <div className="inline-flex items-center gap-1.5 border border-ink px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-technical bg-paper text-ink">
                        <span className="h-1.5 w-1.5 rounded-full bg-ink animate-pulse" />
                        <span>{project.statusBadge}</span>
                      </div>
                    )}
                  </div>

                  <h2
                    id="case-study-title"
                    className="font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink"
                  >
                    {project.title}
                  </h2>

                  <p className="font-mono text-sm sm:text-base font-medium text-ink/90">
                    “{caseStudy.slogan}”
                  </p>

                  <div className="space-y-3 pt-2 max-w-3xl">
                    {caseStudy.overview.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-sm sm:text-base text-muted leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Links & Technology Pills */}
                <div className="pt-8 mt-8 border-t border-rule space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-technical text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-ink text-paper px-4 py-2.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code (GitHub)</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-paper text-ink px-4 py-2.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-ink hover:text-paper transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Live Deployment</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Official Banner Image (if project has one) */}
              {project.bannerImage && (
                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center bg-paper swiss-grid-bg">
                  <div className="border border-ink bg-paper overflow-hidden">
                    <img
                      src={project.bannerImage}
                      alt={
                        project.bannerAlt ||
                        `${project.title} project banner`
                      }
                      className="w-full h-auto object-contain block"
                      loading="eager"
                    />
                    <div className="border-t border-ink px-4 py-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-technical text-muted bg-paper">
                      <span>OFFICIAL PROJECT BANNER</span>
                      <span>YEAR // {project.year}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
              <div className="md:col-span-6 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-rule space-y-4">
                <div className="tech-label">01 // THE PROBLEM</div>
                <h3 className="font-mono text-xl sm:text-2xl font-bold text-ink">
                  {caseStudy.problem.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-muted leading-relaxed">
                  {caseStudy.problem.summary}
                </p>
                <ul className="space-y-2 border-t border-rule pt-3">
                  {caseStudy.problem.points.map((point) => (
                    <li
                      key={point}
                      className="font-mono text-xs text-ink flex items-start gap-2.5"
                    >
                      <span className="text-muted select-none">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-sans text-sm text-muted leading-relaxed pt-2 border-t border-rule">
                  {caseStudy.problem.conclusion}
                </p>
              </div>

              <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="tech-label">02 // THE SOLUTION</div>
                  <h3 className="font-mono text-xl sm:text-2xl font-bold text-ink">
                    {caseStudy.solution.title}
                  </h3>
                  {caseStudy.solution.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-sans text-sm sm:text-base text-muted leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Verified Scope Summary Box */}
                <div className="border border-ink p-5 bg-paper space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-technical text-ink">
                    <Shield className="w-4 h-4" />
                    <span>SOURCE CODE VERIFICATION ({caseStudy.repoBadge})</span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed">
                    {caseStudy.verifiedSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* Key Features Section */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="tech-label">03 // VERIFIED KEY FEATURES</span>
                <span className="font-mono text-xs text-muted uppercase tracking-technical">
                  {caseStudy.keyFeatures.length} CORE FUNCTIONAL MODULES
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-rule">
                {caseStudy.keyFeatures.map((group, idx) => (
                  <div
                    key={group.category}
                    className={`p-6 sm:p-8 space-y-4 ${
                      idx >= 2 ? 'border-t border-rule' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold border border-ink px-2 py-0.5">
                        0{idx + 1}
                      </span>
                      <h4 className="font-mono text-base sm:text-lg font-bold text-ink">
                        {group.category}
                      </h4>
                    </div>

                    <ul className="space-y-2.5 border-t border-rule pt-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="font-sans text-xs sm:text-sm text-muted flex items-start gap-2.5 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-ink shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Architecture & Visual Schematic */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="tech-label">04 // SYSTEM ARCHITECTURE</span>
                <span className="font-mono text-xs text-muted uppercase tracking-technical">
                  {caseStudy.architecture.badge}
                </span>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                <p className="font-sans text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
                  {caseStudy.architecture.summary}
                </p>

                {/* Monochrome SVG Architecture Blueprint */}
                <div className="border border-ink bg-paper p-4 sm:p-6 overflow-x-auto">
                  <CaseStudyArchitectureDiagram project={project} />
                </div>

                {/* Layer breakdown list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {caseStudy.architecture.layers.map((layer) => (
                    <div
                      key={layer.name}
                      className="border border-rule p-4 bg-paper space-y-1.5"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-ink">
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>{layer.name}</span>
                      </div>
                      <p className="font-sans text-xs text-muted leading-relaxed">
                        {layer.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Engineering Highlights */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex items-center justify-between">
                <span className="tech-label">05 // ENGINEERING HIGHLIGHTS</span>
                <Cpu className="w-4 h-4 text-ink" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y border-rule">
                {caseStudy.engineeringHighlights.map((item, index) => (
                  <div
                    key={item.title}
                    className={`p-6 sm:p-8 space-y-2 ${
                      index % 2 === 0 ? 'md:border-r border-rule' : ''
                    }`}
                  >
                    <div className="font-mono text-xs text-muted">
                      HIGHLIGHT // 0{index + 1}
                    </div>
                    <h4 className="font-mono text-base font-bold text-ink">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Technology Stack Table */}
            <div>
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex items-center justify-between">
                <span className="tech-label">06 // VERIFIED TECHNOLOGY STACK</span>
                <Terminal className="w-4 h-4 text-ink" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-ink bg-paper">
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold border-r border-rule">
                        Category
                      </th>
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold border-r border-rule">
                        Technologies
                      </th>
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold">
                        Verified Version / Specification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {caseStudy.techStackTable.map((row) => (
                      <tr
                        key={row.category}
                        className="hover:bg-ink hover:text-paper transition-colors group"
                      >
                        <td className="py-3.5 px-6 font-bold border-r border-rule whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="py-3.5 px-6 border-r border-rule">
                          {row.technology}
                        </td>
                        <td className="py-3.5 px-6 text-muted group-hover:text-paper/80">
                          {row.versionOrDetail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-ink px-6 sm:px-10 py-5 bg-paper flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-xs text-muted">
                REPOSITORY: github.com/{caseStudy.repoBadge}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Open on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-5 py-2.5 font-mono text-xs uppercase tracking-technical hover:bg-ink hover:text-paper transition-colors"
                >
                  <span>Close Case Study</span>
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
