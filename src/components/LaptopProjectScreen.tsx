import React from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface LaptopProjectScreenProps {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
  labels: {
    projectDetails: string;
    github: string;
    liveDemo: string;
    clickNextCase: string;
  };
}

const PetroTwinDisplay: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-[26px] bg-[#0e0709] text-[#f8ece4] font-mono-tech select-none">
    {/* Terminal Header */}
    <div className="flex items-center justify-between border-b border-[#3a1821] pb-[12px]">
      <div className="flex items-center gap-[10px]">
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#c94a59]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#e3a88a]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#74b48a]" />
        <span className="ml-[8px] text-[13px] font-semibold tracking-[0.08em] text-[#f0d6c6]">
          PETROTWIN V2 // UNIFIED ETL &amp; SARIMAX FORECASTING
        </span>
      </div>
      <span className="px-[10px] py-[3px] text-[11px] font-semibold tracking-[0.12em] bg-[#2a1118] border border-[#6e2433] text-[#f0d6c6]">
        {project.projectCode} · {project.statusBadge}
      </span>
    </div>

    {/* Main Data Visualization Grid */}
    <div className="grid grid-cols-12 gap-[18px] my-[16px] flex-1 min-h-0">
      {/* Left: Unified Bronze-Silver-Gold & V2 Pipeline stages */}
      <div className="col-span-5 flex flex-col justify-between bg-[#160a0e] border border-[#3a1821] p-[14px]">
        <div className="text-[11px] tracking-[0.14em] text-[#cfa89c] uppercase mb-[8px]">
          UNIFIED BRONZE–SILVER–GOLD PIPELINE
        </div>
        <div className="space-y-[8px]">
          {[
            { idx: '01', name: 'CHANGE DETECTOR', meta: '30m Cron · Content Fingerprint' },
            { idx: '02', name: '8 MARKET & TAX FEEDS', meta: 'COMECO · Brent · WTI · FX · Taxes' },
            { idx: '03', name: 'PIT ALIGN & QUARANTINE', meta: 'available_at <= cutoff · SHA-256' },
            { idx: '04', name: 'TIDB CLOUD / MYSQL', meta: '11 SQL Migrations · State Ledger' },
            { idx: '05', name: 'SARIMAX V2 + TAX ENGINE', meta: 'Rule-Based Tax · E10 Transfer' },
          ].map((step, i) => (
            <div
              key={step.idx}
              className={`px-[10px] py-[7px] border ${
                i === 4
                  ? 'bg-[#6b0d21] border-[#b45355] text-white'
                  : 'bg-[#1c0d12] border-[#35161f] text-[#f3dfd3]'
              }`}
            >
              <div className="text-[11px] font-bold tracking-[0.04em]">
                {step.idx} / {step.name}
              </div>
              <div className="text-[10px] text-[#cfa89c] mt-[2px]">{step.meta}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Forecast Chart & Verified V2 Metrics */}
      <div className="col-span-7 flex flex-col gap-[14px]">
        <div className="flex-1 bg-[#160a0e] border border-[#3a1821] p-[14px] flex flex-col">
          <div className="flex items-center justify-between mb-[8px]">
            <span className="text-[11px] tracking-[0.12em] text-[#cfa89c]">
              SARIMAX V2 · TAX POLICY DELTA &amp; BOG SCENARIOS
            </span>
            <span className="text-[10px] text-[#f0d6c6]">DA 70.64% · n=218 →</span>
          </div>
          <svg viewBox="0 0 420 155" className="w-full flex-1 block">
            <defs>
              <linearGradient id="ptArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c94a59" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#c94a59" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {[30, 65, 100, 135].map((y) => (
              <line key={y} x1="12" y1={y} x2="408" y2={y} stroke="#2e131b" strokeWidth="1" />
            ))}
            <line
              x1="286"
              y1="14"
              x2="286"
              y2="142"
              stroke="#e3a88a"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <polygon
              points="286,62 324,48 362,54 402,38 402,86 362,94 324,84 286,62"
              fill="rgba(240,214,198,0.14)"
            />
            <polygon
              points="18,124 56,110 94,116 132,90 170,96 208,74 246,80 286,62 286,140 18,140"
              fill="url(#ptArea)"
            />
            <polyline
              fill="none"
              stroke="#f0d6c6"
              strokeWidth="2.4"
              points="18,124 56,110 94,116 132,90 170,96 208,74 246,80 286,62"
            />
            <polyline
              fill="none"
              stroke="#e36d79"
              strokeWidth="2.4"
              strokeDasharray="5 3"
              points="286,62 324,65 362,72 402,58"
            />
            {[
              [18, 124],
              [94, 116],
              [170, 96],
              [246, 80],
              [286, 62],
              [324, 65],
              [362, 72],
              [402, 58],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.5"
                fill={idx >= 4 ? '#e36d79' : '#0e0709'}
                stroke="#f0d6c6"
                strokeWidth="1.6"
              />
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-[10px]">
          {[
            { k: 'V2 TEST MAE', v: '1,242', sub: '-5.5% vs V1 (VND/L)' },
            { k: 'MIGRATIONS', v: '001–011', sub: 'TiDB / MySQL' },
            { k: 'E10 TRANSFER', v: '883', sub: '-19.1% vs Naive' },
          ].map((m) => (
            <div key={m.k} className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[10px]">
              <div className="text-[9.5px] tracking-[0.14em] text-[#cfa89c]">{m.k}</div>
              <div className="text-[19px] font-bold text-white leading-tight mt-[2px]">{m.v}</div>
              <div className="text-[10px] text-[#cfa89c] mt-[2px]">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Tech pills row (bottom spacing reserved for action bar) */}
    <div className="flex flex-wrap gap-[6px] pb-[56px]">
      {project.technologies.slice(0, 9).map((tech) => (
        <span
          key={tech}
          className="px-[8px] py-[3px] text-[10.5px] bg-[#1e0e14] border border-[#4a1e2a] text-[#ead3c1]"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const DroneAnalyticsDisplay: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-[26px] bg-[#0e0709] text-[#f8ece4] font-mono-tech select-none">
    <div className="flex items-center justify-between border-b border-[#3a1821] pb-[12px]">
      <div className="flex items-center gap-[10px]">
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#c94a59]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#e3a88a]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#74b48a]" />
        <span className="ml-[8px] text-[13px] font-semibold tracking-[0.08em] text-[#f0d6c6]">
          DRONE ANALYTICS // PROVENANCE-FIRST UAS ETL
        </span>
      </div>
      <span className="px-[10px] py-[3px] text-[11px] font-semibold tracking-[0.12em] bg-[#2a1118] border border-[#6e2433] text-[#f0d6c6]">
        {project.projectCode} · {project.statusBadge}
      </span>
    </div>

    <div className="grid grid-cols-12 gap-[18px] my-[16px] flex-1 min-h-0">
      {/* Left: 3-Dataset Partition */}
      <div className="col-span-6 flex flex-col justify-between bg-[#160a0e] border border-[#3a1821] p-[16px]">
        <div className="text-[11px] tracking-[0.14em] text-[#cfa89c] uppercase">
          THREE-DATASET PROVENANCE ARCHITECTURE
        </div>
        <div className="space-y-[10px] my-[10px]">
          {[
            {
              tag: 'BRANCH 01',
              title: 'APPLICATIONS DATASET',
              desc: 'Cargo delivery, traffic monitoring, surveying & rescue (2015–2026)',
            },
            {
              tag: 'BRANCH 02',
              title: 'PERFORMANCE DATASET',
              desc: 'Unit normalization -> canonical kg, km, min (nullable Int64/float64)',
            },
            {
              tag: 'BRANCH 03',
              title: 'MARKET DATASET',
              desc: 'Strict is_forecast partition separating observed history vs projections',
            },
          ].map((b) => (
            <div key={b.tag} className="p-[11px] bg-[#1c0d12] border border-[#3c1823]">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-[#f0d6c6]">{b.title}</span>
                <span className="text-[9.5px] text-[#e36d79]">{b.tag}</span>
              </div>
              <div className="text-[10.5px] text-[#cfa89c] mt-[4px] leading-snug">{b.desc}</div>
            </div>
          ))}
        </div>
        <div className="text-[10.5px] text-[#74b48a] border-t border-[#3a1821] pt-[8px]">
          ✓ SYNTH-* sample guard active · Pandera &gt;= 0.20 · Parquet + CSV
        </div>
      </div>

      {/* Right: Quality Gates & CI */}
      <div className="col-span-6 flex flex-col gap-[14px]">
        <div className="flex-1 bg-[#160a0e] border border-[#3a1821] p-[16px] flex flex-col justify-between">
          <div className="text-[11px] tracking-[0.14em] text-[#cfa89c] uppercase">
            CLI PIPELINE &amp; QUALITY GATES
          </div>
          <div className="space-y-[7px] text-[11px]">
            {[
              'EXTRACT  -> UTF-8 CSVs + Sample Guard',
              'CLEAN    -> kg / km / min · Zero-Silent-Mutation',
              'VALIDATE -> Pandera Contracts (src/schemas.py)',
              'ISOLATE  -> rejected_<dataset>.csv + errors',
              'REPORT   -> quality_report.json / .md',
            ].map((line) => (
              <div
                key={line}
                className="px-[10px] py-[6px] bg-[#14080c] border-l-2 border-[#b45355] text-[#f3dfd3]"
              >
                {line}
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#cfa89c] pt-[6px]">
            VERIFIED SOURCES: FAA UDDS · EASA · ICAO · WORLD BANK
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[10px]">
          <div className="bg-[#6b0d21] border border-[#b45355] px-[12px] py-[10px]">
            <div className="text-[9.5px] tracking-[0.14em] text-[#f0d6c6]">PYTHON CI MATRIX</div>
            <div className="text-[18px] font-bold text-white mt-[2px]">3.11 &amp; 3.12</div>
            <div className="text-[10px] text-[#f0d6c6]">Ruff · Pytest · Parquet</div>
          </div>
          <div className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[10px]">
            <div className="text-[9.5px] tracking-[0.14em] text-[#cfa89c]">SCOPE STATUS</div>
            <div className="text-[18px] font-bold text-white mt-[2px]">M1 READY</div>
            <div className="text-[10px] text-[#cfa89c]">RQ1–RQ7 &amp; EDA ongoing</div>
          </div>
        </div>
      </div>
    </div>

    <div className="flex flex-wrap gap-[6px] pb-[56px]">
      {project.technologies.slice(0, 9).map((tech) => (
        <span
          key={tech}
          className="px-[8px] py-[3px] text-[10.5px] bg-[#1e0e14] border border-[#4a1e2a] text-[#ead3c1]"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const ResuvoDisplay: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-[26px] bg-[#0e0709] text-[#f8ece4] font-mono-tech select-none">
    <div className="flex items-center justify-between border-b border-[#3a1821] pb-[12px]">
      <div className="flex items-center gap-[10px]">
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#c94a59]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#e3a88a]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#74b48a]" />
        <span className="ml-[8px] text-[13px] font-semibold tracking-[0.08em] text-[#f0d6c6]">
          RESUVO // AI-POWERED ATS RESUME EVALUATION
        </span>
      </div>
      <span className="px-[10px] py-[3px] text-[11px] font-semibold tracking-[0.12em] bg-[#2a1118] border border-[#6e2433] text-[#f0d6c6]">
        {project.projectCode} · WAVE 5 {project.statusBadge}
      </span>
    </div>

    <div className="grid grid-cols-12 gap-[18px] my-[16px] flex-1 min-h-0">
      {/* Left: 5-Level Adaptive Scoring */}
      <div className="col-span-7 flex flex-col justify-between bg-[#160a0e] border border-[#3a1821] p-[16px]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] tracking-[0.14em] text-[#cfa89c]">
            5-LEVEL ADAPTIVE SCORING ENGINE
          </span>
          <span className="text-[10.5px] text-[#f0d6c6]">QUICK SCAN · DEEP SCAN</span>
        </div>

        <div className="space-y-[10px] my-[12px]">
          {[
            { label: 'ATS COMPATIBILITY & STRUCTURE', pct: 94 },
            { label: 'ESCO TAXONOMY SKILL OVERLAP', pct: 88 },
            { label: 'TF-IDF COSINE JD MATCHING', pct: 84 },
            { label: 'QUANTIFIED IMPACT & VERBS', pct: 91 },
          ].map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between text-[10.5px] mb-[4px]">
                <span className="text-[#f3dfd3]">{bar.label}</span>
                <span className="text-[#f0d6c6] font-bold">{bar.pct}%</span>
              </div>
              <div className="h-[7px] bg-[#251017] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#821f2d] to-[#e3a88a]"
                  style={{ width: `${bar.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-[6px] pt-[8px] border-t border-[#3a1821] text-[10px]">
          {['INTERN', 'FRESHER', 'JUNIOR', 'MIDDLE', 'SENIOR'].map((lvl, idx) => (
            <span
              key={lvl}
              className={`px-[8px] py-[4px] border ${
                idx === 0
                  ? 'bg-[#6b0d21] border-[#b45355] text-white font-bold'
                  : 'bg-[#1c0d12] border-[#3a1821] text-[#cfa89c]'
              }`}
            >
              {lvl}
            </span>
          ))}
        </div>
      </div>

      {/* Right: Architecture & 5-Gate CI */}
      <div className="col-span-5 flex flex-col gap-[12px]">
        <div className="flex-1 bg-[#160a0e] border border-[#3a1821] p-[14px] flex flex-col justify-between">
          <div className="text-[11px] tracking-[0.14em] text-[#cfa89c]">
            PRIVACY-SAFE AI &amp; PARITY CI
          </div>
          <ul className="space-y-[7px] text-[10.5px] text-[#f3dfd3] m-0 p-0 list-none">
            <li>• PDF/DOCX + Scanned &amp; Injection Guard</li>
            <li>• Gemini API + redact_pii() + Rule Fallback</li>
            <li>• 13 PostgreSQL Tables + RLS Policies</li>
            <li>• 5-Gate CI: Ruff, Pytest, ERD, OpenAPI</li>
          </ul>
          <div className="px-[10px] py-[6px] bg-[#6b0d21] border border-[#b45355] text-[10.5px] text-white">
            MODULAR MONOLITH · 6-MEMBER TEAM
          </div>
        </div>
      </div>
    </div>

    <div className="flex flex-wrap gap-[6px] pb-[56px]">
      {project.technologies.slice(0, 9).map((tech) => (
        <span
          key={tech}
          className="px-[8px] py-[3px] text-[10.5px] bg-[#1e0e14] border border-[#4a1e2a] text-[#ead3c1]"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const AgentixDisplay: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-[26px] bg-[#0e0709] text-[#f8ece4] font-mono-tech select-none">
    {/* Terminal Header */}
    <div className="flex items-center justify-between border-b border-[#3a1821] pb-[12px]">
      <div className="flex items-center gap-[10px]">
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#c94a59]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#e3a88a]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#74b48a]" />
        <span className="ml-[8px] text-[13px] font-semibold tracking-[0.08em] text-[#f0d6c6]">
          AGENTIX // LOCAL-FIRST AI AGENT SKILLS FRAMEWORK
        </span>
      </div>
      <span className="px-[10px] py-[3px] text-[11px] font-semibold tracking-[0.12em] bg-[#2a1118] border border-[#6e2433] text-[#f0d6c6]">
        {project.projectCode} · v1.0.0-RC.1
      </span>
    </div>

    {/* Main Skills Architecture & Exploratory Benchmark Grid */}
    <div className="grid grid-cols-12 gap-[18px] my-[16px] flex-1 min-h-0">
      {/* Left: 3 Core Skills + Coordination Engines */}
      <div className="col-span-7 flex flex-col justify-between bg-[#160a0e] border border-[#3a1821] p-[14px]">
        <div className="flex items-center justify-between mb-[6px]">
          <span className="text-[11px] tracking-[0.14em] text-[#cfa89c] uppercase">
            3 CORE SKILLS &amp; COORDINATION ENGINES
          </span>
          <span className="text-[9.5px] tracking-[0.1em] text-[#e3a88a]">
            LESS CONTEXT · SMARTER AGENTS
          </span>
        </div>

        <div className="space-y-[7px]">
          {[
            {
              idx: '01',
              name: 'DIMINN-WORKFLOW SKILL',
              meta: '11-Stage Lifecycle · Approval Gates · KISS / DRY / YAGNI',
              highlight: false,
            },
            {
              idx: '02',
              name: 'AGENTIX-KNOWLEDGE ENGINE',
              meta: '187 Verified Entries · 405 Sources · Budgeted Ranked Retrieval',
              highlight: true,
            },
            {
              idx: '03',
              name: 'AGENTIX-FLOWMAP ENGINE',
              meta: 'Git-Aware Python AST · Symbols · Change-Impact & Drift Checks',
              highlight: false,
            },
            {
              idx: '04',
              name: 'INTEGRATION & PROFILES',
              meta: 'FAST · STANDARD · DEEP · RECOVERY · Budgeted Context Assembly',
              highlight: false,
            },
            {
              idx: '05',
              name: 'CONTEXT RECOVERY & INSTALLER',
              meta: 'Checkpoints · 11-Cat Conflicts · Antigravity / Codex / Claude / Gemini',
              highlight: false,
            },
          ].map((stage) => (
            <div
              key={stage.idx}
              className={`px-[10px] py-[6.5px] border ${
                stage.highlight
                  ? 'bg-[#6b0d21] border-[#b45355] text-white'
                  : 'bg-[#1c0d12] border-[#35161f] text-[#f3dfd3]'
              }`}
            >
              <div className="text-[11px] font-bold tracking-[0.04em]">
                {stage.idx} / {stage.name}
              </div>
              <div className="text-[9.5px] text-[#cfa89c] mt-[2px] leading-snug">
                {stage.meta}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Exploratory Benchmarks & Portability */}
      <div className="col-span-5 flex flex-col gap-[12px]">
        <div className="flex-1 bg-[#160a0e] border border-[#3a1821] p-[14px] flex flex-col justify-between">
          <div className="text-[11px] tracking-[0.12em] text-[#cfa89c] uppercase">
            EXPLORATORY BENCHMARK (24 TRIALS)
          </div>

          <div className="space-y-[8px] my-[6px]">
            <div className="p-[9px] bg-[#1c0d12] border-l-2 border-[#74b48a]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#cfa89c]">VS BASELINE (E2)</span>
                <span className="text-[13px] font-bold text-[#74b48a]">-22.84% TOKENS</span>
              </div>
              <div className="text-[9.5px] text-[#f3dfd3] mt-[2px]">
                201.6K → 155.6K mean · 24/24 paired
              </div>
            </div>

            <div className="p-[9px] bg-[#1c0d12] border-l-2 border-[#e3a88a]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#cfa89c]">VS ORIGINAL (E)</span>
                <span className="text-[13px] font-bold text-[#e3a88a]">-29.06% TOKENS</span>
              </div>
              <div className="text-[9.5px] text-[#f3dfd3] mt-[2px]">
                -18.36% event span · Exploratory (p=0.375)
              </div>
            </div>

            <div className="p-[9px] bg-[#2a1118] border border-[#6e2433]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#f0d6c6]">LOCAL-FIRST CORE</span>
                <span className="text-[11px] font-bold text-white">ZERO DB / API</span>
              </div>
              <div className="text-[9.5px] text-[#cfa89c] mt-[2px]">
                Pure Python 3.10+ · MIT License
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[10px]">
          <div className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[9px]">
            <div className="text-[9px] tracking-[0.14em] text-[#cfa89c]">KNOWLEDGE</div>
            <div className="text-[17px] font-bold text-white mt-[2px]">187</div>
            <div className="text-[9.5px] text-[#cfa89c]">405 Sources</div>
          </div>
          <div className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[9px]">
            <div className="text-[9px] tracking-[0.14em] text-[#cfa89c]">ADAPTERS</div>
            <div className="text-[17px] font-bold text-white mt-[2px]">4 AGENTS</div>
            <div className="text-[9.5px] text-[#cfa89c]">Manifest Install</div>
          </div>
        </div>
      </div>
    </div>

    {/* Tech pills row (bottom spacing reserved for action bar) */}
    <div className="flex flex-wrap gap-[6px] pb-[56px]">
      {project.technologies.slice(0, 9).map((tech) => (
        <span
          key={tech}
          className="px-[8px] py-[3px] text-[10.5px] bg-[#1e0e14] border border-[#4a1e2a] text-[#ead3c1]"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const MinhHarnessDisplay: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-[26px] bg-[#0e0709] text-[#f8ece4] font-mono-tech select-none">
    {/* Terminal Header */}
    <div className="flex items-center justify-between border-b border-[#3a1821] pb-[12px]">
      <div className="flex items-center gap-[10px]">
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#c94a59]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#e3a88a]" />
        <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#74b48a]" />
        <span className="ml-[8px] text-[13px] font-semibold tracking-[0.08em] text-[#f0d6c6]">
          MINH HARNESS // HARBOR 0.27.0 AGENT HARNESS · ARCHITECTURE VIEW
        </span>
      </div>
      <span className="px-[10px] py-[3px] text-[11px] font-semibold tracking-[0.12em] bg-[#6b0d21] border border-[#b45355] text-white">
        {project.projectCode} · {project.statusBadge}
      </span>
    </div>

    {/* Main Architecture & Evaluation Grid */}
    <div className="grid grid-cols-12 gap-[18px] my-[16px] flex-1 min-h-0">
      {/* Left: Verified Execution Workflow & Model Orchestration */}
      <div className="col-span-7 flex flex-col justify-between bg-[#160a0e] border border-[#3a1821] p-[14px]">
        <div className="flex items-center justify-between mb-[6px]">
          <span className="text-[11px] tracking-[0.14em] text-[#cfa89c] uppercase">
            AUTONOMOUS EXECUTION WORKFLOW
          </span>
          <span className="text-[9.5px] tracking-[0.1em] text-[#e3a88a]">
            CONCEPTUAL DIAGRAM
          </span>
        </div>

        <div className="space-y-[7px]">
          {[
            {
              idx: '01',
              name: 'AGENT ORCHESTRATOR',
              meta: 'MinhAgent(BaseAgent) · 40-Step Loop · 520s Internal Deadline',
              highlight: false,
            },
            {
              idx: '02',
              name: 'VNPT LLM GATEWAY',
              meta: '2-Phase Routing (v-swift → v-pro) · Shared 20 RPM / 200K TPM',
              highlight: true,
            },
            {
              idx: '03',
              name: 'MULTIMODAL TOOL ADAPTERS',
              meta: 'XLSX · PDF · Image · Web ERP · X11 (:99) · Desktop API',
              highlight: false,
            },
            {
              idx: '04',
              name: 'VERIFIER & CONTEXT GUARD',
              meta: 'OutputVerifier · SHA-256 Protected Inputs · Compaction',
              highlight: false,
            },
            {
              idx: '05',
              name: 'TRAJECTORY & ISOLATION',
              meta: 'ATIF-v1.8 Atomic Flush · SecretRedactor · Docker UID 65534 RO',
              highlight: false,
            },
          ].map((stage) => (
            <div
              key={stage.idx}
              className={`px-[10px] py-[6.5px] border ${
                stage.highlight
                  ? 'bg-[#6b0d21] border-[#b45355] text-white'
                  : 'bg-[#1c0d12] border-[#35161f] text-[#f3dfd3]'
              }`}
            >
              <div className="text-[11px] font-bold tracking-[0.04em]">
                {stage.idx} / {stage.name}
              </div>
              <div className="text-[9.5px] text-[#cfa89c] mt-[2px] leading-snug">
                {stage.meta}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Verified Dev Benchmarks & Runtime Constraints */}
      <div className="col-span-5 flex flex-col gap-[12px]">
        <div className="flex-1 bg-[#160a0e] border border-[#3a1821] p-[14px] flex flex-col justify-between">
          <div className="text-[11px] tracking-[0.12em] text-[#cfa89c] uppercase">
            DEV BENCHMARKS (NOT OFFICIAL SCORE)
          </div>

          <div className="space-y-[8px] my-[6px]">
            <div className="p-[9px] bg-[#1c0d12] border-l-2 border-[#74b48a]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#cfa89c]">OFFICIAL EXAMPLES</span>
                <span className="text-[13px] font-bold text-[#74b48a]">6 / 6 · 1.000</span>
              </div>
              <div className="text-[9.5px] text-[#f3dfd3] mt-[2px]">
                Docker Verifier · F/G/P=1 · 0 Exceptions
              </div>
            </div>

            <div className="p-[9px] bg-[#1c0d12] border-l-2 border-[#e3a88a]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#cfa89c]">PUBLIC (INTERNAL)</span>
                <span className="text-[13px] font-bold text-[#e3a88a]">5 / 5 VERIFIED</span>
              </div>
              <div className="text-[9.5px] text-[#f3dfd3] mt-[2px]">
                X11 · Desktop · XLSX · Vision · Web ERP
              </div>
            </div>

            <div className="p-[9px] bg-[#2a1118] border border-[#6e2433]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#f0d6c6]">ROUND 2 PRIVATE</span>
                <span className="text-[11px] font-bold text-white">SUBMITTED</span>
              </div>
              <div className="text-[9.5px] text-[#cfa89c] mt-[2px]">
                VNPT AI Hackathon 2026 · Track 2
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[10px]">
          <div className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[9px]">
            <div className="text-[9px] tracking-[0.14em] text-[#cfa89c]">RATE LIMITER</div>
            <div className="text-[17px] font-bold text-white mt-[2px]">20 RPM</div>
            <div className="text-[9.5px] text-[#cfa89c]">200K TPM Shared</div>
          </div>
          <div className="bg-[#160a0e] border border-[#3a1821] px-[12px] py-[9px]">
            <div className="text-[9px] tracking-[0.14em] text-[#cfa89c]">TEST SUITE</div>
            <div className="text-[17px] font-bold text-white mt-[2px]">42 TESTS</div>
            <div className="text-[9.5px] text-[#cfa89c]">Pytest · Offline</div>
          </div>
        </div>
      </div>
    </div>

    {/* Tech pills row (bottom spacing reserved for action bar) */}
    <div className="flex flex-wrap gap-[6px] pb-[56px]">
      {project.technologies.slice(0, 9).map((tech) => (
        <span
          key={tech}
          className="px-[8px] py-[3px] text-[10.5px] bg-[#1e0e14] border border-[#4a1e2a] text-[#ead3c1]"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

export const LaptopProjectScreen: React.FC<LaptopProjectScreenProps> = ({
  project,
  onOpenCaseStudy,
  labels,
}) => {
  return (
    <div
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 2 }}
    >
      {project.visualType === 'petrotwin' && <PetroTwinDisplay project={project} />}
      {project.visualType === 'drone-analytics' && <DroneAnalyticsDisplay project={project} />}
      {project.visualType === 'agentix' && <AgentixDisplay project={project} />}
      {project.visualType === 'minh-harness' && <MinhHarnessDisplay project={project} />}
      {project.visualType === 'resuvo' && <ResuvoDisplay project={project} />}

      {/* Interactive Action Bar pinned to bottom of the laptop display (above screen-hit) */}
      <div
        className="absolute bottom-0 inset-x-0 px-[26px] py-[12px] bg-gradient-to-t from-[#090406] via-[#0e0709]/95 to-transparent flex items-center justify-between gap-[10px]"
        style={{ zIndex: 12 }}
      >
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(project);
            }}
            className="inline-flex items-center gap-[6px] px-[14px] py-[7px] bg-[#ffffff] text-[#0d0f0e] text-[12px] font-bold tracking-[0.02em] uppercase cursor-pointer border-0 hover:bg-[#f0d6c6] transition-colors"
          >
            <BookOpen className="w-[14px] h-[14px]" />
            <span>{labels.projectDetails}</span>
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-[6px] px-[12px] py-[7px] bg-[#241017] border border-[#6e2433] text-[#f8ece4] text-[12px] font-semibold tracking-[0.02em] uppercase no-underline hover:bg-[#3a1723] transition-colors"
          >
            <Github className="w-[13px] h-[13px]" />
            <span>{labels.github}</span>
            <ArrowUpRight className="w-[13px] h-[13px]" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-[6px] px-[12px] py-[7px] bg-[#6b0d21] border border-[#b45355] text-[#ffffff] text-[12px] font-semibold tracking-[0.02em] uppercase no-underline hover:bg-[#821f2d] transition-colors"
            >
              <ExternalLink className="w-[13px] h-[13px]" />
              <span>{labels.liveDemo}</span>
            </a>
          )}
        </div>

        <span className="font-mono-tech text-[10.5px] text-[#cfa89c] tracking-[0.08em]">
          {labels.clickNextCase}
        </span>
      </div>
    </div>
  );
};
