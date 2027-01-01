export interface CaseStudyFeatureGroup {
  category: string;
  items: string[];
}

export interface CaseStudyTechStackRow {
  category: string;
  technology: string;
  versionOrDetail: string;
}

export interface ProjectBenchmarkEntry {
  group: string;
  label: string;
  metric: string;
  qualification: string;
  tone: 'verified' | 'internal' | 'pending';
}

export interface ProjectCaseStudy {
  slogan: string;
  repoBadge: string;
  verifiedSummary: string;
  statusNote: string;
  overview: string[];
  problem: {
    title: string;
    summary: string;
    points: string[];
    conclusion: string;
  };
  solution: {
    title: string;
    paragraphs: string[];
  };
  keyFeatures: CaseStudyFeatureGroup[];
  architecture: {
    badge: string;
    summary: string;
    layers: {
      name: string;
      role: string;
    }[];
  };
  benchmarks?: ProjectBenchmarkEntry[];
  historicalNote?: string;
  responsibilities: string[];
  contributions: string[];
  engineeringHighlights: {
    title: string;
    detail: string;
  }[];
  techStackTable: CaseStudyTechStackRow[];
}

export interface ProjectItem {
  id: string;
  projectCode: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  category: string;
  year: string;
  status: 'completed' | 'in-development' | 'submitted' | 'release-candidate';
  statusBadge: string;
  featured?: boolean;
  focus: string[];
  technologies: string[];
  href: string;
  repoUrl: string;
  liveUrl?: string;
  portfolioUrl?: string;
  visualType: 'petrotwin' | 'drone-analytics' | 'agentix' | 'minh-harness' | 'resuvo';
  caseStudy: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
  featured?: boolean;
  diagramType:
    | 'pipeline'
    | 'code'
    | 'database'
    | 'automation'
    | 'ml'
    | 'fullstack'
    | 'leadership'
    | 'agent';
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issuerLogoType: 'openai' | 'claude' | 'ibm' | 'google';
  platform: string;
  issuedDate: string;
  recipient: string;
  href: string;
}

export type CompetitionStatus = 'in-progress' | 'submitted' | 'completed' | 'upcoming';

export interface CompetitionBenchmark {
  label: string;
  value: string;
}

export interface CompetitionItem {
  id: string;
  index: string;
  name: string;
  organizer: string;
  track?: string;
  stage?: string;
  projectName?: string;
  projectId?: string;
  category?: string;
  year: string;
  role: string;
  status: CompetitionStatus;
  statusLabel: string;
  description: string;
  technologies: string[];
  officialUrl?: string;
  achievements?: string[];
  benchmarks?: CompetitionBenchmark[];
}

export const PERSONAL_INFO = {
  brand: 'DIMINN.',
  name: 'Diminn',
  fullName: 'Le Hoang Duy Minh',
  primaryTitle: 'Aspiring Data Engineer',
  rotatingTitles: ['Data Engineer', 'Data Scientist', 'AI Engineer'] as const,
  role: 'Data Engineering | Data Science | AI Engineering',
  headline: 'Building Reliable Data Pipelines & Intelligent Systems.',
  introduction:
    'Building reliable data pipelines, automated workflows, and intelligent applications.',
  aboutParagraphs: [
    'I am a third-year Data Science and Artificial Intelligence student at the University of Transport Ho Chi Minh City (UTH), with a primary career focus on Data Engineering.',
    'Through leading collaborative projects and developing AI-powered systems, I have gained hands-on experience in automated data pipelines, relational databases, time-series forecasting, software engineering, and AI Agent Harness development.',
    'My goal is to build reliable, scalable, and reproducible data and AI systems that transform complex requirements into practical engineering solutions.',
  ],
  location: 'Ho Chi Minh City, Vietnam',
  university: 'University of Transport Ho Chi Minh City (UTH)',
  major: 'Data Science and Artificial Intelligence',
  academicLevel: 'Third-Year Student',
  availability: 'Open to Data Engineering Internships & Projects',
  email: 'dminondastr06@gmail.com',
  githubUsername: 'dmins06',
  githubUrl: 'https://github.com/dmins06',
  linkedinUrl: 'https://www.linkedin.com/in/dmins06',
  portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
  avatarUrl: '/avatar.png',
  cvUrl: '/Le_Hoang_Duy_Minh_CV.pdf',
  cvFileName: 'Le_Hoang_Duy_Minh_CV.pdf',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'petrotwin',
    projectCode: 'P01',
    number: '01',
    title: 'PetroTwin',
    subtitle: 'Automated Fuel Market Data Engineering & Time-Series Forecasting Platform',
    description:
      'Flagship end-to-end data engineering and forecasting platform (V2) uniting an 8-source Bronze–Silver–Gold pipeline (COMECO retail fuel, EIA/FRED Brent & WTI crude, SBV USD/VND FX, and statutory fuel taxes), 11 TiDB Cloud / MySQL migrations, a SARIMAX-only engine with a deterministic Rule-Based Tax Policy Engine, E10 RON95 cold-start transfer, and automated actual-price reconciliation.',
    role: 'Team Leader | Data Engineering Lead',
    category: 'Data Engineering · Time-Series Forecasting',
    year: '2026',
    status: 'completed',
    statusBadge: 'COMPLETED',
    featured: true,
    focus: [
      'Unified Bronze–Silver–Gold Pipeline (8 Sources)',
      'Brent & WTI Spot Crude + USD/VND FX Ingestion',
      'Historical Fuel Taxes (VAT, Excise, EPT, Import Duty)',
      'SARIMAX V2 + Rule-Based Tax Policy Engine',
      'E10 RON95 Cold-Start Transfer Methodology',
      'Forecast Monitoring & Actual-Price Reconciliation',
    ],
    technologies: [
      'Python',
      'Pandas',
      'MySQL',
      'TiDB Cloud',
      'SQLAlchemy',
      'Statsmodels (SARIMAX)',
      'Scikit-learn',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'GitHub Actions',
      'Pytest',
    ],
    href: 'https://github.com/dmins06/PetroTwin-',
    repoUrl: 'https://github.com/dmins06/PetroTwin-',
    liveUrl: 'https://petro-twin-three.vercel.app',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'petrotwin',
    caseStudy: {
      slogan: 'Unified fuel market data engineering, deterministic tax rules, and SARIMAX forecasting.',
      repoBadge: 'dmins06/PetroTwin-',
      verifiedSummary:
        'Verified against the latest dmins06/PetroTwin main branch: 174 commits by dmins06 alongside 4 collaborators and github-actions[bot], Unified Bronze–Silver–Gold pipeline (dataset_id d15f0bcb467f88f56f75), 11 TiDB Cloud / MySQL migrations (001–011), SARIMAX-only V2 architecture with Rule-Based Tax Policy Engine, 11 executed Jupyter research notebooks, FastAPI backend, and Next.js 15 dashboard.',
      statusNote:
        'PetroTwin V2 core pipelines, SARIMAX-only candidate package (petrotwin-v2-sarimax-candidate), and event-driven GitHub Actions workflows (petrotwin-detect.yml, petrotwin-update.yml, ci-regression.yml) are verified on main. Documented limitations: 10 quarterly IMPORT_DUTY:weighted_average_actual records remain NULL/unverified (never substituted with MFN), and the E10 RON95 cold-start transfer package remains provisional until >=60 post-2025 training cycles pass the standalone gate.',
      overview: [
        'PetroTwin (P01) is a collaborative data engineering and time-series forecasting platform monitoring domestic Vietnamese retail fuel adjustments alongside global Brent and WTI crude oil benchmarks, USD/VND exchange rates, and statutory fuel tax policies.',
        'In PetroTwin V2, the system transitioned to a deterministic Bronze–Silver–Gold unified data pipeline, a SARIMAX-only forecasting engine paired with a rule-based legal Tax Policy Engine (covering VAT, excise/special consumption tax, environmental protection tax, and import duty), preserved auxiliary BOG modules, and a provisional cold-start transfer methodology for E10 RON95.',
      ],
      problem: {
        title: 'Fragmented Market Signals, Statutory Tax Shifts & Cold-Start Fuel Products',
        summary:
          'Modeling domestic Vietnamese retail fuel price adjustments requires coordinating heterogeneous economic, market, and legal feeds without introducing temporal leakage:',
        points: [
          'Domestic retail fuel announcements (COMECO), global crude spot series (Brent & WTI), USD/VND reference rates, and statutory fuel tax decrees publish on distinct schedules and irregular regulation cycles (7, 10, or 15 days).',
          'Statutory tax transitions (VAT, Environmental Protection Tax, Special Consumption Tax, and Import Duty such as Decision 482/QD-TTg and Resolution 54/2026/NQ-CP) create sudden price step-changes that purely statistical models cannot anticipate alone.',
          'Newly introduced fuel products such as E10 RON95 (launched mid-2025) lack sufficient independent historical rows for standalone SARIMAX fitting, while older RON95-III was discontinued after May 2026.',
        ],
        conclusion:
          'Accurate, auditable forecasting requires strict point-in-time Bronze–Silver–Gold ingestion, deterministic tax policy modeling separated from market forecasting, cold-start transfer without synthetic history fabrication, and automated actual-price reconciliation.',
      },
      solution: {
        title: 'Unified Bronze–Silver–Gold Pipeline, SARIMAX V2 & Rule-Based Tax Policy Engine',
        paragraphs: [
          'PetroTwin V2 orchestrates 8 data sources through a modular Bronze–Silver–Gold pipeline (src/petrotwin/unified/, CLI petrotwin-unified) enforcing strict point-in-time joins (available_at <= forecast_cutoff), zero-price quarantine gates, byte-for-byte reproducible SHA-256 Gold datasets, and 11 ordered MySQL / TiDB Cloud migrations (including tax tables, crude oil tables, unified dataset registry, and a SARIMAX state ledger).',
          'For forecasting, PetroTwin V2 standardizes exclusively on per-product SARIMAX models with market exogenous set S8 (Brent, USD/VND, Brent–WTI spread, lagged returns, 7-day rolling volatility), combined with a deterministic Rule-Based Tax Policy Engine (Method B incremental policy delta), preserved BOG Logistic Regression / Median Scenario modules, and MAP-shrinkage calibrated transfer (E10-T4) for E10 RON95 cold-start forecasting.',
        ],
      },
      keyFeatures: [
        {
          category: 'Unified Bronze–Silver–Gold Pipeline & Event-Driven Ingestion',
          items: [
            'Two-stage GitHub Actions pipeline (petrotwin-detect.yml 30m cron content-fingerprint detector -> petrotwin-update.yml repository_dispatch) with lock management and TiDB Cloud synchronization.',
            'Integrates 8 data groups: COMECO domestic fuel, EIA/FRED Brent Spot (DCOILBRENTEU) & WTI Spot (DCOILWTICO), SBV/Algolab USD/VND FX, and 4 statutory tax policy series.',
            'Point-in-time alignment (available_at <= forecast_cutoff), explicit zero-price quarantine (64 placeholder fuel-oil rows isolated cleanly), and byte-identical SHA-256 Gold datasets.',
          ],
        },
        {
          category: 'Historical Fuel Taxation Data & Rule-Based Tax Policy Engine',
          items: [
            'Legally traceable historical tax module (2018-08-21 to present; 29 official sources from vanban.chinhphu.vn, 316 policies) covering VAT, Environmental Protection Tax (EPT), Special Consumption Tax / Excise Tax (SCT), and Import Duty (MFN & weighted-average actual).',
            'Deterministic leakage-safe policy lookup (petrotwin.taxes.get_tax_policy) and Rule-Based Tax Policy Engine (petrotwin-tax-engine-v2.0.0) applying incremental policy-delta adjustments (Method B) without double-counting.',
            'Handles off-cycle tax transitions (e.g., Decision 482/QD-TTg and 2027-01-01 / 54/2026/NQ-CP extensions) with 0.00 VND distortion on unchanged tax cycles.',
          ],
        },
        {
          category: 'SARIMAX V2 Architecture & E10 RON95 Cold-Start Methodology',
          items: [
            'Per-fuel SARIMAX-only candidate package (petrotwin-v2-sarimax-candidate) using exogenous set S8 (Brent, USD/VND, Brent–WTI spread, returns, 7d volatility) and W4 fixed-state / W5b periodic-refit strategies.',
            'E10 RON95 Cold-Start Transfer (E10-T4, provisional): transfers calibrated SARIMAX dynamics from overlapping discontinued RON95-III (51 overlap cycles, r = 0.9980) via MAP shrinkage + Tax Engine without fabricating pre-2025 history.',
            'Preserves BOG Logistic Regression (bog_probability.joblib) and BOG Median Scenario (bog_scenario.joblib) byte-for-byte alongside 11 executed Jupyter research notebooks.',
          ],
        },
        {
          category: 'TiDB Cloud Store, Reconciliation & FastAPI / Next.js Serving',
          items: [
            '11 progressive MySQL / TiDB Cloud migrations (001–011) covering observations, forecast logs, monitoring hardening, tax tables (008), crude oil tables (009), unified dataset registry (010), and SARIMAX state ledger (011).',
            'Automated post-publication actual-price reconciliation matching official domestic price adjustments against pending forecasts to compute unbiased MAE/RMSE/directional metrics.',
            'FastAPI service on Render with separated /live, /health, and /ready probes serving a Next.js 15 / React 19 Liquid Glass dashboard on Vercel, backed by 330+ Python Pytest tests and 16 Vitest tests.',
          ],
        },
      ],
      architecture: {
        badge: 'BRONZE–SILVER–GOLD · TIDB/MYSQL (11 SQL) · SARIMAX V2 · FASTAPI · NEXT.JS 15',
        summary:
          'Event-driven 8-source data engineering platform flowing through point-in-time Bronze–Silver–Gold transformations into TiDB Cloud / MySQL, powering a SARIMAX-only + Rule-Based Tax Policy Engine backend and Next.js 15 dashboard with automated actual-price reconciliation.',
        layers: [
          {
            name: 'Scheduled Change Detector',
            role: 'petrotwin-detect.yml polls every 30 min using content fingerprints across COMECO, Brent/WTI, USD/VND, and tax feeds before dispatching updates.',
          },
          {
            name: 'Unified Bronze–Silver–Gold ETL',
            role: 'src/petrotwin/unified/ aligns 8 sources with available_at <= forecast_cutoff, quarantines zero-price rows, and outputs SHA-256 reproducible Gold CSVs.',
          },
          {
            name: 'TiDB Cloud / MySQL (001–011)',
            role: '11 ordered SQL migrations persisting market observations, tax schedules, WTI/Brent series, unified dataset registry, forecast logs, and SARIMAX state ledger.',
          },
          {
            name: 'SARIMAX V2 & Tax Policy Engine',
            role: 'Runs per-product SARIMAX (S8 exog), deterministic Rule-Based Tax Engine (Method B), E10-T4 cold-start transfer, and preserved BOG probability/scenario modules.',
          },
          {
            name: 'FastAPI Service & Reconciliation',
            role: 'Exposes /live, /health, /ready, forecast, history, and monitoring endpoints on Render while reconciling published actuals against pending predictions.',
          },
          {
            name: 'Next.js 15 Liquid Glass Dashboard',
            role: 'Deployed on Vercel (petro-twin-three.vercel.app) surfacing live market series, PetroTwin-v2 forecasts, off-cycle tax transitions, and reconciliation tables.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'LOCKED 2026 TEST (n=218)',
          label: 'SARIMAX V2 + Tax Policy Engine',
          metric: '1,241.74 VND/L MAE',
          qualification:
            '-5.5% MAE vs Champion V1 (1,313.56) and -14.5% vs Naive Persistence (1,451.70); 70.64% directional accuracy across 5 mature fuel products.',
          tone: 'verified',
        },
        {
          group: 'TAX TRANSITIONS (n=8)',
          label: 'Decision 482/QD-TTg Impact',
          metric: '-19.4% MAE Reduction',
          qualification:
            'MAE improved from 2,541.19 to 2,048.43 VND/L on tax-transition cycles with 0.00 VND distortion across all 210 unchanged cycles.',
          tone: 'verified',
        },
        {
          group: 'E10 COLD-START (n=60, PROVISIONAL)',
          label: 'E10-T4 Transfer + Tax Engine',
          metric: '883.34 VND/L MAE',
          qualification:
            '-19.1% MAE vs Naive (1,091.50), 73.33% DA, and -46.5% MAE on E10 tax-changed cycles (100% DA). Remains provisional until >=60 post-2025 training cycles.',
          tone: 'internal',
        },
      ],
      historicalNote:
        'Historical V1 Experiments: Earlier V1 iterations (archived inside the frozen petrotwin-m4-v1 rollback package) evaluated a tuned XGBoost backup regressor and TreeSHAP feature attribution alongside SARIMAX. In PetroTwin V2, XGBoost and SHAP were formally retired and removed from active forecasting code, API routing, frontend UI, pyproject.toml, render.yaml, and CI workflows (see docs/XGBOOST_REMOVAL_REPORT.md and PR #45).',
      responsibilities: [
        'Led a 5-member team across data engineering, time-series modeling, tax policy data integration, backend APIs, and frontend dashboard delivery.',
        'Defined repository architecture, Bronze–Silver–Gold data contracts, SQL migration governance (001–011), and release acceptance criteria.',
        'Architected and maintained market/tax collectors, unified ETL validation, TiDB Cloud / MySQL persistence, and GitHub Actions automation.',
      ],
      contributions: [
        'Authored 174 commits on dmins06/PetroTwin driving collectors (COMECO, Brent, WTI, USD/VND, taxes), Unified Bronze–Silver–Gold ETL, V2 SARIMAX migration, and production stabilization.',
        'Built content-fingerprinted event-driven ingestion (petrotwin-detect.yml -> petrotwin-update.yml), TiDB Cloud synchronization, and Python 3.13 + MySQL 8 regression CI.',
        'Executed V2 architecture consolidation removing retired XGBoost/SHAP runtime dependencies, implementing off-cycle tax-transition handling, and verifying 11 research notebooks and reconciliation suites.',
      ],
      engineeringHighlights: [
        {
          title: 'Deterministic Bronze–Silver–Gold Unified Pipeline',
          detail:
            'Unifies 8 market and statutory tax sources with strict available_at <= forecast_cutoff alignment, isolating 64 zero-price rows cleanly and producing byte-identical SHA-256 Gold datasets across independent runs.',
        },
        {
          title: 'Separation of Statistical Forecasting & Deterministic Tax Law',
          detail:
            'Keeps statutory tax calculation (VAT, EPT, SCT, Import Duty) as an auditable rule engine rather than a black-box ML predictor, cutting tax-transition MAE by 19.4% with zero distortion on unchanged cycles.',
        },
        {
          title: 'Cold-Start E10 RON95 Transfer Without Synthetic History',
          detail:
            'Refuses to fabricate pre-2025 E10 prices; instead transfers calibrated SARIMAX dynamics from overlapping RON95-III (r = 0.9980) with explicit provisional governance until mature history accumulates.',
        },
        {
          title: '11 SQL Migrations & Production Readiness Probes',
          detail:
            'Eleven ordered TiDB Cloud / MySQL migrations track market observations, tax schedules, dataset provenance, and SARIMAX state ledgers alongside separated /live, /health, and /ready FastAPI probes.',
        },
      ],
      techStackTable: [
        {
          category: 'Data Engineering & Unified ETL',
          technology: 'Python, Pandas, NumPy, PyArrow, PyYAML, Pydantic Settings',
          versionOrDetail: 'Python >=3.11 (Render 3.13.15), Bronze–Silver–Gold CLI (petrotwin-unified)',
        },
        {
          category: 'Collectors & External Sources',
          technology: 'Requests, urllib3, BeautifulSoup4',
          versionOrDetail: 'COMECO retail, EIA/FRED Brent & WTI, SBV USD/VND, Gov Portal tax policies',
        },
        {
          category: 'Database & Migrations',
          technology: 'TiDB Cloud / MySQL, SQLAlchemy, PyMySQL',
          versionOrDetail: 'SQLAlchemy >=2.0, PyMySQL[rsa] >=1.1, 11 SQL migrations (001–011)',
        },
        {
          category: 'Forecasting & Tax Engine',
          technology: 'Statsmodels (SARIMAX), Scikit-learn, Optuna, Rule-Based Tax Engine',
          versionOrDetail: 'SARIMAX-only V2 candidate (S8 exog), E10-T4 transfer, preserved BOG modules',
        },
        {
          category: 'Backend API',
          technology: 'FastAPI, Uvicorn',
          versionOrDetail: 'FastAPI >=0.110, Uvicorn >=0.27; /live, /health, /ready probes on Render',
        },
        {
          category: 'Frontend Dashboard',
          technology: 'Next.js, React, TypeScript, Tailwind CSS v4',
          versionOrDetail: 'Next.js 15.5.29, React 19.0.9, TypeScript ^5.8.2, Vitest ^5.1.2 (Vercel)',
        },
        {
          category: 'CI/CD, Research & Testing',
          technology: 'GitHub Actions, Pytest, Ruff, JupyterLab, Matplotlib, Plotly',
          versionOrDetail: '330+ Pytest + 16 Vitest tests, 11 executed notebooks, cron & dispatch CI',
        },
      ],
    },
  },
  {
    id: 'drone-analytics',
    projectCode: 'P05',
    number: '02',
    title: 'Drone Analytics',
    subtitle: 'Provenance-First Data Engineering & Trend Research for Civilian UAS',
    description:
      'Systematic data engineering and research project analyzing civilian drone (UAS) applications in transportation and logistics (2015–2026) across global and Vietnam/SEA contexts. Combines a modular, Pandera-validated three-dataset Python ETL pipeline (applications, performance, market) with CI quality gates, while real-world data collection and analysis remain in progress.',
    role: 'Team Leader | Data Engineer',
    category: 'Data Engineering · Data Analytics · Research',
    year: '2026',
    status: 'in-development',
    statusBadge: 'IN DEVELOPMENT',
    focus: [
      'Three-Dataset Provenance-First ETL Architecture',
      'Unit Normalization (kg, km, min) & Nullable Typing',
      'Pandera Schema Validation & Rejected-Row Quarantine',
      'Synthetic-Sample Production Output Guard',
      'Verified Public Aviation & Market Data Catalog',
      'GitHub Actions Python CI (3.11 & 3.12)',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Pandera',
      'PyArrow',
      'Plotly',
      'Streamlit',
      'Pytest',
      'Ruff',
      'GitHub Actions',
    ],
    href: 'https://github.com/dmins06/Drone-Analytics',
    repoUrl: 'https://github.com/dmins06/Drone-Analytics',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'drone-analytics',
    caseStudy: {
      slogan: 'Provenance-first ETL and research methodology for civilian UAS analytics.',
      repoBadge: 'dmins06/Drone-Analytics',
      verifiedSummary:
        'Verified against dmins06/Drone-Analytics: M1 ETL infrastructure (src/*.py), Pandera schemas, sample templates, JSON/Markdown quality reporter, verified source catalog (FAA UDDS, FAA Aerospace Forecasts, EASA, ICAO, World Bank), and passing Python CI on 2026-12-16.',
      statusNote:
        'Status: In Development. M1 technical ETL pipeline, schema validation, quarantine exports, documentation, and CI smoke tests are implemented and passing. Research scope sign-off (RQ1–RQ7 PENDING_APPROVAL), full team raw data collection, EDA notebooks, Streamlit pages, and conditional modeling feasibility review are ongoing.',
      overview: [
        'Drone Analytics (P05) investigates civilian Unmanned Aircraft Systems (UAS) adoption across cargo delivery, traffic monitoring, infrastructure surveying, and rescue operations from 2015 to 2026.',
        'As Team Leader and Data Engineer (M1 / Lead Orchestrator), I engineered the foundational three-dataset ETL infrastructure and methodological guardrails before team-wide collection so real empirical data never conflates deployments, laboratory specifications, and macro market forecasts.',
      ],
      problem: {
        title: 'Methodological Bias & Fragmented Public Drone Data',
        summary:
          'Secondary research on drone adoption in transportation and logistics frequently suffers from structural data integrity flaws:',
        points: [
          'Mixing incompatible units of analysis (project deployments, vehicle models, single flights, and macro market sizing) in the same flat table.',
          'Conflating ideal manufacturer brochure figures with controlled experiments or real field observations.',
          'Blurring historical observed market sizing with forward-looking consultant projections.',
          'Missing provenance links and silent NaN-to-zero coercion during ad-hoc spreadsheet cleaning.',
        ],
        conclusion:
          'Credible trend analysis requires strictly separated datasets, provenance enforcement on every row, unit standardization, and automated validation before exploratory analysis begins.',
      },
      solution: {
        title: 'Three-Dataset Provenance-First ETL & Pandera Quality Pipeline',
        paragraphs: [
          'The M1 architecture partitions ingestion into three independent datasets (applications, performance, market) processed through a deterministic CLI pipeline (src/pipeline.py): Extract -> Unit Normalization -> Clean -> Provenance Annotation -> Pandera Validate -> Load -> QA Report.',
          'Invalid rows are isolated into data/interim/rejected_<dataset>.csv with explicit validation_errors diagnostics, production data/processed/ writes refuse synthetic sample inputs, and market forecasts are strictly partitioned via is_forecast separation.',
        ],
      },
      keyFeatures: [
        {
          category: 'Implemented — Modular ETL & Schema Validation',
          items: [
            'End-to-end Python CLI pipeline (src/ingestion.py, cleaning.py, transformation.py, validation.py, pipeline.py).',
            'Pandera schema enforcement (src/schemas.py) separating valid records from rejected_<dataset>.csv quarantine files.',
            'Automated conversion of unit-suffixed performance fields into canonical kg, km, and min while preserving nullable Int64/float64 types without zero-imputation.',
          ],
        },
        {
          category: 'Implemented — Provenance, Safety Guards & QA Reports',
          items: [
            'Mandatory source provenance metadata and forecast vs. historical market segmentation (separate_market_forecasts).',
            'Runtime safeguard blocking synthetic sample rows (SYNTH-*) from contaminating canonical data/processed/ outputs.',
            'Dual CSV + Parquet export (pyarrow) and automated JSON/Markdown quality summaries in reports/quality/.',
          ],
        },
        {
          category: 'Implemented — Verified Data Catalog & CI Automation',
          items: [
            'Audited public data portals (FAA UDDS, FAA Aerospace Forecasts, EASA, ICAO UAS Toolkit, World Bank) in docs/data_sources.md.',
            'Comprehensive Pytest suite covering ingestion, cleaning, validation, transformation, pipeline QA, and schema-doc parity.',
            'Passing GitHub Actions matrix CI (Python 3.11 & 3.12) executing Ruff lint, Pytest, and --sample --parquet smoke runs.',
          ],
        },
        {
          category: 'In Progress — Research Collection, EDA & Dashboard',
          items: [
            'Team alignment and formal sign-off on research questions RQ1–RQ7 (currently tracked as PENDING_APPROVAL).',
            'Real dataset collection by domain contributors into data/raw/ for applications, performance, and market branches.',
            'Exploratory notebooks (notebooks/), Streamlit analytics pages (pages/), and conditional modeling gate once clean real data lands.',
          ],
        },
      ],
      architecture: {
        badge: 'MODULAR PYTHON ETL · PANDERA · PARQUET · PYTHON CI',
        summary:
          'Three-branch batch ETL system enforcing provenance-first ingestion, unit standardization, Pandera schema gates, rejected-row quarantine, and JSON/Markdown data quality reporting.',
        layers: [
          {
            name: 'Ingestion & Sample Guard (src/ingestion.py)',
            role: 'Reads UTF-8 CSVs from data/raw/ or sample fixtures while preventing synthetic data leakage into processed outputs.',
          },
          {
            name: 'Cleaning & Unit Normalization',
            role: 'Normalizes performance metrics to kg/km/min, standardizes ISO-2/region tags, and retains nullable numeric types.',
          },
          {
            name: 'Transformation & Market Split',
            role: 'Attaches provenance columns, checks primary-key duplicates, and separates observed market records from forecasts.',
          },
          {
            name: 'Pandera Validation & Quarantine',
            role: 'Validates dataset contracts in src/schemas.py and routes non-conforming rows with error reasons to rejected CSVs.',
          },
          {
            name: 'Parquet / CSV Load & QA Report',
            role: 'Writes clean tables (CSV/Parquet) and generates structured quality_report (.json / .md) artifacts.',
          },
          {
            name: 'Planned EDA & Streamlit Layer',
            role: 'Reserved notebooks/ and pages/ modules prepared with Plotly and Streamlit once team data collection completes.',
          },
        ],
      },
      responsibilities: [
        'Serving as Team Leader (M1) & Lead Orchestrator coordinating a multi-member research and analytics team across 7 Data Science lifecycle stages.',
        'Defined research scope framework (RQ1–RQ7), inclusion/exclusion rules, conditional modeling gate criteria, and team handover guides.',
        'Designed and implemented the complete M1 data engineering backbone, schemas, test suite, and GitHub Actions CI prior to raw data collection.',
      ],
      contributions: [
        'Implemented core ETL pipeline modules (ingestion.py, cleaning.py, transformation.py, validation.py, quality_report.py, pipeline.py) in Python.',
        'Authored Pandera schema definitions, CSV collection templates, synthetic sample fixtures, and verified external source inventory (docs/data_sources.md).',
        'Configured Pytest suites (4 test modules verifying schema-doc consistency and pipeline QA) and passing GitHub Actions Python 3.11/3.12 CI.',
        'Ongoing: Reviewing team RQ1–RQ7 sign-off, validating incoming raw datasets from M2–M4, and guiding upcoming EDA and dashboard integration.',
      ],
      engineeringHighlights: [
        {
          title: 'Zero-Silent-Mutation Data Philosophy',
          detail:
            'Nullable pandas Int64/float64 types are enforced rather than filling missing measurements with zeros, preventing artificial skew in payload, range, or market metrics.',
        },
        {
          title: 'Strict Production Output Isolation',
          detail:
            'Pipeline checks explicitly raise ValueError if synthetic sample flags target canonical data/processed/ paths, ensuring test runs stay isolated inside interim directories.',
        },
        {
          title: 'Schema-to-Documentation Parity Tests',
          detail:
            'Automated test_schema_doc_consistency.py keeps Python Pandera contracts aligned with docs/data_dictionary.md throughout iterative team development.',
        },
        {
          title: 'Honest Infrastructure vs. Research Progress Tracking',
          detail:
            'TASK_PROGRESS.md explicitly distinguishes implemented ETL readiness from blocked/pending team data collection and unapproved research scope gates.',
        },
      ],
      techStackTable: [
        {
          category: 'Core ETL & Typing',
          technology: 'Python, Pandas, NumPy, PyArrow',
          versionOrDetail: 'Python 3.11+ (CI 3.11 & 3.12), Pandas >=2.2.0, NumPy >=1.26.0, PyArrow >=15.0.0',
        },
        {
          category: 'Schema & Quality',
          technology: 'Pandera',
          versionOrDetail: 'Pandera >=0.20.0 schema validation & quarantine diagnostics',
        },
        {
          category: 'Ingestion & Config',
          technology: 'Requests, python-dotenv',
          versionOrDetail: 'requests >=2.31.0, python-dotenv >=1.0.0',
        },
        {
          category: 'Visualization (Prepared)',
          technology: 'Plotly, Streamlit, Jupyter',
          versionOrDetail: 'plotly >=5.20.0, streamlit >=1.35.0, jupyter >=1.0.0',
        },
        {
          category: 'Testing, Linting & CI',
          technology: 'Pytest, pytest-cov, Ruff, GitHub Actions',
          versionOrDetail: 'pytest >=8.0.0, ruff >=0.4.0; Python CI passing across 3.11 & 3.12',
        },
      ],
    },
  },
  {
    id: 'agentix',
    projectCode: 'P07',
    number: '03',
    title: 'Agentix',
    subtitle: 'Local-First AI Agent Skills & Engineering Framework',
    description:
      'Modular, local-first engineering framework (v1.0.0-rc.1) for building reusable skills and structured context around AI coding agents. Combines 3 core skills (diminn-workflow, agentix-knowledge with 187 verified technical references, agentix-flowmap with Git-aware Python AST impact analysis), adaptive execution profiles, context recovery checkpoints, and a preview-first cross-agent installer.',
    role: 'Solo Developer | AI Agent Tooling Engineer',
    category: 'AI Engineering · Agent Skills · Context Engineering',
    year: '2026',
    status: 'release-candidate',
    statusBadge: 'RELEASE CANDIDATE',
    focus: [
      '3 Core Agent Skills (Workflow, Knowledge, FlowMap)',
      'Deterministic Knowledge Retrieval (187 Entries / 405 Sources)',
      'Git-Aware Python AST Mapping & Change-Impact Analysis',
      'Integration Engine (FAST · STANDARD · DEEP · RECOVERY)',
      'Context Recovery Checkpoints & Portable Handoffs',
      'Manifest-Tracked Cross-Agent Installer (4 Platforms)',
    ],
    technologies: [
      'Python 3.10+',
      'Python AST',
      'Git CLI',
      'JSON / Markdown',
      'SHA-256 Validation',
      'Unittest / Pytest',
      'MCP Prototype',
      'Context Engineering',
      'Skill Architecture',
    ],
    href: 'https://github.com/dmins06/Agentix',
    repoUrl: 'https://github.com/dmins06/Agentix',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'agentix',
    caseStudy: {
      slogan: 'Less Context. Smarter Agents.',
      repoBadge: 'dmins06/Agentix',
      verifiedSummary:
        'Verified against dmins06/Agentix main branch (v1.0.0-rc.1, MIT License): skills/ (diminn-workflow, agentix-knowledge, agentix-flowmap), integration/ (profiles, recovery engine, read-only MCP prototype), agentix.py CLI, install.py installer, docs/architecture.md, docs/benchmark.md, and multi-suite tests across knowledge, numerical, flowmap, integration, recovery, evaluation, and packaging.',
      statusNote:
        'Status: Release Candidate (v1.0.0-rc.1). Core operations run locally in pure Python 3.10+ with live Linux validation. Exploratory paired benchmarks (24/24 trials across 4 tasks) are explicitly qualified as non-statistically-significant (Holm-adjusted p = 0.375); held-out evaluation (6/50 trials), native agent activation checks, and Windows/macOS verification remain on the v1.0.0 roadmap.',
      overview: [
        'Agentix (P07) is a modular, local-first AI agent engineering framework built to equip AI coding agents (Google Antigravity, OpenAI Codex, Claude Code, Gemini CLI) with reusable skills, selective technical knowledge retrieval, project intelligence, and persistent session recovery.',
        'Rather than replacing the underlying LLM or flooding prompts with entire repositories, Agentix acts as a lightweight engineering layer around coding agents—assembling budgeted, task-specific context without requiring a database, GPU, cloud service, or paid API.',
      ],
      problem: {
        title: 'Context Bloat, Ad-Hoc Agent Workflows & Lost Session State',
        summary:
          'When AI coding agents work on multi-file software repositories without structured skill infrastructure, recurring engineering bottlenecks emerge:',
        points: [
          'Loading entire repositories or uncurated documentation into every prompt wastes context tokens and degrades signal-to-noise ratio.',
          'Agents lack consistent engineering discipline (planning, MVP-first execution, evidence-based debugging, review gates, and documentation sync) across sessions and platforms.',
          'Interrupted sessions force repeated codebase rediscovery, while static file edits risk missing symbol dependencies or architectural drift.',
        ],
        conclusion:
          'Improving coding-agent reliability requires local-first reusable skills, deterministic budgeted knowledge retrieval, Git-aware static project mapping, and safe manifest-tracked installation.',
      },
      solution: {
        title: 'Three Core Agent Skills Coordinated by Integration & Recovery Engines',
        paragraphs: [
          'Agentix packages three complementary skills—diminn-workflow (11-stage engineering lifecycle with approval gates), agentix-knowledge (deterministic ranked retrieval over 187 verified technical entries and 405 source records), and agentix-flowmap (Git-aware Python AST & lexical dependency mapping, freshness checks, change-impact, and drift detection).',
          'An Integration Engine selects adaptive execution profiles (FAST, STANDARD, DEEP, RECOVERY) to assemble bounded context via agentix.py, while the Context Recovery Engine manages local checkpoints, deterministic compaction, 11-category conflict detection, and portable handoffs—deployed safely across target agents through install.py.',
        ],
      },
      keyFeatures: [
        {
          category: 'Three Complementary Agent Skills',
          items: [
            'diminn-workflow: preserves the 11-stage engineering lifecycle (Define → Design → Breakdown → Build MVP → Implement → Test → Refactor → Validate → Review → Commit → Document) with KISS, DRY, YAGNI, and Never Assume principles.',
            'agentix-knowledge: local taxonomy-indexed knowledge engine retrieving section-level excerpts from 187 verified entries and 405 source records across math, statistics, data engineering, ML/DL, and software engineering under strict context budgets.',
            'agentix-flowmap: Git-aware static analyzer using Python AST and lightweight lexical inspection for symbol discovery, dependency graphs, freshness detection, change-impact analysis, and architecture drift checks.',
          ],
        },
        {
          category: 'Integration Engine & Adaptive Execution Profiles',
          items: [
            'Selects FAST (small scoped edits), STANDARD (typical implementation/debugging), DEEP (complex multi-module work), or RECOVERY (interrupted sessions) profiles.',
            'Assembles bounded, task-specific context budgets combining workflow plans, ranked knowledge snippets, FlowMap graphs, and active checkpoints.',
            'Includes unified Python CLI entry points (agentix.py) and a read-only MCP prototype for structured tool integration.',
          ],
        },
        {
          category: 'Context Recovery Engine & Session Continuity',
          items: [
            'Pure-stdlib local session memory and checkpointing (integration/recovery/) with provenance & SHA-256 integrity validation.',
            'Deterministic state compaction, snapshot-aware selective invalidation, and 11-category conflict detection.',
            'Generates portable cross-agent handoff packages and 15-step read-only recovery plans while keeping private local memory excluded from public distribution.',
          ],
        },
        {
          category: 'Safe Cross-Agent Installer & Multi-Suite Validation',
          items: [
            'Preview-first, manifest-tracked installer (install.py) supporting install, status, validate, upgrade, backup, restore, and uninstall without overwriting unrelated user skills.',
            'Platform adapters prepared for Google Antigravity, OpenAI Codex, Claude Code, and Gemini CLI (live-validated on Linux).',
            'Automated test coverage spanning knowledge retrieval, numerical verification, FlowMap AST/impact/drift, integration profiles, context recovery, evaluation harness, and runtime portability.',
          ],
        },
      ],
      architecture: {
        badge: 'LOCAL-FIRST PYTHON · 3 CORE SKILLS · INTEGRATION & RECOVERY ENGINES · INSTALLER',
        summary:
          'Local-first modular skill framework sitting around AI coding agents: Integration Engine coordinates diminn-workflow, agentix-knowledge, agentix-flowmap, and Context Recovery Engine to emit bounded task context without external cloud services.',
        layers: [
          {
            name: 'AI Coding Agent Layer',
            role: 'Consumes installed skills and budgeted context across Google Antigravity, OpenAI Codex, Claude Code, and Gemini CLI.',
          },
          {
            name: 'Integration Engine (agentix.py)',
            role: 'Evaluates task scope, selects FAST/STANDARD/DEEP/RECOVERY profiles, enforces context budgets, and coordinates skills.',
          },
          {
            name: 'diminn-workflow Skill',
            role: 'Provides the 11-stage engineering lifecycle, approval gates, testing rules, and documentation synchronization discipline.',
          },
          {
            name: 'agentix-knowledge Engine',
            role: 'Runs deterministic ranked search across 187 verified technical entries and 405 source records with metadata & version filtering.',
          },
          {
            name: 'agentix-flowmap Engine',
            role: 'Combines Git state with non-executing Python AST/lexical analysis for symbol graphs, incremental sync, impact, and drift.',
          },
          {
            name: 'Recovery Engine & install.py',
            role: 'Persists checkpoints, compacted handoffs, and 11-category conflict checks alongside preview-first manifest-tracked skill deployment.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'EXPLORATORY BENCHMARK (24 TRIALS)',
          label: 'Optimized Agentix (E2) vs Baseline (A)',
          metric: '-22.84% Mean Tokens',
          qualification:
            'Mean reported tokens decreased from 201,592.6 (Baseline A) to 155,554.9 (E2), and -29.06% vs Original Agentix (E: 219,263.4), with 24/24 successful paired trials and -18.36% event span. Exploratory only (Holm-adjusted p = 0.375; not statistically significant).',
          tone: 'internal',
        },
        {
          group: 'VERIFIED KNOWLEDGE & TESTS',
          label: 'Local Knowledge Base & Test Suites',
          metric: '187 Entries · 405 Sources',
          qualification:
            'Schema-validated knowledge catalog paired with unittest/Pytest suites across knowledge, numerical, FlowMap, integration, recovery, evaluation, and packaging.',
          tone: 'verified',
        },
        {
          group: 'RELEASE CANDIDATE ROADMAP',
          label: 'Held-Out Evaluation & Native Activation',
          metric: 'v1.0.0-rc.1 (6/50 Held-Out)',
          qualification:
            'Held-out benchmark (6/50 trials), native activation verification across all 4 coding agents, and Windows/macOS compatibility remain in progress for v1.0.0.',
          tone: 'pending',
        },
      ],
      responsibilities: [
        'Architected and built Agentix (P07) as a solo open-source AI agent engineering framework from Phase 1 scaffold through v1.0.0-rc.1.',
        'Designed the three-skill separation (Workflow, Knowledge, FlowMap), Integration Engine profiles, Context Recovery Engine, and safe installer lifecycle.',
        'Defined transparent exploratory benchmarking methodology and honest statistical qualification boundaries in docs/benchmark.md.',
      ],
      contributions: [
        'Authored the core Python 3.10+ CLI (agentix.py), manifest-tracked cross-agent installer (install.py), and 3 modular skill packages under skills/.',
        'Curated and schema-validated 187 technical knowledge entries backed by 405 source records alongside deterministic ranked retrieval and context-budget tests.',
        'Implemented Git-aware Python AST FlowMap analysis, local checkpoint/compaction/conflict recovery, read-only MCP prototype, and comprehensive automated test suites.',
      ],
      engineeringHighlights: [
        {
          title: 'Zero-Infrastructure Local-First Architecture',
          detail:
            'Runs entirely locally in Python 3.10+ stdlib for core workflow, knowledge retrieval, FlowMap static analysis, and recovery—requiring no database, GPU, vector store, or paid cloud API.',
        },
        {
          title: 'Deterministic Budgeted Knowledge Retrieval',
          detail:
            'Replaces full-document prompt stuffing with ranked, version-filtered, section-level excerpts from 187 provenance-tracked references constrained by explicit byte/token budgets.',
        },
        {
          title: 'Non-Executing Python AST & Change-Impact Mapping',
          detail:
            'Inspects repository structure, symbol dependencies, freshness, and architectural drift without executing analyzed project code, outputting atomic project maps and handoffs.',
        },
        {
          title: 'Preview-First Manifest Installer & Context Recovery',
          detail:
            'Supports dry-run previews, backups, SHA-256 validation, and clean rollback across 4 agent platforms while providing 11-category conflict detection for interrupted sessions.',
        },
      ],
      techStackTable: [
        {
          category: 'Core Runtime & CLI',
          technology: 'Python 3.10+, agentix.py, install.py',
          versionOrDetail: 'Local-first pure-stdlib core (v1.0.0-rc.1, MIT License)',
        },
        {
          category: 'Static Analysis & Mapping',
          technology: 'Python AST, Lexical Analysis, Git CLI',
          versionOrDetail: 'Non-executing symbol discovery, dependency graphs, impact & drift checks',
        },
        {
          category: 'Knowledge & Serialization',
          technology: 'Deterministic Ranked Search, JSON, Markdown, SHA-256',
          versionOrDetail: '187 verified entries, 405 source records, taxonomy & schema validation',
        },
        {
          category: 'Integration & Recovery',
          technology: 'Adaptive Profiles, Checkpoints, Read-Only MCP Prototype',
          versionOrDetail: 'FAST/STANDARD/DEEP/RECOVERY profiles, compaction, 11-cat conflict detection',
        },
        {
          category: 'Testing & Validation',
          technology: 'Python unittest, Pytest, Static Scaffold Validator',
          versionOrDetail: 'Multi-suite coverage: knowledge, numerical, flowmap, integration, recovery, packaging',
        },
      ],
    },
  },
  {
    id: 'minh-harness',
    projectCode: 'VNPT-T2',
    number: '04',
    title: 'Minh Harness',
    subtitle: 'Autonomous AI Agent Harness (VNPT AI Hackathon 2026)',
    description:
      'A Harbor-compatible AI Agent Harness developed and submitted for VNPT AI Hackathon 2026 (Track 2: The Builder), designed to execute autonomous tasks across structured data, spreadsheets, documents, web applications, and desktop environments with multi-model LLM orchestration, context efficiency, automated output verification, and ATIF-v1.8 trajectory recording.',
    role: 'AI Agent Harness Developer',
    category: 'AI Engineering · Harness Engineering · LLM Orchestration',
    year: '2026',
    status: 'submitted',
    statusBadge: 'SUBMITTED',
    focus: [
      'Harbor 0.27.0 Compatible Agent Lifecycle',
      'Multi-Model LLM Orchestration (v-swift → v-pro)',
      'File, XLSX, PDF & Image Multimodal Processing',
      'Internal Web ERP, X11 & Desktop API Adapters',
      'Output Verification, Rate Limiting & Retry Guards',
      'ATIF-v1.8 Trajectories, Redaction & Read-Only Docker',
    ],
    technologies: [
      'Python 3.12',
      'Harbor 0.27.0',
      'Docker',
      'HTTPX',
      'OpenPyXL',
      'Pytest',
      'X11',
      'ATIF v1.8',
      'VNPT AI LLM Gateway',
      'PyPDF',
      'Pillow',
    ],
    href: 'https://github.com/dmins06/Minh-Harness',
    repoUrl: 'https://github.com/dmins06/Minh-Harness',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'minh-harness',
    caseStudy: {
      slogan: 'Autonomous multimodal task execution with verifiable outputs and reproducible trajectories.',
      repoBadge: 'dmins06/Minh-Harness',
      verifiedSummary:
        'Verified against dmins06/Minh-Harness main branch: submission/minh_harness/ (agent.py, models.py, gui_state.py, verify.py, trajectory.py, vision_audit.py, tools/env_tools.py, gui_x11.py, gui_desktop.py), submission.json (minh_harness.agent:MinhAgent), linux/amd64 read-only Dockerfile, 42 Pytest tests, and work/reports/examples_progress.md.',
      statusNote:
        'Competition: VNPT AI Hackathon 2026 — Track 2: The Builder (Round 2 — Private Test, Submitted). Development benchmarks (6/6 example tasks Reward 1.000 via Docker verifier; 5/5 representative public tasks internally verified against instructions) are development checkpoints and not an official competition ranking or score. Maintained independently from the Agentix (P07) agent-skills repository.',
      overview: [
        'Minh Harness (VNPT-T2) is a Harbor-compatible AI Agent Harness developed for VNPT AI Hackathon 2026 — Track 2: The Builder, engineered to execute autonomous enterprise tasks across structured data, spreadsheets, PDFs, handwritten images, internal web applications, and GUI desktop environments.',
        'The system focuses on multi-model LLM orchestration, model routing, context compaction, strict tool execution, automated output verification, secret redaction, and reproducible ATIF-v1.8 agent evaluation inside resource-constrained containers.',
      ],
      problem: {
        title: 'Brittle Multimodal Tool Loops Under Strict Quotas & Sandboxed Containers',
        summary:
          'Building an autonomous agent harness capable of reliably solving heterogeneous file, web, and GUI tasks inside isolated Docker evaluation containers exposes critical systems-engineering challenges:',
        points: [
          'Shared gateway rate limits (20 RPM / 200K TPM across models) and growing screenshot or HTML histories rapidly trigger throttling or context-length failures without proactive compaction.',
          'Spreadsheets, scanned PDFs, handwritten receipts, authenticated internal web apps, X11 apps, and virtual Desktop APIs require distinct, leak-safe tool adapters without exposing session cookies or GUI tokens.',
          'Silent empty outputs, mutated input files, truncated JSON tool calls, or repetitive GUI scrolling loops can cause unverified task failures or Harbor timeouts.',
        ],
        conclusion:
          'Reliable autonomous execution requires deterministic tool adapters, process-shared token/request rate limiting, deadline-aware orchestration, automated pre-finish verification, and auditable ATIF-v1.8 trajectory recording.',
      },
      solution: {
        title: 'Harbor 0.27.0 Agent Orchestrator, Multimodal Adapters & Verification Gate',
        paragraphs: [
          'MinhAgent subclasses Harbor 0.27.0 BaseAgent (AgentCapabilities(base_url=True, atif=True)) and detects task modality automatically (non-GUI, X11 DISPLAY=:99, or Desktop API gui.local:8000). It orchestrates up to 40 steps inside an internal 520s deadline budget using two-phase model routing (v-swift for recon/data collection, switching to v-pro with reasoning_effort="low" for policy synthesis) coordinated by a process-shared sliding-window SharedRateLimiter.',
          'Every file, spreadsheet, PDF, web, or GUI operation executes inside the isolated task container while keeping /app/.session and /app/.gui_token private. Before accepting finish_task, OutputVerifier checks protected input SHA-256 hashes, structural validity of .xlsx/.json/.csv outputs, and 3-domain GUI readiness while TrajectoryRecorder atomically flushes redacted ATIF-v1.8 JSON logs.',
        ],
      },
      keyFeatures: [
        {
          category: 'Harbor Lifecycle, Multi-Model Orchestration & Context Efficiency',
          items: [
            'Harbor 0.27.0 BaseAgent entrypoint (minh_harness.agent:MinhAgent) packaged via submission.json with offline-pinned requirements.',
            'GatewayModelClient targeting VNPT AI LLM Gateway with allowlist enforcement, 2-phase v-swift → v-pro policy routing, and v-pro selection for Desktop API visual grounding.',
            'Proactive old-tool compaction (preserving policy PDFs, text specs, and Excel reads), old screenshot eviction, gui_progress deduplication, and emergency ContextLengthExceededError recovery.',
          ],
        },
        {
          category: 'File, Spreadsheet, PDF, Image & Internal Web Adapters',
          items: [
            'Harness-side Excel tools (inspect_xlsx with JSON export & 60-col default, update_xlsx_cells, write_xlsx preserving exact int/float types via OpenPyXL 3.1.5).',
            'Multimodal document tools: read_pdf combining pypdf text extraction with pypdfium2 page rendering for scanned/stamped policies, plus inspect_image via Pillow 13.0.0.',
            'web_request adapter reading /app/.session privately inside the container, supporting binary downloads (save_to), large HTML table-to-JSON extraction (save_tables_json), and safe non-retry on mutating writes.',
          ],
        },
        {
          category: 'X11 & Desktop API GUI Execution with 3-Domain State Tracking',
          items: [
            'X11 adapter (tools/gui_x11.py): DISPLAY=:99 screenshots via import -window root with crop zoom and 50px/100px coordinate grids, plus xdotool actions and UTF-8 Vietnamese clipboard input (xclip/xsel + Ctrl+V).',
            'Desktop API adapter (tools/gui_desktop.py): private /app/.gui_token Bearer auth, automatic /openapi.json action-schema discovery, 7 action primitives, and batched desktop_sequence.',
            '3-domain screenshot-grounded GUI state (gui_state.py: policy, list_survey, record_processing), scroll-oscillation detection, and VisionAudit verifying images reach HTTP payloads.',
          ],
        },
        {
          category: 'Automated Verification, Rate Limiting, ATIF-v1.8 & Docker Isolation',
          items: [
            'OutputVerifier snapshots SHA-256 hashes of /app/files and /app/du_lieu_cu, validates expected /app/output/* existence and .xlsx/.json/.csv structure, and enforces GUI completion readiness.',
            'SharedRateLimiter enforcing 20 RPM, 200,000 TPM across the key (v-flash 80K, v-swift 66.7K, v-pro 53.3K TPM), bounded retries on transient 429/502/503/504 faults, and 520s internal deadline management.',
            'ATIF-v1.8 atomic trajectory persistence (trajectory.py) paired with SecretRedactor (stripping API keys, Bearer, Cookie, session=, and gui- tokens) inside a linux/amd64, uid 65534, read-only rootfs Docker image.',
          ],
        },
      ],
      architecture: {
        badge: 'HARBOR 0.27.0 · VNPT LLM GATEWAY · MULTIMODAL TOOLS · ATIF v1.8 · DOCKER',
        summary:
          'Conceptual architecture of the verified MinhAgent execution loop inside submission/minh_harness/: from Task Instruction and container snapshot through multi-model orchestration, modal tool adapters, isolated execution, automated output verification, and redacted ATIF-v1.8 trajectory recording.',
        layers: [
          {
            name: 'Task Instruction & Snapshot',
            role: 'Detects modality (non-GUI, X11, Desktop API), hashes protected input directories, and captures initial /app container structure.',
          },
          {
            name: 'Agent Orchestrator (MinhAgent)',
            role: 'Drives up to 40 steps within a 520s deadline with proactive context compaction, 3-domain GUI state, and loop/stall guards.',
          },
          {
            name: 'VNPT LLM Gateway Client',
            role: 'Routes v-swift → v-pro requests via HTTPX 0.29.0 through a process-shared 20 RPM / 200K TPM sliding-window limiter with bounded retries.',
          },
          {
            name: 'Multimodal Tool Adapters',
            role: 'Dispatches structured file/XLSX/PDF/image tools, authenticated internal Web ERP requests, X11 (:99) actions, and Desktop API sequences.',
          },
          {
            name: 'Output Verification Gate',
            role: 'OutputVerifier verifies protected input immutability, parses generated .xlsx/.json/.csv artifacts, and checks GUI document/record completeness.',
          },
          {
            name: 'ATIF-v1.8 & Read-Only Docker',
            role: 'TrajectoryRecorder atomically writes SecretRedactor-sanitized ATIF-v1.8 logs inside a linux/amd64, uid 65534, read-only rootfs container.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'OFFICIALLY GRADED EXAMPLES',
          label: '6 / 6 Example Tasks (Docker Verifier)',
          metric: 'Reward 1.000 (6/6)',
          qualification:
            'All 6 example tasks (d1–d6) achieved Reward 1.000 (F=1, G=1, P=1, Exceptions=0, valid ATIF-v1.8) against the live VNPT API and Harbor Docker verifier.',
          tone: 'verified',
        },
        {
          group: 'INTERNALLY VERIFIED PUBLIC',
          label: '5 / 5 Representative Public Families',
          metric: '5 / 5 Self-Verified',
          qualification:
            'Executed and internally verified against task instructions across X11 GUI, Desktop API, XLSX+PDF payroll, handwritten receipt images, and Web ERP+PDF. Public tasks have no official verifier and are NOT claimed as Reward 1.000.',
          tone: 'internal',
        },
        {
          group: 'OFFICIAL COMPETITION STATUS',
          label: 'VNPT AI Hackathon 2026 — Round 2',
          metric: 'Submitted (Pending)',
          qualification:
            'Submitted to Track 2 — The Builder (Round 2: Private Test). Official competition scores and rankings have not been published or confirmed.',
          tone: 'pending',
        },
      ],
      responsibilities: [
        'Designed and implemented the complete Harbor 0.27.0 AI Agent Harness (minh_harness) for VNPT AI Hackathon 2026 — Track 2: The Builder.',
        'Architected multi-model gateway routing, shared RPM/TPM rate limiting, context compaction, multimodal tool adapters, and output verification gates.',
        'Verified submission packaging under Round-2 container constraints (linux/amd64, non-root uid 65534, read-only root filesystem, offline dependencies).',
      ],
      contributions: [
        'Implemented core harness modules across agent.py, models.py, gui_state.py, verify.py, trajectory.py, vision_audit.py, and tools/ (env_tools.py, gui_x11.py, gui_desktop.py).',
        'Authored 42 automated Pytest unit and async integration tests (test_minh_harness.py, test_gui_efficiency.py, test_vision_audit.py) covering rate limiting, compaction, secret redaction, GUI compliance, and XLSX preservation.',
        'Executed live Docker verifier evaluations achieving 6/6 Reward 1.000 on example tasks and internally verifying 5/5 representative public task families prior to Round 2 submission.',
      ],
      engineeringHighlights: [
        {
          title: 'Two-Phase Multi-Model Routing & Shared Quota Limiter',
          detail:
            'Balances fast recon/fetching on v-swift (66.7K TPM cap) with v-pro (53.3K TPM cap, reasoning_effort="low") for policy synthesis and Desktop GUI grounding under a process-shared 20 RPM / 200K TPM limiter.',
        },
        {
          title: 'Context-Efficient Compaction & Vision Delivery Audit',
          detail:
            'Compacts bulky historical tool outputs and evicts old base64 screenshots while preserving policy PDF/XLSX references, verified by VisionAudit to guarantee active screenshots reach HTTP requests.',
        },
        {
          title: 'Zero-Leak Secret Handling & ATIF-v1.8 Observability',
          detail:
            'Loads /app/.session and /app/.gui_token privately inside tool adapters and passes all persisted ATIF-v1.8 trajectory steps through SecretRedactor before atomic file flushes.',
        },
        {
          title: 'Strict Verification & Constrained Container Packaging',
          detail:
            'Combines pre-finish OutputVerifier checks, protected input SHA-256 verification, 520s deadline guards, and a minimal linux/amd64 Docker image running cleanly as uid 65534 on a read-only rootfs.',
        },
      ],
      techStackTable: [
        {
          category: 'Core Runtime & Framework',
          technology: 'Python 3.12, Harbor 0.27.0',
          versionOrDetail: 'python:3.12-slim-bookworm, harbor==0.27.0 (BaseAgent + ATIF)',
        },
        {
          category: 'LLM Gateway & HTTP Client',
          technology: 'VNPT AI LLM Gateway, HTTPX',
          versionOrDetail: 'httpx==0.29.0, OpenAI-compatible Chat Completions (v-flash, v-swift, v-pro)',
        },
        {
          category: 'Spreadsheets, PDF & Vision',
          technology: 'OpenPyXL, PyPDF, PyPDFium2, Pillow',
          versionOrDetail: 'openpyxl==3.1.5, et-xmlfile==2.0.0, pypdf==7.4.2, pypdfium2==5.16.1, pillow==13.0.0',
        },
        {
          category: 'GUI & Web Interaction',
          technology: 'X11 (DISPLAY=:99), Desktop API, Internal Web Adapter',
          versionOrDetail: 'xdotool, xclip/xsel UTF-8 clipboard, ImageMagick import, /openapi.json discovery',
        },
        {
          category: 'Observability & Security',
          technology: 'ATIF v1.8, SecretRedactor, OutputVerifier',
          versionOrDetail: 'Atomic ATIF-v1.8 trajectory.json, token/header redaction, SHA-256 input checks',
        },
        {
          category: 'Containerization & Testing',
          technology: 'Docker, Pytest',
          versionOrDetail: 'linux/amd64, uid 65534, read-only rootfs; 42 unit & async tests in work/tests/',
        },
      ],
    },
  },
  {
    id: 'resuvo',
    projectCode: 'P04',
    number: '05',
    title: 'Resuvo',
    subtitle: 'AI-Powered ATS Resume Evaluation & Optimization Platform',
    description:
      'Completed 6-member full-stack and AI platform evaluating resumes against Applicant Tracking System (ATS) criteria and job descriptions. Features PDF/DOCX parsing, Quick Scan & Deep Scan, level-adaptive scoring (Intern to Senior), ESCO occupational skill normalization, Gemini API integration with rule-based fallback, analysis history, and admin scoring configuration.',
    role: 'Team Leader | Full-stack Developer | AI Integration Engineer',
    category: 'Artificial Intelligence · Full-stack Development',
    year: '2026',
    status: 'completed',
    statusBadge: 'COMPLETED',
    focus: [
      'Full-Stack React 19 + FastAPI Modular Monolith',
      'PDF/DOCX Parsing & Scanned/Injection Detection',
      'Quick Scan & Deep Scan (TF-IDF + Keyword Overlap)',
      '5-Level Adaptive Scoring (Intern through Senior)',
      'Gemini API Recommendation Engine + PII Redaction',
      'ESCO Open-Data Skills & 5-Gate CI Pipeline',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Scikit-learn',
      'Google Gemini',
      'Docker',
      'Pytest',
      'GitHub Actions',
    ],
    href: 'https://github.com/dmins06/Resuvo',
    repoUrl: 'https://github.com/dmins06/Resuvo',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'resuvo',
    caseStudy: {
      slogan: 'Evaluate your resume. Understand your gaps. Improve with evidence.',
      repoBadge: 'dmins06/Resuvo',
      verifiedSummary:
        'Verified against dmins06/Resuvo: Wave 5 Final Delivery completed across backend/app (FastAPI, SQLAlchemy 2.0, adaptive scoring, ESCO open data, GeminiProvider), 13 SQL tables (001_initial_schema.sql & 002_rls_policies.sql), React 19 + TypeScript frontend, 13 Mermaid diagrams, and passing Resuvo CI.',
      statusNote:
        'Status: Completed (Wave 5 Final Delivery). Five-job GitHub Actions Resuvo CI suite (Ruff lint, Pytest offline suite, diagram validation, SQL/ORM/ERD parity, and OpenAPI contract drift check) passed cleanly on 2026-12-18.',
      overview: [
        'Resuvo (P04) is a candidate-facing resume evaluation and optimization information system developed by a 6-member team for the Information Systems Analysis and Design course at the University of Transport Ho Chi Minh City (UTH).',
        'Designed around transparent evidence rather than black-box hiring predictions, Resuvo parses PDF/DOCX resumes, aligns them with ESCO occupational skills, scores them across five career levels, persists revision history, and augments deterministic diagnostics with privacy-redacted Gemini recommendations.',
      ],
      problem: {
        title: 'Opaque Resume Feedback & One-Size-Fits-All ATS Checklists',
        summary:
          'Students and early-career applicants face major usability gaps when preparing resumes for technical roles:',
        points: [
          'Generic resume checkers apply identical expectations to Interns and Senior engineers without adapting skill or experience weights.',
          'Candidates rarely receive traceable criterion-level evidence showing which ATS formatting, keyword, or quantification gaps hurt compatibility.',
          'Uploading sensitive personal contact data to raw LLM prompts raises PII privacy concerns without structured sanitization.',
          'Iterative CV revisions lack structured version tracking and historical analysis comparisons.',
        ],
        conclusion:
          'Candidates benefit from an auditable, career-level-adaptive platform pairing deterministic parsing/scoring and open skill taxonomies with structured AI guidance.',
      },
      solution: {
        title: 'Adaptive Scoring Modular Monolith with ESCO Open Data & Gemini AI',
        paragraphs: [
          'Resuvo combines a FastAPI modular monolith (/api/v1) and SQLAlchemy 2.0 persistence layer (13 tables supporting PostgreSQL RLS and local SQLite development) with a React 19 + TypeScript + Vite web application.',
          'Resumes undergo deterministic PDF/DOCX extraction with scanned-file and prompt-injection checks, run through an explicit AnalysisStateMachine supporting Quick Scan and Deep Scan strategies, normalize skills against live/cached ESCO taxonomies, and invoke GeminiProvider (redacting PII and falling back cleanly to a rule-based engine when offline).',
        ],
      },
      keyFeatures: [
        {
          category: 'Resume Parsing, Upload & Safety Verification',
          items: [
            'Supports PDF (pypdf, PyMuPDF) and DOCX (python-docx) ingestion with file-hash tracking and multi-version resume history.',
            'Detects image-only scanned PDFs (<30 extractable characters) with clear warnings and flags instruction-like prompt-injection text.',
            'Configurable storage abstraction supporting local filesystem and Supabase/S3 storage paths.',
          ],
        },
        {
          category: 'Quick Scan, Deep Scan & 5-Level Adaptive Scoring',
          items: [
            'Quick Scan: Evaluates 7 standalone criteria (ATS compatibility, structure, completeness, readability, skills, experience, content quality) without a JD.',
            'Deep Scan: Matches resume against a parsed Job Description using normalized skill overlap, scikit-learn TF-IDF cosine similarity, and qualification checks.',
            'Adaptive strategies tailor skill/year thresholds and profile weights across Intern, Fresher, Junior, Middle, and Senior tiers.',
          ],
        },
        {
          category: 'Gemini AI Integration & ESCO Open Data',
          items: [
            'GeminiProvider (generativelanguage.googleapis.com) enforces strict JSON output and redacts PII before prompt construction, backed by a deterministic RuleBasedRecommendationProvider fallback.',
            'Live European Skills, Competences, Qualifications and Occupations (ESCO) API provider paired with DB caching and offline fixtures.',
          ],
        },
        {
          category: 'Analysis History, Admin Versioning & Engineering Automation',
          items: [
            'Candidate history dashboard tracking scores across resume versions via Recharts and TanStack Query.',
            'Admin module supporting immutable scoring profile versioning (seedable via database/seeds/001_default_scoring_profiles.sql).',
            'Automated OpenAPI-to-TypeScript client type generation, SQL/ORM/ERD parity verification, and 13 Mermaid architecture diagrams.',
          ],
        },
      ],
      architecture: {
        badge: 'MODULAR MONOLITH · FASTAPI · REACT 19 · POSTGRESQL · DOCKER',
        summary:
          'Cleanly layered modular monolith separating FastAPI API routers, domain modules (auth, users, resumes, jobs, parsing, open_data, scoring, recommendations, analysis, admin), infrastructure providers, and React 19 UI.',
        layers: [
          {
            name: 'React 19 + TypeScript UI',
            role: 'Vite + Tailwind CSS v4 + React Router v7 + TanStack Query + Recharts with OpenAPI-synced TypeScript contracts.',
          },
          {
            name: 'FastAPI /api/v1 Routers',
            role: 'REST endpoints for auth, users, resumes, job-descriptions, analysis state machine, health, and admin scoring profiles.',
          },
          {
            name: 'Parsing & Adaptive Scoring Engine',
            role: 'Extracts PDF/DOCX text, runs state machine workflows, evaluates 5 career levels, and computes TF-IDF JD similarity.',
          },
          {
            name: 'AI & ESCO Integration Layer',
            role: 'Pluggable AIProvider (Gemini with PII redaction + rule-based fallback) and ESCO open-data taxonomy cache.',
          },
          {
            name: 'PostgreSQL / SQLAlchemy 2.0 Store',
            role: '13 relational tables with Row-Level Security policies (002_rls_policies.sql) and immutable scoring configuration records.',
          },
          {
            name: '5-Gate GitHub Actions CI & Docker',
            role: 'Docker Compose orchestration plus CI checks for Ruff, Pytest, Mermaid/SVG diagrams, ERD parity, and OpenAPI drift.',
          },
        ],
      },
      responsibilities: [
        'Served as Team Leader managing planning, task delegation, ADR architectural governance, and cross-module integration for a 6-member academic engineering team.',
        'Coordinated full-stack system architecture spanning database modeling, REST API contracts, adaptive scoring logic, AI provider abstraction, and React frontend delivery.',
        'Oversaw final engineering audit, model-code/diagram automation parity, open-data provenance verification, and CI stabilization.',
      ],
      contributions: [
        'Architected the modular monolith structure, 8 Architecture Decision Records (ADRs), and API/OpenAPI contract synchronization pipeline.',
        'Integrated FastAPI /api/v1 endpoints with PostgreSQL/SQLAlchemy 2.0 persistence, Gemini API recommendation provider with PII redaction, and React 19 frontend workflows.',
        'Executed final repository audit and CI fixes ensuring all 5 GitHub Actions quality gates (lint, offline Pytest suite, diagram validation, SQL-ORM-ERD parity, OpenAPI parity) pass.',
      ],
      engineeringHighlights: [
        {
          title: 'Privacy-Safe AI Integration with Deterministic Fallback',
          detail:
            'GeminiProvider passes excerpts through redact_pii() and validates structured JSON recommendations, falling back gracefully to RuleBasedRecommendationProvider when API credentials are absent.',
        },
        {
          title: 'Model-Driven Architecture & Parity CI Gates',
          detail:
            'CI automatically validates SQL migrations against SQLAlchemy metadata/ERD parity (verify_schema_erd.py), validates 13 Mermaid/SVG diagrams, and prevents frontend-backend OpenAPI drift.',
        },
        {
          title: '5-Level Adaptive Evaluation Strategies',
          detail:
            'Decoupled strategy and scoring engine modules adjust expected skill density, years of experience, action-verb impact, and quantified metrics cleanly between Intern and Senior targets.',
        },
        {
          title: 'Security & Architecture Fitness Tests',
          detail:
            'Automated Pytest suite verifies RBAC role isolation, scanned/injection resume defenses, state-machine transitions, and module dependency boundaries.',
        },
      ],
      techStackTable: [
        {
          category: 'Backend Framework',
          technology: 'Python, FastAPI, Uvicorn, Pydantic v2',
          versionOrDetail: 'Python 3.13, FastAPI 0.115.6, Uvicorn 0.34.0, Pydantic 2.10.4',
        },
        {
          category: 'Frontend',
          technology: 'React, TypeScript, Vite, Tailwind CSS v4',
          versionOrDetail: 'React 19.1.0, TypeScript 5.8.3, Vite 6.3.5, TanStack Query 5.76, Recharts 2.15',
        },
        {
          category: 'Database & ORM',
          technology: 'PostgreSQL (SQL RLS), SQLite, SQLAlchemy 2.0',
          versionOrDetail: 'SQLAlchemy 2.0.36, 13 core tables & RLS migrations',
        },
        {
          category: 'Parsing & NLP / ML',
          technology: 'PyMuPDF, pypdf, python-docx, Scikit-learn',
          versionOrDetail: 'pymupdf 1.25.1, pypdf >=5.1.0, python-docx 1.1.2, scikit-learn 1.6.1',
        },
        {
          category: 'AI & Open Data',
          technology: 'Google Gemini REST API (HTTPX), ESCO Taxonomy API',
          versionOrDetail: 'httpx 0.28.1, PII redaction, rule-based fallback & DB skill cache',
        },
        {
          category: 'Auth, Testing & CI',
          technology: 'PyJWT, Pytest, Ruff, Docker, GitHub Actions',
          versionOrDetail: 'PyJWT 2.10.1, pytest 8.3.4, ruff 0.9.1, 5-job CI pipeline',
        },
      ],
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-engineering-analytics',
    index: '01',
    title: 'Data Engineering & Analytics',
    description:
      'Primary technical focus: designing deterministic ETL/ELT pipelines, event-driven ingestion collectors, schema validation and quarantine gates, data cleaning, trend analytics, and visualization.',
    featured: true,
    skills: [
      'ETL / ELT Pipelines',
      'Data Ingestion & Collection',
      'Data Cleaning & Transformation',
      'Schema Validation & Quarantine',
      'Pandera & Pandas',
      'Time-Series Data Alignment',
      'Workflow Automation',
      'Data Analytics & Visualization',
    ],
    diagramType: 'pipeline',
  },
  {
    id: 'programming-languages',
    index: '02',
    title: 'Programming Languages',
    description:
      'Core languages applied across data pipelines, SQL querying, backend APIs, and typed frontend engineering.',
    skills: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
    diagramType: 'code',
  },
  {
    id: 'databases-storage',
    index: '03',
    title: 'Databases & Data Storage',
    description:
      'Relational schema design, SQL migration workflows, data modeling, and transactional persistence across cloud and local engines.',
    skills: [
      'MySQL',
      'TiDB Cloud',
      'PostgreSQL',
      'SQLite',
      'SQLAlchemy 2.0',
      'Data Modeling & Parquet',
    ],
    diagramType: 'database',
  },
  {
    id: 'devops-automation',
    index: '04',
    title: 'DevOps & Automation',
    description:
      'Automating scheduled data workflows, CI quality gates, automated testing suites, and containerized application delivery.',
    skills: [
      'Git & GitHub',
      'GitHub Actions CI/CD',
      'Cron & Dispatch Workflows',
      'Pytest & Vitest',
      'Docker & Compose',
      'Vercel & Render Deploy',
    ],
    diagramType: 'automation',
  },
  {
    id: 'ai-ml',
    index: '05',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Applied statistical and machine learning models, time-series forecasting, feature engineering, model evaluation, and production AI API integration.',
    skills: [
      'Scikit-learn',
      'Statsmodels & SARIMAX',
      'Time-Series Forecasting',
      'Model Evaluation',
      'Data Preprocessing',
      'Google Gemini API',
    ],
    diagramType: 'ml',
  },
  {
    id: 'fullstack-development',
    index: '06',
    title: 'Full-stack Development',
    description:
      'Building RESTful APIs and responsive web interfaces to surface pipelines, monitoring telemetry, and AI workflows.',
    skills: [
      'FastAPI',
      'REST APIs',
      'React & Next.js',
      'Tailwind CSS',
      'OpenAPI Type Sync',
      'System Integration',
    ],
    diagramType: 'fullstack',
  },
  {
    id: 'leadership-collaboration',
    index: '07',
    title: 'Leadership & Collaboration',
    description:
      'Coordinating multi-member academic engineering and research teams from architecture planning to verified delivery.',
    skills: [
      'Team Leadership',
      'Technical Coordination',
      'Task Delegation',
      'Project Planning',
      'Documentation & ADRs',
      'Troubleshooting & QA',
    ],
    diagramType: 'leadership',
  },
  {
    id: 'ai-agent-harness',
    index: '08',
    title: 'AI Agent & Harness Engineering',
    description:
      'Designing reusable AI agent skills, budgeted context engines, and Harbor-compatible autonomous agent harnesses with multi-model LLM routing, multimodal tool adapters, automated output verification, and ATIF trajectory evaluation.',
    skills: [
      'AI Agent Architecture',
      'Harness Engineering',
      'LLM Orchestration',
      'Context Engineering',
      'Tool Calling',
      'Agent Evaluation',
      'Token Management',
      'Multimodal Task Execution',
      'Harbor Framework',
    ],
    diagramType: 'agent',
  },
];

export const EDUCATION_ENTRY: TimelineEntry = {
  id: 'uth-degree',
  period: '2024 — PRESENT',
  title: 'B.S. in Data Science and Artificial Intelligence (Third-Year)',
  institution: 'University of Transport Ho Chi Minh City (UTH)',
  location: 'Ho Chi Minh City, Vietnam',
  description:
    'Third-year undergraduate focusing on data engineering foundations, relational database systems, statistical analysis, and applied machine learning.',
  highlights: [
    'Database Systems, SQL Schema Architecture & Data Mining',
    'Data Structures, Algorithms & Systems Analysis and Design',
    'Machine Learning, Time-Series Analysis & Statistical Modeling',
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'petrotwin-leadership',
    period: '2026 — COMPLETED',
    title: 'Team Leader & Data Engineering Lead',
    institution: 'PetroTwin (P01)',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Led a 5-member team building PetroTwin V2 — an automated fuel market data engineering and SARIMAX forecasting platform uniting an 8-source Bronze–Silver–Gold pipeline, historical fuel tax policy data, TiDB Cloud / MySQL storage, FastAPI services, and a Next.js 15 dashboard.',
    highlights: [
      'Engineered Unified Bronze–Silver–Gold ETL (COMECO, Brent, WTI, USD/VND, VAT/EPT/SCT/Import Duty) with point-in-time joins',
      'Implemented 11 TiDB Cloud / MySQL migrations, Rule-Based Tax Policy Engine, E10 RON95 cold-start transfer, and actuals reconciliation',
      'Contributed 174 commits on main coordinating collectors, V2 SARIMAX migration, 11 research notebooks, and CI automation',
    ],
  },
  {
    id: 'drone-analytics-leadership',
    period: '2026 — IN DEVELOPMENT',
    title: 'Team Leader & Data Engineer',
    institution: 'Drone Analytics (P05)',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Directing a collaborative research and analytics project on civilian UAS adoption in transportation and logistics (2015–2026), building provenance-first ETL pipelines prior to multi-member data collection.',
    highlights: [
      'Designed 3-dataset ETL architecture (applications, performance, market) with Pandera schema validation',
      'Enforced unit normalization (kg/km/min), nullable typing, synthetic guards, and Parquet/QA outputs',
      'Set up Pytest, Ruff, and GitHub Actions CI (Python 3.11 & 3.12); guiding ongoing team collection (M4 market branch merged) & EDA',
    ],
  },
  {
    id: 'agentix-skills-framework',
    period: '2026 — RELEASE CANDIDATE',
    title: 'Solo Developer — AI Agent Skills & Engineering Framework',
    institution: 'Agentix (P07)',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Architected and built Agentix (v1.0.0-rc.1), a local-first Python framework equipping AI coding agents with reusable skills, budgeted technical knowledge retrieval, Git-aware Python AST project mapping, and session context recovery.',
    highlights: [
      'Created 3 core skills: diminn-workflow (11-stage lifecycle), agentix-knowledge (187 verified entries / 405 sources), and agentix-flowmap (Python AST & drift)',
      'Implemented Integration Engine (FAST/STANDARD/DEEP/RECOVERY profiles), pure-stdlib Context Recovery checkpoints, and manifest-tracked cross-agent installer (install.py)',
      'Ran 24/24 exploratory paired trials (-22.84% mean tokens vs baseline; Holm-adjusted p = 0.375, held-out evaluation in progress)',
    ],
  },
  {
    id: 'minh-harness-hackathon',
    period: '2026 — SUBMITTED',
    title: 'AI Agent Harness Development',
    institution: 'Minh Harness (VNPT-T2) · VNPT AI Hackathon 2026',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Developed and submitted a Harbor 0.27.0 compatible AI Agent Harness for VNPT AI Hackathon 2026 (Track 2 — The Builder) executing autonomous tasks across files, spreadsheets, PDFs, images, internal web apps, X11, and Desktop API environments.',
    highlights: [
      'Built multi-model VNPT Gateway orchestration (v-swift → v-pro) with shared 20 RPM / 200K TPM limiting and 520s deadline guards',
      'Implemented multimodal tool adapters (OpenPyXL, PyPDF/PyPDFium2, Pillow, Web ERP, X11 UTF-8, Desktop API) with 3-domain GUI state',
      'Verified 6/6 official example tasks (Reward 1.000 via Docker verifier), internally verified 5/5 public families, and packaged read-only Docker image',
    ],
  },
  {
    id: 'resuvo-leadership',
    period: '2026 — COMPLETED',
    title: 'Team Leader, Full-stack Developer & AI Integration Engineer',
    institution: 'Resuvo (P04)',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Led a 6-member team delivering an AI-assisted ATS resume evaluation platform supporting PDF/DOCX parsing, Quick/Deep Scan modes, 5-level adaptive scoring, ESCO open-data skills, and Gemini recommendations.',
    highlights: [
      'Defined modular monolith ADRs, 13 PostgreSQL/SQLite tables, and OpenAPI-synced React 19 + FastAPI contracts',
      'Integrated PII-redacted Gemini API recommendations with deterministic rule-based fallback and TF-IDF matching',
      'Established 5-gate GitHub Actions CI covering Ruff, Pytest, Mermaid diagrams, and SQL/ORM/ERD parity',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'openai-ai-foundations',
    index: '01',
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    issuerLogoType: 'openai',
    platform: 'Accredible',
    issuedDate: 'December 16, 2026',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://oaiacademy.credential.net/0d82a191-4414-482b-9a77-380034a0415b',
  },
  {
    id: 'claude-ai-fluency',
    index: '02',
    title: 'AI Fluency for students',
    issuer: 'Claude Academy',
    issuerLogoType: 'claude',
    platform: 'Claude Academy',
    issuedDate: 'December 16, 2026',
    recipient: 'Diminn',
    href: 'https://academy.claude.com/verify/0e765d9927fbfc37d81b3de12f971002',
  },
  {
    id: 'ibm-data-literacy',
    index: '03',
    title: 'Data Literacy',
    issuer: 'IBM SkillsBuild',
    issuerLogoType: 'ibm',
    platform: 'Credly',
    issuedDate: '2026',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://www.credly.com/go/1vU9oCAI',
  },
  {
    id: 'ibm-generative-ai',
    index: '04',
    title: 'Generative AI in Action',
    issuer: 'IBM SkillsBuild',
    issuerLogoType: 'ibm',
    platform: 'Credly',
    issuedDate: '2026',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://www.credly.com/badges/450fd78f-c282-4217-bdca-d84a91ff963e',
  },
  {
    id: 'google-gemini-student',
    index: '05',
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    issuerLogoType: 'google',
    platform: 'Accredible',
    issuedDate: '2025 — 2028',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://edu.google.accredible.com/4e20f6cf-4d03-4e45-9460-07f37aa16644#acc.cxAU9p2j',
  },
];

export const COMPETITIONS: CompetitionItem[] = [
  {
    id: 'vnpt-ai-hackathon-2026',
    index: '01',
    name: 'VNPT AI Hackathon 2026',
    organizer: 'VNPT AI',
    track: 'Track 2 — The Builder',
    stage: 'Round 2 — Private Test',
    projectName: 'Minh Harness (VNPT-T2)',
    projectId: 'minh-harness',
    category: 'AI Agent & Harness Engineering',
    year: '2026',
    role: 'Participant',
    status: 'submitted',
    statusLabel: 'Submitted',
    description:
      'Developed and submitted Minh Harness — an autonomous AI Agent Harness for VNPT AI Hackathon 2026, focusing on LLM orchestration, multimodal task execution, context efficiency, automated verification, and containerized execution.',
    technologies: [
      'AI Agent Architecture',
      'Harness Engineering',
      'LLM Orchestration',
      'Context Engineering',
      'Tool Calling',
      'Token Management',
      'Multimodal Task Execution',
      'Harbor 0.27.0',
      'ATIF v1.8',
      'Docker',
    ],
    benchmarks: [
      { label: 'Example Tasks (Docker Verifier)', value: '6 / 6 · Reward 1.000' },
      { label: 'Public Tasks (Internal Check)', value: '5 / 5 Self-Verified' },
      { label: 'Round 2 Private Test', value: 'Submitted · Pending' },
    ],
  },
];
