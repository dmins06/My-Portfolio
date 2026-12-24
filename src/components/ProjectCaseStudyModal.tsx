import React, { useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Github,
  Layers,
  Shield,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectItem } from '../data/portfolioData';
import { usePortfolioData } from '../data/usePortfolioData';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const CaseStudyArchitectureDiagram: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.id === 'petrotwin') {
    return (
      <svg
        viewBox="0 0 880 310"
        className="w-full min-w-[680px] h-auto block"
        role="img"
        aria-label="System topology of PetroTwin from cron detection and market collectors through quarantine ETL, TiDB/MySQL, model package petrotwin-m4-v1, FastAPI, and Next.js Market Terminal"
      >
        <rect width="880" height="310" fill="#FAFAF8" />
        <rect x="12" y="12" width="856" height="286" fill="none" stroke="#111111" strokeWidth="1.2" />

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
          PETROTWIN (P01) // EVENT-DRIVEN DATA ENGINEERING &amp; MLOPS TOPOLOGY
        </text>

        {/* Column 1: Triggers & Sources */}
        <g transform="translate(32, 66)">
          <rect x="0" y="0" width="180" height="96" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#777777">
            01 // CHANGE DETECTOR
          </text>
          <text x="14" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#111111">
            petrotwin-detect.yml
          </text>
          <text x="14" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            30m Cron · Hash Fingerprints
          </text>

          <rect x="0" y="116" width="180" height="96" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="140" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#777777">
            02 // UPSTREAM FEEDS
          </text>
          <text x="14" y="162" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#111111">
            COMECO · Brent · FX
          </text>
          <text x="14" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Collectors &amp; Lock Guard
          </text>
        </g>

        {/* Column 2: Pipeline & Storage Core */}
        <g transform="translate(260, 66)">
          <rect x="0" y="0" width="345" height="212" fill="#FAFAF8" stroke="#111111" strokeWidth="1.5" />
          <rect x="0" y="0" width="345" height="28" fill="#111111" />
          <text x="14" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#FAFAF8">
            PETROTWIN-UPDATE PIPELINE &amp; DATA LAYER
          </text>

          <rect x="16" y="44" width="150" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            ETL &amp; Quarantine
          </text>
          <text x="26" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            fuel_market_panel.csv
          </text>
          <text x="26" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            quarantine + quality_report
          </text>

          <rect x="180" y="44" width="149" height="72" fill="#111111" />
          <text x="190" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            TiDB Cloud / MySQL
          </text>
          <text x="190" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
            001–007 SQL Migrations
          </text>
          <text x="190" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
            Registry &amp; Monitoring
          </text>

          <rect x="16" y="128" width="150" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            Model Package M4
          </text>
          <text x="26" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            SARIMAX · XGBoost · Optuna
          </text>
          <text x="26" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            BOG Scenarios · TreeSHAP
          </text>

          <rect x="180" y="128" width="149" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="190" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            Reconciliation
          </text>
          <text x="190" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Actuals vs. Forecast Log
          </text>
          <text x="190" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            MAE / RMSE Tracking
          </text>
        </g>

        {/* Column 3: Serving & UI */}
        <g transform="translate(652, 66)">
          <rect x="0" y="0" width="196" height="96" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#777777">
            API LAYER // RENDER
          </text>
          <text x="14" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#111111">
            FastAPI Service
          </text>
          <text x="14" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Forecast &amp; Monitoring API
          </text>

          <rect x="0" y="116" width="196" height="96" fill="#111111" />
          <text x="14" y="140" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#E5E5E5">
            WEB TERMINAL // VERCEL
          </text>
          <text x="14" y="162" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#FAFAF8">
            Next.js 15 + React 19
          </text>
          <text x="14" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            Pan/Zoom Charts · XAI View
          </text>
        </g>

        {/* Connectors */}
        <line x1="212" y1="114" x2="260" y2="114" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="226" x2="260" y2="226" stroke="#111111" strokeWidth="1.5" />
        <line x1="605" y1="114" x2="652" y2="114" stroke="#111111" strokeWidth="1.5" />
        <line x1="605" y1="226" x2="652" y2="226" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  if (project.id === 'drone-analytics') {
    return (
      <svg
        viewBox="0 0 880 310"
        className="w-full min-w-[680px] h-auto block"
        role="img"
        aria-label="System topology of Drone Analytics covering 3 provenance-first source branches, modular Python ETL cleaning and Pandera validation, quarantine outputs, and analytics readiness"
      >
        <rect width="880" height="310" fill="#FAFAF8" />
        <rect x="12" y="12" width="856" height="286" fill="none" stroke="#111111" strokeWidth="1.2" />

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
          DRONE ANALYTICS (P05) // 3-DATASET PROVENANCE-FIRST ETL TOPOLOGY
        </text>

        {/* Column 1: Data Sources */}
        <g transform="translate(32, 66)">
          <rect x="0" y="0" width="180" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            applications.csv
          </text>
          <text x="14" y="44" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Cargo · Traffic · Survey · Rescue
          </text>

          <rect x="0" y="75" width="180" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="99" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            performance.csv
          </text>
          <text x="14" y="119" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Spec vs. Field · Units (kg/km/min)
          </text>

          <rect x="0" y="150" width="180" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="174" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            market.csv
          </text>
          <text x="14" y="194" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Observed vs. is_forecast Split
          </text>
        </g>

        {/* Column 2: Modular Python ETL */}
        <g transform="translate(260, 66)">
          <rect x="0" y="0" width="345" height="212" fill="#FAFAF8" stroke="#111111" strokeWidth="1.5" />
          <rect x="0" y="0" width="345" height="28" fill="#111111" />
          <text x="14" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#FAFAF8">
            PYTHON ETL CLI (src/pipeline.py)
          </text>

          <rect x="16" y="44" width="150" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            Extract &amp; Clean
          </text>
          <text x="26" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            ingestion.py + cleaning.py
          </text>
          <text x="26" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Nullable Int64 · No Zero-Fill
          </text>

          <rect x="180" y="44" width="149" height="72" fill="#111111" />
          <text x="190" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            Pandera Validation
          </text>
          <text x="190" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
            schemas.py + validation.py
          </text>
          <text x="190" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
            Synthetic Output Guard
          </text>

          <rect x="16" y="128" width="150" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            Transformation
          </text>
          <text x="26" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Unit Suffix Normalization
          </text>
          <text x="26" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Row Provenance Columns
          </text>

          <rect x="180" y="128" width="149" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="190" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            Python CI Matrix
          </text>
          <text x="190" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Python 3.11 &amp; 3.12 · Ruff
          </text>
          <text x="190" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Pytest + --sample Smoke
          </text>
        </g>

        {/* Column 3: Outputs & Next Stages */}
        <g transform="translate(652, 66)">
          <rect x="0" y="0" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            Clean CSV + Parquet
          </text>
          <text x="14" y="44" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            data/processed/ &amp; Rejected CSV
          </text>

          <rect x="0" y="75" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="14" y="99" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            QA Quality Reports
          </text>
          <text x="14" y="119" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            reports/quality/*.json &amp; .md
          </text>

          <rect x="0" y="150" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="14" y="174" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            EDA &amp; Streamlit (WIP)
          </text>
          <text x="14" y="194" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Pending Real Raw Datasets
          </text>
        </g>

        {/* Connectors */}
        <line x1="212" y1="97" x2="260" y2="97" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="172" x2="260" y2="172" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="247" x2="260" y2="247" stroke="#111111" strokeWidth="1.5" />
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
      aria-label="System topology of Resuvo including React 19 UI, FastAPI Modular Monolith, Parsing & Adaptive Scoring Engine, ESCO Open Data, Gemini AI Provider, and PostgreSQL"
    >
      <rect width="880" height="310" fill="#FAFAF8" />
      <rect x="12" y="12" width="856" height="286" fill="none" stroke="#111111" strokeWidth="1.2" />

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
        RESUVO (P04) // MODULAR MONOLITH SYSTEM TOPOLOGY (REACT 19 · FASTAPI · POSTGRESQL · ESCO · GEMINI)
      </text>

      {/* Column 1: Frontend & Ingestion */}
      <g transform="translate(32, 66)">
        <rect x="0" y="0" width="175" height="96" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#777777">
          CLIENT // WEB APP
        </text>
        <text x="14" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#111111">
          React 19 + Vite
        </text>
        <text x="14" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          TypeScript · OpenAPI Sync
        </text>

        <rect x="0" y="116" width="175" height="96" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="14" y="140" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#777777">
          DOCUMENT INTAKE
        </text>
        <text x="14" y="162" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#111111">
          PDF / DOCX Parser
        </text>
        <text x="14" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          PyMuPDF · Scanned Guard
        </text>
      </g>

      {/* Column 2: FastAPI Modular Monolith */}
      <g transform="translate(255, 66)">
        <rect x="0" y="0" width="350" height="212" fill="#FAFAF8" stroke="#111111" strokeWidth="1.5" />
        <rect x="0" y="0" width="350" height="28" fill="#111111" />
        <text x="14" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#FAFAF8">
          FASTAPI MODULAR MONOLITH (/api/v1)
        </text>

        <rect x="16" y="44" width="152" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          Adaptive Scoring
        </text>
        <text x="26" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Quick Scan (7 Criteria)
        </text>
        <text x="26" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Deep Scan (TF-IDF + JD)
        </text>

        <rect x="182" y="44" width="152" height="72" fill="#111111" />
        <text x="192" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
          Gemini + Rule Fallback
        </text>
        <text x="192" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
          PII Redaction &amp; Strict JSON
        </text>
        <text x="192" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#E5E5E5">
          Career Tiers (Intern→Senior)
        </text>

        <rect x="16" y="128" width="152" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          State &amp; History
        </text>
        <text x="26" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          AnalysisStateMachine
        </text>
        <text x="26" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Resume Version Tracking
        </text>

        <rect x="182" y="128" width="152" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="192" y="150" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          Auth &amp; Admin Config
        </text>
        <text x="192" y="168" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          PyJWT · RBAC · Profiles
        </text>
        <text x="192" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Immutable Weight Seeds
        </text>
      </g>

      {/* Column 3: Data, Open Data & CI */}
      <g transform="translate(652, 66)">
        <rect x="0" y="0" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          PostgreSQL (13 Tables)
        </text>
        <text x="14" y="44" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          SQLAlchemy 2.0 · RLS Policies
        </text>

        <rect x="0" y="75" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="14" y="99" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          ESCO Taxonomy API
        </text>
        <text x="14" y="119" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Live Skills + DB Cache
        </text>

        <rect x="0" y="150" width="196" height="62" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="14" y="174" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          Docker &amp; 5-Gate CI
        </text>
        <text x="14" y="194" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Ruff · Pytest · ERD · OpenAPI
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
  const { t } = usePortfolioData();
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
  const isCompleted = project?.status === 'completed';
  const statusPillClass = isCompleted
    ? 'border-emerald-700/45 text-emerald-700 dark:border-emerald-400/45 dark:text-emerald-400'
    : 'border-amber-700/45 text-amber-700 dark:border-amber-400/45 dark:text-amber-400';
  const statusDotClass = isCompleted ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse';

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
          className="editorial-scroll fixed inset-0 z-[80] bg-[#26060d]/75 backdrop-blur-[4px] overflow-y-auto p-2 sm:p-6 md:p-10 flex items-start justify-center"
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
            className="relative w-full max-w-[1160px] bg-paper text-ink border border-[#6b0d21] my-auto overflow-hidden shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#6b0d21] bg-gradient-to-r from-[#4a0d18] via-[#6b0d21] to-[#821f2d] text-white px-4 sm:px-8 py-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-technical">
                <span className="border border-[#f0d6c6]/60 px-2 py-0.5 font-bold text-[#f0d6c6]">
                  {project.projectCode}
                </span>
                <span className="text-[#f0d6c6]/80 hidden sm:inline">{t.modal.projectDetailsPrefix}</span>
                <span className="font-semibold text-white truncate">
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
                  <span>{t.modal.githubRepo}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center gap-1.5 border border-ink bg-ink text-paper px-3 py-1.5 font-mono text-[11px] uppercase tracking-technical hover:bg-paper hover:text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-ink"
                >
                  <span>{t.modal.close}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Hero Header */}
            <div className="p-6 sm:p-10 border-b border-rule flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 border border-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-technical">
                    <span>{project.category}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 border border-rule px-2.5 py-1 font-mono text-[11px] uppercase tracking-technical text-ink">
                    <span>{project.role}</span>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-technical bg-paper ${statusPillClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`} />
                    <span>{project.statusBadge}</span>
                  </div>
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

                <div className="space-y-3 pt-2 max-w-4xl">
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
                    <span>{t.modal.sourceCodeGithub}</span>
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
                      <span>{t.modal.liveApplication}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-rule">
              <div className="md:col-span-6 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-rule space-y-4">
                <div className="tech-label">{t.modal.problemLabel}</div>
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
                  <div className="tech-label">{t.modal.solutionLabel}</div>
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

                {/* Verified Scope & Operational Status Box */}
                <div className="border border-ink p-5 bg-paper space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-technical text-ink">
                    <Shield className="w-4 h-4" />
                    <span>{t.modal.repoVerification} ({caseStudy.repoBadge})</span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed">
                    {caseStudy.verifiedSummary}
                  </p>
                  <p className="font-mono text-[11px] text-ink/85 pt-2 border-t border-rule leading-relaxed">
                    {caseStudy.statusNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Key Implemented & Planned Features */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="tech-label">{t.modal.featuresLabel}</span>
                <span className="font-mono text-xs text-muted uppercase tracking-technical">
                  {caseStudy.keyFeatures.length} {t.modal.functionalTracks}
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

            {/* System Architecture & Blueprint */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="tech-label">{t.modal.architectureLabel}</span>
                <span className="font-mono text-xs text-muted uppercase tracking-technical">
                  {caseStudy.architecture.badge}
                </span>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                <p className="font-sans text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
                  {caseStudy.architecture.summary}
                </p>

                <div className="border border-ink bg-paper p-4 sm:p-6 overflow-x-auto">
                  <CaseStudyArchitectureDiagram project={project} />
                </div>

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

            {/* My Responsibilities & Technical Contributions */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex items-center justify-between">
                <span className="tech-label">{t.modal.responsibilitiesLabel}</span>
                <UserCheck className="w-4 h-4 text-ink" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-rule">
                <div className="p-6 sm:p-8 space-y-4">
                  <h4 className="font-mono text-base font-bold text-ink uppercase tracking-technical">
                    {t.modal.roleResponsibilitiesTitle}
                  </h4>
                  <ul className="space-y-2.5 border-t border-rule pt-3">
                    {caseStudy.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-xs sm:text-sm text-muted flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-ink font-mono select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <h4 className="font-mono text-base font-bold text-ink uppercase tracking-technical">
                    {t.modal.verifiedContributionsTitle}
                  </h4>
                  <ul className="space-y-2.5 border-t border-rule pt-3">
                    {caseStudy.contributions.map((item) => (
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
              </div>
            </div>

            {/* Engineering Highlights */}
            <div className="border-b border-rule">
              <div className="px-6 sm:px-10 py-6 border-b border-rule flex items-center justify-between">
                <span className="tech-label">{t.modal.highlightsLabel}</span>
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
                      {t.modal.highlightPrefix} 0{index + 1}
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
                <span className="tech-label">{t.modal.techStackLabel}</span>
                <Terminal className="w-4 h-4 text-ink" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-ink bg-paper">
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold border-r border-rule">
                        {t.modal.tableCategory}
                      </th>
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold border-r border-rule">
                        {t.modal.tableTechnologies}
                      </th>
                      <th className="py-3.5 px-6 uppercase tracking-technical text-muted font-semibold">
                        {t.modal.tableSpec}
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
                {t.modal.repositoryLabel} github.com/{caseStudy.repoBadge}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{t.modal.openOnGithub}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-5 py-2.5 font-mono text-xs uppercase tracking-technical hover:bg-ink hover:text-paper transition-colors"
                >
                  <span>{t.modal.close}</span>
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
