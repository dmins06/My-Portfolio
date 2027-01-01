import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectItem } from '../data/portfolioData';
import { usePortfolioData } from '../data/usePortfolioData';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

gsap.registerPlugin(ScrollTrigger);

const ProjectVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.visualType === 'petrotwin') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="PetroTwin V2 unified Bronze-Silver-Gold data pipeline and SARIMAX forecasting system diagram"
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
          PETROTWIN V2 (P01) — UNIFIED ETL &amp; SARIMAX FORECASTING
        </text>
        <text
          x="648"
          y="38"
          textAnchor="end"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fill="#E5E5E5"
        >
          TIDB · FASTAPI · NEXT.JS
        </text>

        {/* Left Panel: Unified Bronze-Silver-Gold Pipeline */}
        <g transform="translate(32, 72)">
          <rect x="0" y="0" width="204" height="332" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            BRONZE–SILVER–GOLD
          </text>
          <line x1="0" y1="34" x2="204" y2="34" stroke="#E5E5E5" strokeWidth="1" />

          {[
            { step: '01', name: 'CHANGE DETECTOR', sub: '30m Cron Fingerprint' },
            { step: '02', name: '8 MARKET & TAX FEEDS', sub: 'COMECO·Brent·WTI·FX·Tax' },
            { step: '03', name: 'PIT ALIGN & QUARANTINE', sub: 'available_at <= cutoff' },
            { step: '04', name: 'TIDB CLOUD / MYSQL', sub: '11 SQL Migrations' },
            { step: '05', name: 'SARIMAX V2 + TAX', sub: 'Rule Tax · E10 Transfer' },
          ].map((st, idx) => (
            <g key={st.step} transform={`translate(14, ${50 + idx * 54})`}>
              <rect
                x="0"
                y="0"
                width="176"
                height="42"
                fill={idx === 4 ? '#111111' : '#FAFAF8'}
                stroke="#111111"
                strokeWidth="1"
              />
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

        {/* Right Top Panel: Time-Series Forecasting & Reconciliation Plot */}
        <g transform="translate(252, 72)">
          <rect x="0" y="0" width="396" height="224" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="16" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            SARIMAX V2 SERIES &amp; TAX POLICY DELTA
          </text>
          <line x1="0" y1="34" x2="396" y2="34" stroke="#E5E5E5" strokeWidth="1" />

          <line x1="272" y1="34" x2="272" y2="200" stroke="#111111" strokeWidth="1" strokeDasharray="4 4" />
          <text x="280" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#111111">
            FORECAST →
          </text>

          <polygon
            points="272,98 306,82 342,88 378,70 378,118 342,126 306,120 272,98"
            fill="#E5E5E5"
          />

          <polyline
            fill="none"
            stroke="#111111"
            strokeWidth="2"
            points="24,166 60,152 96,158 132,130 168,138 202,112 238,120 272,98"
          />

          <polyline
            fill="none"
            stroke="#111111"
            strokeWidth="2"
            strokeDasharray="5 3"
            points="272,98 306,100 342,107 378,94"
          />

          {[
            [24, 166],
            [60, 152],
            [96, 158],
            [132, 130],
            [168, 138],
            [202, 112],
            [238, 120],
            [272, 98],
            [306, 100],
            [342, 107],
            [378, 94],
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

          <line x1="16" y1="200" x2="380" y2="200" stroke="#111111" strokeWidth="1" />
        </g>

        {/* Bottom Right Panel: Infrastructure Summary */}
        <g transform="translate(252, 312)">
          <rect x="0" y="0" width="191" height="92" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="14" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#111111">
            AUTOMATION &amp; DB
          </text>
          <text x="14" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            GitHub Actions · 11 SQL
          </text>
          <text x="14" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            MySQL / TiDB Cloud
          </text>

          <rect x="205" y="0" width="191" height="92" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="219" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#111111">
            V2 SARIMAX ENGINE
          </text>
          <text x="219" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            MAE 1,241.74 (-5.5%)
          </text>
          <text x="219" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Tax Policy + E10 Transfer
          </text>
        </g>
      </svg>
    );
  }

  if (project.visualType === 'agentix') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="Agentix local-first AI Agent skills and engineering framework diagram"
      >
        <defs>
          <pattern id="agentixGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="680" height="440" fill="#FAFAF8" />
        <rect width="680" height="440" fill="url(#agentixGrid)" />
        <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />
        <rect x="16" y="16" width="648" height="36" fill="#111111" />
        <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
          AGENTIX (P07) — AI AGENT SKILLS &amp; ENGINEERING FRAMEWORK
        </text>
        <text x="648" y="38" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E5E5E5">
          PYTHON 3.10+ · LOCAL-FIRST
        </text>
        <g transform="translate(32, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            3 CORE SKILLS
          </text>
          {[
            { label: 'DIMINN-WORKFLOW', sub: '11-Stage Dev Lifecycle' },
            { label: 'AGENTIX-KNOWLEDGE', sub: '187 Entries · 405 Sources' },
            { label: 'AGENTIX-FLOWMAP', sub: 'Git + Python AST Impact' },
          ].map((item, idx) => (
            <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
              <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
              <text x="12" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
                {item.label}
              </text>
              <text x="12" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
        <g transform="translate(248, 76)">
          <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="184" height="28" fill="#111111" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            ENGINES
          </text>
          <rect x="16" y="48" width="152" height="124" fill="#111111" />
          <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#FAFAF8">
            INTEGRATION
          </text>
          <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • FAST / STANDARD
          </text>
          <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • DEEP / RECOVERY
          </text>
          <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Context Budgets
          </text>
          <text x="28" y="152" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • MCP Prototype
          </text>
          <rect x="16" y="190" width="152" height="114" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="28" y="218" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            RECOVERY
          </text>
          <text x="28" y="240" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Local Checkpoints
          </text>
          <text x="28" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            11-Cat Conflicts
          </text>
          <text x="28" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Portable Handoffs
          </text>
        </g>
        <g transform="translate(468, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            BENCHMARK
          </text>
          {[
            { label: '-22.84% TOKENS', sub: 'Exploratory vs Baseline' },
            { label: '24 / 24 TRIALS', sub: 'Paired Pilot Success' },
            { label: '4 AGENT ADAPTERS', sub: 'Antigravity·Codex·Claude' },
          ].map((item, idx) => (
            <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
              <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
              <text x="12" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
                {item.label}
              </text>
              <text x="12" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
        <line x1="212" y1="160" x2="248" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="260" x2="248" y2="260" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="160" x2="468" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="260" x2="468" y2="260" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  if (project.visualType === 'minh-harness') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="Minh Harness Harbor 0.27.0 autonomous AI Agent Harness conceptual architecture diagram"
      >
        <defs>
          <pattern id="harnessGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="680" height="440" fill="#FAFAF8" />
        <rect width="680" height="440" fill="url(#harnessGrid)" />
        <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />
        <rect x="16" y="16" width="648" height="36" fill="#111111" />
        <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
          MINH HARNESS (VNPT-T2) — AUTONOMOUS AI AGENT HARNESS (CONCEPTUAL)
        </text>
        <text x="648" y="38" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E5E5E5">
          HARBOR 0.27.0 · DOCKER
        </text>
        <g transform="translate(32, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            ORCHESTRATION
          </text>
          {[
            { label: 'MINH AGENT', sub: 'Harbor BaseAgent · 40 Steps' },
            { label: 'VNPT GATEWAY', sub: 'v-swift → v-pro · 20 RPM' },
            { label: 'CONTEXT GUARD', sub: 'Compaction · 520s Budget' },
          ].map((item, idx) => (
            <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
              <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
              <text x="12" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
                {item.label}
              </text>
              <text x="12" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
        <g transform="translate(248, 76)">
          <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="184" height="28" fill="#111111" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            TOOL ADAPTERS
          </text>
          <rect x="16" y="48" width="152" height="124" fill="#111111" />
          <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#FAFAF8">
            MULTIMODAL EXEC
          </text>
          <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • XLSX / PDF / Image
          </text>
          <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Internal Web ERP
          </text>
          <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • X11 (:99) UTF-8 GUI
          </text>
          <text x="28" y="152" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Desktop API 3-Domain
          </text>
          <rect x="16" y="190" width="152" height="114" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="28" y="218" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            VERIFIER &amp; ATIF
          </text>
          <text x="28" y="240" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            OutputVerifier Gate
          </text>
          <text x="28" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            ATIF-v1.8 + Redactor
          </text>
          <text x="28" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Docker UID 65534 RO
          </text>
        </g>
        <g transform="translate(468, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            DEV BENCHMARKS
          </text>
          {[
            { label: 'EXAMPLES: 6 / 6', sub: 'Reward 1.000 (Verifier)' },
            { label: 'PUBLIC: 5 / 5', sub: 'Internally Verified' },
            { label: 'ROUND 2 PRIVATE', sub: 'Submitted · Pending' },
          ].map((item, idx) => (
            <g key={item.label} transform={`translate(16, ${52 + idx * 88})`}>
              <rect x="0" y="0" width="148" height="68" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
              <text x="12" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
                {item.label}
              </text>
              <text x="12" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
                {item.sub}
              </text>
            </g>
          ))}
        </g>
        <line x1="212" y1="160" x2="248" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="212" y1="260" x2="248" y2="260" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="160" x2="468" y2="160" stroke="#111111" strokeWidth="1.5" />
        <line x1="432" y1="260" x2="468" y2="260" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  if (project.visualType === 'drone-analytics') {
    return (
      <svg
        viewBox="0 0 680 440"
        className="w-full h-auto block"
        role="img"
        aria-label="Drone Analytics three-dataset provenance-first Python ETL architecture diagram"
      >
        <defs>
          <pattern id="droneGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="680" height="440" fill="#FAFAF8" />
        <rect width="680" height="440" fill="url(#droneGrid)" />

        {/* Outer Technical Border */}
        <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />

        {/* Header Bar */}
        <rect x="16" y="16" width="648" height="36" fill="#111111" />
        <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
          DRONE ANALYTICS (P05) — PROVENANCE-FIRST ETL ARCHITECTURE
        </text>
        <text
          x="648"
          y="38"
          textAnchor="end"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fill="#E5E5E5"
        >
          PYTHON · PANDAS · PANDERA
        </text>

        {/* Tier 1: Three Independent Datasets */}
        <g transform="translate(32, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            3 SOURCE BRANCHES
          </text>

          <rect x="16" y="48" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="74" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            APPLICATIONS
          </text>
          <text x="26" y="94" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Cargo · Traffic · Rescue
          </text>

          <rect x="16" y="140" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            PERFORMANCE
          </text>
          <text x="26" y="186" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            Payload · Range · Flight
          </text>

          <rect x="16" y="232" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <text x="26" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            MARKET SERIES
          </text>
          <text x="26" y="278" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
            History vs. is_forecast
          </text>
        </g>

        {/* Tier 2: ETL & Pandera Pipeline */}
        <g transform="translate(248, 76)">
          <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="184" height="28" fill="#111111" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
            MODULAR ETL ENGINE
          </text>

          <rect x="16" y="48" width="152" height="124" fill="#111111" />
          <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700" fill="#FAFAF8">
            CLEAN &amp; NORMALIZE
          </text>
          <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Units: kg / km / min
          </text>
          <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Nullable Int64/float64
          </text>
          <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Row Provenance Tags
          </text>
          <text x="28" y="152" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
            • Sample Output Guard
          </text>

          <rect x="16" y="190" width="152" height="114" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
          <text x="28" y="218" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
            PANDERA GATES
          </text>
          <text x="28" y="240" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Schema Contracts
          </text>
          <text x="28" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Quarantine Rejected CSV
          </text>
          <text x="28" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
            Python 3.11/3.12 CI
          </text>
        </g>

        {/* Tier 3: Outputs & Research Status */}
        <g transform="translate(468, 76)">
          <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
          <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
          <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
            OUTPUTS &amp; RESEARCH
          </text>

          {[
            { label: 'CSV + PARQUET', sub: 'data/processed/' },
            { label: 'QA DIAGNOSTICS', sub: 'JSON & Markdown Reports' },
            { label: 'EDA & STREAMLIT', sub: 'In Progress (M2–M5)' },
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

  return (
    <svg
      viewBox="0 0 680 440"
      className="w-full h-auto block"
      role="img"
      aria-label="Resuvo AI-powered ATS resume evaluation and optimization platform diagram"
    >
      <defs>
        <pattern id="resuvoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E5E5" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="680" height="440" fill="#FAFAF8" />
      <rect width="680" height="440" fill="url(#resuvoGrid)" />

      {/* Outer Technical Border */}
      <rect x="16" y="16" width="648" height="408" fill="none" stroke="#111111" strokeWidth="1.2" />

      {/* Header Bar */}
      <rect x="16" y="16" width="648" height="36" fill="#111111" />
      <text x="32" y="38" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAFAF8">
        RESUVO (P04) — AI ATS RESUME EVALUATION PLATFORM
      </text>
      <text
        x="648"
        y="38"
        textAnchor="end"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="10"
        fill="#E5E5E5"
      >
        REACT 19 · FASTAPI · GEMINI
      </text>

      {/* Tier 1: Frontend & Input */}
      <g transform="translate(32, 76)">
        <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          FRONTEND WORKSPACE
        </text>

        <rect x="16" y="48" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="74" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          REACT 19 + VITE
        </text>
        <text x="26" y="94" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Candidate &amp; Admin UI
        </text>

        <rect x="16" y="140" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          PDF / DOCX PARSER
        </text>
        <text x="26" y="186" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          PyMuPDF + Injection Check
        </text>

        <rect x="16" y="232" width="148" height="72" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <text x="26" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          QUICK &amp; DEEP SCAN
        </text>
        <text x="26" y="278" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#777777">
          Intern → Senior Scoring
        </text>
      </g>

      {/* Tier 2: FastAPI Modular Monolith */}
      <g transform="translate(248, 76)">
        <rect x="0" y="0" width="184" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="184" height="28" fill="#111111" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#FAFAF8">
          FASTAPI /API/V1
        </text>

        <rect x="16" y="48" width="152" height="124" fill="#111111" />
        <text x="28" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700" fill="#FAFAF8">
          ADAPTIVE SCORING
        </text>
        <text x="28" y="98" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • 5 Career-Level Profiles
        </text>
        <text x="28" y="116" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • TF-IDF Cosine Match
        </text>
        <text x="28" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • AnalysisStateMachine
        </text>
        <text x="28" y="152" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#E5E5E5">
          • ESCO Skill Normalization
        </text>

        <rect x="16" y="190" width="152" height="114" fill="#FAFAF8" stroke="#111111" strokeWidth="1.2" />
        <text x="28" y="218" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#111111">
          GEMINI PROVIDER
        </text>
        <text x="28" y="240" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          PII Redaction Layer
        </text>
        <text x="28" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Strict JSON Parsing
        </text>
        <text x="28" y="276" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#777777">
          Rule-Based Fallback
        </text>
      </g>

      {/* Tier 3: Data, Open Data & CI */}
      <g transform="translate(468, 76)">
        <rect x="0" y="0" width="180" height="324" fill="#FAFAF8" stroke="#111111" strokeWidth="1" />
        <rect x="0" y="0" width="180" height="28" fill="#E5E5E5" stroke="#111111" strokeWidth="1" />
        <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">
          STORAGE &amp; CI
        </text>

        {[
          { label: 'POSTGRESQL + RLS', sub: '13 Tables · SQLAlchemy' },
          { label: 'ESCO OPEN DATA', sub: 'Live API + DB Cache' },
          { label: '5-GATE CI SUITE', sub: 'Pytest · ERD · OpenAPI' },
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
  const { t } = usePortfolioData();
  const rowRef = useRef<HTMLElement | null>(null);
  const visualWrapRef = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    if (!rowRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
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

  const statusPillClass =
    project.status === 'completed'
      ? 'border-emerald-700/45 text-emerald-700 dark:border-emerald-400/45 dark:text-emerald-400'
      : project.status === 'submitted'
      ? 'border-[#821f2d]/60 text-[#6b0d21]'
      : project.status === 'release-candidate'
      ? 'border-sky-700/50 text-sky-800 dark:border-sky-400/50 dark:text-sky-300'
      : 'border-amber-700/45 text-amber-700 dark:border-amber-400/45 dark:text-amber-400';
  const statusDotClass =
    project.status === 'completed'
      ? 'bg-emerald-500'
      : project.status === 'submitted'
      ? 'bg-[#821f2d]'
      : project.status === 'release-candidate'
      ? 'bg-sky-600'
      : 'bg-amber-500 animate-pulse';

  return (
    <article
      ref={rowRef}
      className={`border-b border-rule last:border-b-0 ${
        project.featured ? 'swiss-grid-bg' : 'bg-paper'
      }`}
    >
      {/* Flagship Banner Strip for PetroTwin (P01) */}
      {project.featured && (
        <div className="border-b border-rule bg-ink text-paper px-6 sm:px-10 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-technical">
          <div className="flex items-center gap-2.5 font-semibold">
            <span className="h-2 w-2 bg-emerald-400" />
            <span>{t.projects.flagshipPrefix} · {project.projectCode}</span>
          </div>
          <span className="text-paper/75">{project.category}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Column */}
        <div
          className={`${
            project.featured ? 'lg:col-span-7 p-6 sm:p-10 md:p-14' : 'lg:col-span-7 p-6 sm:p-10 md:p-12'
          } flex flex-col justify-center ${
            project.featured ? 'bg-paper/85' : 'bg-paper'
          } border-b lg:border-b-0 ${
            reversed ? 'lg:order-2 lg:border-l border-rule' : 'lg:order-1 lg:border-r border-rule'
          }`}
        >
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
              className={`overflow-hidden bg-paper transition-transform duration-300 ${
                project.featured ? 'border-2 border-ink' : 'border border-ink'
              }`}
            >
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <ProjectVisual project={project} />
              </div>
            </div>
          </button>
        </div>

        {/* Editorial Metadata & Description Column */}
        <div
          className={`lg:col-span-5 p-6 sm:p-10 md:p-12 flex flex-col justify-between bg-paper ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="space-y-7">
            {/* Project Index, ID & Status Header */}
            <div className="flex items-baseline justify-between border-b border-rule pb-6 gap-4">
              <div className="flex items-baseline gap-3 overflow-hidden">
                <span
                  ref={numberRef}
                  className="inline-block font-mono text-5xl sm:text-6xl font-bold tracking-tighter text-ink"
                >
                  {project.number}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-technical text-muted border border-rule px-2 py-0.5">
                  {project.projectCode}
                </span>
              </div>

              <div className="text-right font-mono text-xs uppercase tracking-technical space-y-1.5">
                <div className="text-muted">{project.year}</div>
                <div
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold bg-paper ${statusPillClass}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`} />
                  <span>{project.statusBadge}</span>
                </div>
              </div>
            </div>

            {/* Category, Role, Title & Subtitle */}
            <div className="project-stagger-item space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-technical text-muted">
                {project.category}
              </div>
              <div className="font-mono text-xs font-semibold uppercase tracking-technical text-ink">
                {project.role}
              </div>
              <h3 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-ink pt-1">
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
            <div className="project-stagger-item space-y-3 pt-1">
              <div className="tech-label">{t.projects.keyCapabilities}</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-3">
                {project.focus.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-xs text-ink flex items-start gap-2"
                  >
                    <span className="h-1 w-1 bg-ink shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Tags */}
            <div className="project-stagger-item space-y-3">
              <div className="tech-label">{t.projects.technologies}</div>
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
          <div className="project-stagger-item pt-8 mt-8 border-t border-rule flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="CASE STUDY"
              className="group inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-3.5 font-mono text-xs uppercase tracking-technical border border-ink hover:bg-paper hover:text-ink transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ink"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t.projects.projectDetails}</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB"
              aria-label={`View ${project.title} source code on GitHub`}
              className="group inline-flex items-center gap-2.5 px-5 py-3.5 font-mono text-xs uppercase tracking-technical border border-ink bg-paper text-ink hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
              <span>{t.projects.github}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            {project.liveUrl && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="DEMO"
                aria-label={`Open ${project.title} live application`}
                className="group inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs uppercase tracking-technical border border-rule text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.projects.liveDemo}</span>
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const { projects, t } = usePortfolioData();
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedCaseStudy =
    selectedProjectId ? projects.find((p) => p.id === selectedProjectId) ?? null : null;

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

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.replace('#case-study-', '').replace('#', '');
      const matched = projects.find((p) => p.id === hash);
      if (matched) {
        setSelectedProjectId(matched.id);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [projects]);

  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    window.history.replaceState(null, '', `#case-study-${project.id}`);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProjectId(null);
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
          <span className="projects-header-reveal tech-label">{t.projects.sectionLabel}</span>
        </div>

        <div className="md:col-span-8 p-6 sm:p-10 overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="projects-header-reveal font-mono text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.projects.sectionHeading}
          </h2>
          <span className="projects-header-reveal font-mono text-xs uppercase tracking-technical text-muted">
            P01 PETROTWIN · P05 DRONE ANALYTICS · P04 RESUVO
          </span>
        </div>
      </div>

      {/* Project Rows */}
      <div>
        {projects.map((project, idx) => (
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
