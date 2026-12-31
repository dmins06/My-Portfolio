export interface CaseStudyFeatureGroup {
  category: string;
  items: string[];
}

export interface CaseStudyTechStackRow {
  category: string;
  technology: string;
  versionOrDetail: string;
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
  status: 'completed' | 'in-development';
  statusBadge: string;
  featured?: boolean;
  focus: string[];
  technologies: string[];
  href: string;
  repoUrl: string;
  liveUrl?: string;
  portfolioUrl?: string;
  visualType: 'petrotwin' | 'drone-analytics' | 'resuvo';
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
    | 'leadership';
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

export type CompetitionStatus = 'in-progress' | 'completed' | 'upcoming';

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
  role: 'Data Engineering | Artificial Intelligence | Full-stack Development',
  headline: 'Building Reliable Data Pipelines & Intelligent Systems.',
  introduction:
    'Building reliable data pipelines, automated workflows, and intelligent applications.',
  aboutParagraphs: [
    'I am a third-year Data Science and Artificial Intelligence student at the University of Transport Ho Chi Minh City (UTH), with a primary career focus on Data Engineering.',
    'Through leading collaborative projects such as PetroTwin (P01), Drone Analytics (P05), and Resuvo (P04), I have gained hands-on experience designing automated ETL pipelines, schema validation and quarantine gates, relational database schemas, GitHub Actions data workflows, and full-stack AI applications.',
    'My goal is to build dependable, reproducible data systems and automated workflows that support analytics, forecasting, and AI-enabled products.',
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
    subtitle: 'Automated Fuel Market Data Engineering & Forecasting Platform',
    description:
      'Flagship end-to-end data engineering and forecasting platform integrating automated market collectors (COMECO retail fuel, Brent crude, USD/VND FX), content-fingerprint change detection, Pandera-free strict schema/quarantine validation gates, MySQL / TiDB Cloud persistence, and versioned SARIMAX + XGBoost forecasting.',
    role: 'Team Leader | Data Engineering Lead',
    category: 'Data Engineering · Data Automation',
    year: '2026',
    status: 'completed',
    statusBadge: 'COMPLETED',
    featured: true,
    focus: [
      'Event-Driven Data Ingestion & Collectors',
      'Data Cleaning, Normalization & Quarantine Gates',
      'MySQL / TiDB Cloud Schema & Migrations',
      'GitHub Actions Scheduled & Dispatch Automation',
      'SARIMAX, XGBoost, BOG & SHAP Forecasting',
      'Forecast Monitoring & Actuals Reconciliation',
    ],
    technologies: [
      'Python',
      'Pandas',
      'MySQL',
      'TiDB Cloud',
      'SQLAlchemy',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'GitHub Actions',
      'SARIMAX',
      'XGBoost',
      'Pytest',
    ],
    href: 'https://github.com/dmins06/PetroTwin-',
    repoUrl: 'https://github.com/dmins06/PetroTwin-',
    liveUrl: 'https://petro-twin-three.vercel.app',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'petrotwin',
    caseStudy: {
      slogan: 'Automated fuel market ingestion, validation, and transparent forecasting.',
      repoBadge: 'dmins06/PetroTwin-',
      verifiedSummary:
        'Verified against the dmins06/PetroTwin- main branch: 103 commits by dmins06 alongside 4 collaborators and github-actions[bot], active scheduled & repository_dispatch data workflows, 7 MySQL migration scripts, FastAPI backend, and Next.js 15 Market Terminal.',
      statusNote:
        'Core platform and automated data update pipelines on main are completed and passing (petrotwin-detect.yml & petrotwin-update.yml). Separate branch-guarded workflow collector-live-check.yml (scoped to feature/comeco-collector) has a historical failure on 2026-11-16 and an optional secondary repo PetroTwin-Automation-Test is not publicly accessible (404).',
      overview: [
        'PetroTwin (P01) is a collaborative data engineering and time-series forecasting platform monitoring domestic Vietnamese retail fuel price adjustments alongside global Brent crude prices and USD/VND exchange rates.',
        'Engineered to distinguish raw market observations from versioned forecasts and hypothetical BOG (Price Stabilization Fund) scenarios, the system automates source change detection, ETL validation, relational persistence in TiDB Cloud / MySQL, and post-publication accuracy reconciliation.',
      ],
      problem: {
        title: 'Fragmented Market Signals & Manual Fuel Data Consolidation',
        summary:
          'Tracking and modeling domestic Vietnamese retail fuel adjustments requires coordinating heterogeneous external feeds with distinct update cadences and schemas:',
        points: [
          'Domestic retail fuel prices, Brent crude benchmarks, and USD/VND exchange rates publish on different schedules and HTML/API formats.',
          'Ad-hoc CSV merges introduce missing values, timezone mismatches, duplicate period records, and unvalidated schema drift.',
          'Forecast experiments often lack versioned artifact provenance, making it difficult to reconcile prior predictions against newly published retail adjustments.',
        ],
        conclusion:
          'A reliable forecasting dashboard requires deterministic ETL ingestion, explicit quarantine rules for malformed records, and automated GitHub Actions pipelines backed by a persistent relational store.',
      },
      solution: {
        title: 'Event-Driven Collector Pipelines, Quarantine Gates & Versioned MLOps',
        paragraphs: [
          'PetroTwin separates detection from heavy ingestion: petrotwin-detect.yml runs on a 30-minute cron schedule, hashes upstream sources via deterministic content fingerprints in change_detector.py, and dispatches petrotwin-update.yml only when new data appears.',
          'When triggered, the Python pipeline normalizes observations, routes anomalies to quarantine.csv with quality_report.json audits, reconciles records into TiDB Cloud / MySQL across 7 SQL migrations, updates SARIMAX / XGBoost / BOG probability & TreeSHAP artifacts (petrotwin-m4-v1), and serves the FastAPI backend and Next.js Market Terminal.',
        ],
      },
      keyFeatures: [
        {
          category: 'Automated Collection & Change Detection',
          items: [
            'Dedicated collectors for COMECO retail fuel prices, Brent crude, and USD/VND FX (src/petrotwin/collectors/).',
            'Deterministic content fingerprinting in change_detector.py backed by state/detector branch checks.',
            'Repository dispatch orchestration (petrotwin-detect.yml -> petrotwin-update.yml) with collector lock management.',
          ],
        },
        {
          category: 'ETL Cleaning, Quarantine & Database Persistence',
          items: [
            'Unified pipeline (src/petrotwin/data/pipeline.py) producing fuel_market_panel.csv, quality_report.json, and manifest.json.',
            'Explicit anomaly quarantine (quarantine.csv) and data freshness checks before market publication.',
            '7 progressive MySQL / TiDB Cloud schema migrations (001–007) via PyMySQL and SQLAlchemy 2.0.',
          ],
        },
        {
          category: 'Forecasting, BOG Scenarios & Explainability',
          items: [
            'Versioned model package (petrotwin-m4-v1) combining SARIMAX, XGBoost, BOG probability, and scenario simulation.',
            'Optuna hyperparameter tuning, walk-forward backtesting splits, and TreeSHAP feature attribution.',
            'Automated post-event forecast monitoring and independent metric reconciliation (src/petrotwin/monitoring/).',
          ],
        },
        {
          category: 'FastAPI Service & Next.js Market Terminal',
          items: [
            'FastAPI forecasting and monitoring API (backend/app/main.py) packaged for Render deployment with Python 3.13 alignment.',
            'Next.js 15 / React 19 / TypeScript dashboard featuring interactive Market Terminal pan/zoom charts, XAI breakdowns, and bilingual i18n.',
            'Verified unit and integration test suites across Python (Pytest) and Frontend (Vitest).',
          ],
        },
      ],
      architecture: {
        badge: 'EVENT-DRIVEN ETL · TIDB/MYSQL · FASTAPI · NEXT.JS 15',
        summary:
          'Decoupled event-driven data pipeline triggered by GitHub Actions, persisting cleaned market observations and model artifacts into TiDB Cloud / MySQL and serving live terminal views through FastAPI and Next.js on Vercel.',
        layers: [
          {
            name: 'Scheduled Change Detector',
            role: 'petrotwin-detect.yml polls every 30 min using content fingerprints to detect upstream fuel, Brent, and FX updates.',
          },
          {
            name: 'ETL Pipeline & Quality Gates',
            role: 'Normalizes timestamps, builds aligned panels, quarantines invalid records, and logs run manifests.',
          },
          {
            name: 'MySQL / TiDB Cloud Store',
            role: 'Versioned SQL migrations (001–007) storing market observations, reconciliation runs, forecast logs, and model registry metadata.',
          },
          {
            name: 'Modeling & Monitoring Engine',
            role: 'Executes SARIMAX, XGBoost, BOG scenario probability, and TreeSHAP explanations with walk-forward validation.',
          },
          {
            name: 'FastAPI Backend (/health, forecast)',
            role: 'Loads verified model packages (petrotwin-m4-v1) and serves forecast, scenario, and reconciliation endpoints.',
          },
          {
            name: 'Next.js 15 Market Terminal',
            role: 'Deployed on Vercel (petro-twin-three.vercel.app) with interactive pan/zoom price charts and XAI explanation panels.',
          },
        ],
      },
      responsibilities: [
        'Led a 5-member team across data engineering, forecasting modeling, backend APIs, and frontend terminal delivery.',
        'Defined repository architecture, data interface contracts, migration workflow, and milestone task coordination.',
        'Architected and maintained core data collectors, ETL pipeline validation, TiDB Cloud / MySQL integration, and GitHub Actions automation.',
      ],
      contributions: [
        'Authored 103 commits on dmins06/PetroTwin- driving collector modules, event-driven workflow automation, backend MLOps integration, and frontend Market Terminal iteration.',
        'Built content-fingerprinted change detection (petrotwin-detect.yml -> petrotwin-update.yml) with automated dataset commits and TiDB Cloud synchronization.',
        'Implemented data quality audit gates, quarantine exports, model-honest XAI UI integration, and E2E automation stabilization across PRs #33–#36.',
      ],
      engineeringHighlights: [
        {
          title: 'Two-Stage Event-Driven GitHub Actions Pipeline',
          detail:
            'A lightweight cron detector inspects remote sources every 30 minutes and only dispatches the full Python 3.13 data update and model reconciliation job when content hashes change.',
        },
        {
          title: 'Quarantine-First Data Quality Architecture',
          detail:
            'Malformed or out-of-range observations are isolated into quarantine.csv alongside structured quality_report.json diagnostics rather than silently entering downstream model features.',
        },
        {
          title: 'SQL Migrations & Forecast Reconciliation',
          detail:
            'Seven ordered SQL scripts manage relational observations, forecast monitoring logs, and persistent model registry metadata in TiDB Cloud / MySQL.',
        },
        {
          title: 'Transparent Operational Verification',
          detail:
            'Distinguishes verified passing main-branch data automation (petrotwin-detect.yml, petrotwin-update.yml) from legacy branch-scoped collector-live-check.yml runs on feature/comeco-collector.',
        },
      ],
      techStackTable: [
        {
          category: 'Data Engineering & ETL',
          technology: 'Python, Pandas, NumPy, PyYAML, Pydantic Settings',
          versionOrDetail: 'Python >=3.11 (CI 3.12 / 3.13.15), Pandas >=2.2, NumPy >=1.26',
        },
        {
          category: 'Collectors & HTTP',
          technology: 'Requests, urllib3, BeautifulSoup4',
          versionOrDetail: 'COMECO retail, Brent crude, and USD/VND FX collectors',
        },
        {
          category: 'Database & ORM',
          technology: 'TiDB Cloud / MySQL, SQLAlchemy, PyMySQL',
          versionOrDetail: 'SQLAlchemy >=2.0, PyMySQL[rsa] >=1.1, 7 SQL migrations',
        },
        {
          category: 'Forecasting & XAI',
          technology: 'Statsmodels (SARIMAX), XGBoost, Scikit-learn, Optuna, SHAP',
          versionOrDetail: 'petrotwin-m4-v1 package with TreeSHAP and BOG scenarios',
        },
        {
          category: 'Backend API',
          technology: 'FastAPI, Uvicorn',
          versionOrDetail: 'FastAPI >=0.110, Uvicorn >=0.27 (Render blueprint)',
        },
        {
          category: 'Frontend Terminal',
          technology: 'Next.js, React, TypeScript, Tailwind CSS',
          versionOrDetail: 'Next.js 15.5.29, React 19.0.9, TypeScript ^5.8.2 (Vercel)',
        },
        {
          category: 'CI/CD & Testing',
          technology: 'GitHub Actions, Pytest, Vitest, Ruff, HTTPX',
          versionOrDetail: 'Cron change detector, repository_dispatch, unit & E2E tests',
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
    id: 'resuvo',
    projectCode: 'P04',
    number: '03',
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
      'Applied statistical and machine learning models, feature engineering, model evaluation, and production AI API integration.',
    skills: [
      'Scikit-learn',
      'XGBoost & SARIMAX',
      'SHAP Explainability',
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
      'Led a 5-member team building an automated fuel market data platform combining event-driven GitHub Actions collectors, quality quarantine gates, TiDB Cloud / MySQL storage, FastAPI services, and a Next.js Market Terminal.',
    highlights: [
      'Engineered two-stage cron + repository_dispatch ingestion pipelines for fuel, Brent, and USD/VND data',
      'Implemented quarantine validation, 7 SQL migrations, and post-event forecast reconciliation',
      'Contributed 103 commits coordinating collectors, ETL validation, backend MLOps, and UI integration',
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
      'Set up Pytest, Ruff, and GitHub Actions CI (Python 3.11 & 3.12); guiding ongoing team collection & EDA',
    ],
  },
  {
    id: 'resuvo-leadership',
    period: '2026 — COMPLETED',
    title: 'Team Leader | Full-stack Developer | AI Integration Engineer',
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
    category: 'AI Agent & Harness Engineering',
    year: '2026',
    role: 'Participant',
    status: 'in-progress',
    statusLabel: 'In Progress',
    description:
      'Developing an AI Agent Harness designed for autonomous task execution, intelligent LLM orchestration, efficient context management, and reliable performance under constrained execution environments.',
    technologies: [
      'AI Agent Architecture',
      'Harness Engineering',
      'LLM Orchestration',
      'Context Engineering',
      'Token Optimization',
      'Agent Benchmarking',
      'Harbor Framework',
      'Docker Containerization',
    ],
  },
];
