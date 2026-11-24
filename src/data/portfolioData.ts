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
  engineeringHighlights: {
    title: string;
    detail: string;
  }[];
  techStackTable: CaseStudyTechStackRow[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  year: string;
  statusBadge?: string;
  focus: string[];
  technologies: string[];
  href: string;
  repoUrl: string;
  liveUrl?: string;
  portfolioUrl?: string;
  bannerImage?: string;
  bannerAlt?: string;
  visualType: 'otter-assistant' | 'petrotwin' | 'nexamin';
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
  diagramType: 'timeseries' | 'pipeline' | 'neural';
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
  platform: string;
  issuedDate: string;
  recipient: string;
  href: string;
}

export const PERSONAL_INFO = {
  brand: 'DIMINN.',
  name: 'Minh',
  fullName: 'Le Hoang Duy Minh',
  role: 'Data Science | Data Engineering | AI',
  headline: 'Turning Data into Meaningful Insights.',
  introduction:
    "Hi, I'm Minh. A Data Science and AI student interested in building data-driven systems, engineering reliable pipelines, and transforming complex datasets into meaningful insights.",
  location: 'Ho Chi Minh City, Vietnam',
  university: 'University of Transport Ho Chi Minh City (UTH)',
  major: 'Data Science and AI',
  availability: 'Available for Internships & Projects',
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
    id: 'otter-assistant',
    number: '01',
    title: 'Otter Assistant',
    subtitle: 'Your schedule. Your tasks. Your Otter.',
    description:
      'An AI-powered personal academic assistant helping university students manage class schedules, coursework, and assignments through intelligent agent conversations, automated reminders, and Telegram integration. (Currently in active development).',
    role: 'AI Engineering · Full-stack Development',
    year: '2026',
    statusBadge: 'IN DEVELOPMENT',
    focus: [
      'Tool-based AI Agent & Google Gemini',
      'Academic Schedule & Assignment Sync',
      'Automated Reminders & APScheduler',
      'Telegram Bot & Webhook Integration',
      'Modular FastAPI Backend & SQLAlchemy',
      'Redis Caching & Distributed Locks',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'MySQL',
      'Redis',
      'Google Gemini',
      'Docker',
    ],
    href: 'https://github.com/dmins06/OtterAssistant',
    repoUrl: 'https://github.com/dmins06/OtterAssistant',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    bannerImage: '/assets/otter-assistant-banner.png',
    bannerAlt:
      'Otter Assistant official project banner featuring the Otter mascot holding a pen with notebook and laptop illustrations',
    visualType: 'otter-assistant',
    caseStudy: {
      slogan: 'Your schedule. Your tasks. Your Otter.',
      repoBadge: 'dmins06/OtterAssistant',
      verifiedSummary:
        'All features and specifications below are verified directly against the dmins06/OtterAssistant repository (FastAPI routes, SQLAlchemy models, Gemini tool-calling agent, APScheduler jobs, Telegram webhook, and Docker Compose). Project status: In Development.',
      overview: [
        'Otter Assistant is an AI-powered personal academic assistant that unifies academic management workflows with intelligent conversational interactions for university students at the University of Transport Ho Chi Minh City (UTH).',
        'Currently in active development, the platform centralizes class schedules, course subjects, assignments, automated reminder scheduling, and Telegram Bot integration into a single cohesive environment.',
      ],
      problem: {
        title: 'Fragmented Academic Information Across University Systems',
        summary:
          'University students frequently manage academic information scattered across multiple disconnected platforms, including:',
        points: [
          'Class timetables and semester schedules on university portals.',
          'Course subjects and curriculum metadata.',
          'Assignments and submission deadlines on LMS platforms.',
          'Course materials and study resources.',
          'Personal reminders and daily task notes.',
        ],
        conclusion:
          'Constantly switching between separate tools makes tracking deadlines, detecting schedule conflicts, and organizing daily academic tasks inefficient.',
      },
      solution: {
        title: 'Centralized Academic Workspace with Tool-Based AI Agent & Telegram',
        paragraphs: [
          'Otter Assistant consolidates academic workflows into a single platform combining a React 19 interface, a modular FastAPI backend, conversational interaction via a tool-based Google Gemini AI Agent, and automated notifications delivered through Telegram.',
        ],
      },
      keyFeatures: [
        {
          category: 'Conversational AI & Tool-Based Agent Architecture',
          items: [
            'AI assistant powered by Google Gemini API via the google-genai SDK.',
            'Tool-based agent architecture enabling the AI to query and operate directly on student schedules, subjects, assignments, and reminders.',
            'Decoupled model logic through a pluggable LLM Provider interface.',
            'Context-aware conversation history and session memory management.',
          ],
        },
        {
          category: 'Schedule, Subject & Assignment Management',
          items: [
            'Manage academic subjects, organize class timetables structured around UTH schedules, and detect timetable conflicts.',
            'Track coursework assignments, completion status, and upcoming deadlines.',
            'Dedicated integration modules for Portal schedule synchronization and LMS assignment synchronization.',
          ],
        },
        {
          category: 'Automated Reminders & Background Job Scheduling',
          items: [
            'Automated scheduling for class reminders, assignment due dates, and custom user reminders.',
            'Daily and weekly academic summary generation.',
            'APScheduler background workers paired with Redis distributed locks and idempotency checks to prevent duplicate notifications.',
          ],
        },
        {
          category: 'Telegram Bot Integration & Account Linking',
          items: [
            'Link student accounts to the Telegram Bot using secure one-time verification codes.',
            'Receive automated academic reminders and interact through a verified HTTPS Telegram webhook.',
          ],
        },
      ],
      architecture: {
        badge: 'MODULAR MONOLITH · DOCKER COMPOSE',
        summary:
          'Engineered as a modular monolith separating API routes, domain services, data repositories, external integrations, AI agent tools, and background schedulers.',
        layers: [
          {
            name: 'React 19 + TypeScript Frontend',
            role: 'Web interface for managing schedules, assignments, external connections, and chatting with the Otter AI Agent (served via an Nginx container).',
          },
          {
            name: 'FastAPI Backend',
            role: 'RESTful API (/api/v1) handling authentication, subjects, schedules, assignments, reminders, Portal/LMS sync, Telegram, and AI Agent endpoints.',
          },
          {
            name: 'AI Agent & LLM Provider Layer',
            role: 'Orchestrates Google Gemini API conversations, executes academic domain tools, and manages conversation memory.',
          },
          {
            name: 'MySQL 8.4 & SQLAlchemy 2.x + Alembic',
            role: 'Relational persistence for users, academic entities, schedules, assignments, agent conversations, connections, and notifications.',
          },
          {
            name: 'Redis 7',
            role: 'Provides caching, distributed locking for scheduled background workers, and state coordination.',
          },
          {
            name: 'APScheduler Background Worker',
            role: 'Executes periodic background jobs checking upcoming classes, assignment deadlines, and notification dispatches.',
          },
          {
            name: 'Telegram Bot & External Integrations',
            role: 'Handles one-time account linking, push notifications, webhook message processing, and Portal/LMS synchronization clients.',
          },
        ],
      },
      engineeringHighlights: [
        {
          title: 'Modular Backend API & Service Architecture',
          detail:
            'Clean separation of concerns across routing (`api/routes`), request/response validation (`schemas` with Pydantic v2), domain logic (`services`), and data access (`repositories`).',
        },
        {
          title: 'AI Agent Integration & Tool Execution',
          detail:
            'Domain-specific tool definitions allowing the Gemini Agent to query timetables, inspect upcoming assignments, and create reminders within user-isolated data scopes.',
        },
        {
          title: 'Database Design & Schema Migrations',
          detail:
            'SQLAlchemy 2.0 ORM paired with Alembic migrations managing MySQL 8.4 schemas (UTF8MB4, UTC timezone normalization) across `user`, `academic`, `agent`, `connection`, and `notification` models.',
        },
        {
          title: 'Redis Coordination & Background Scheduling',
          detail:
            'APScheduler (`scheduler/jobs.py`, `scheduler/locks.py`) coordinated with Redis locks to ensure reminder scans execute safely with idempotency guarantees.',
        },
        {
          title: 'External API Integrations (Telegram, Portal, LMS)',
          detail:
            'Asynchronous HTTPX clients communicating with the Telegram Bot API (with one-time linking codes and webhook verification) alongside Portal/LMS parsers and session managers.',
        },
        {
          title: 'Authentication & Application Security',
          detail:
            'JWT authentication (`PyJWT`, `bcrypt`), strict user-isolated data access, Fernet encryption (`cryptography`) for sensitive integration credentials, structured logging with secret redaction, and API rate limiting.',
        },
        {
          title: 'Containerized Deployment Infrastructure',
          detail:
            'Multi-container Docker and Docker Compose setup orchestrating 4 services (`mysql:8.4`, `redis:7-alpine`, `backend`, `frontend` Nginx) with container healthchecks.',
        },
      ],
      techStackTable: [
        {
          category: 'Backend',
          technology: 'Python, FastAPI, Uvicorn, Pydantic',
          versionOrDetail: 'Python 3.12+, FastAPI 0.115.6, Uvicorn 0.34.0, Pydantic 2.10.6',
        },
        {
          category: 'Frontend',
          technology: 'React, TypeScript, Vite',
          versionOrDetail: 'React 19.0.0, TypeScript 5.7.3, Vite 6.1.0',
        },
        {
          category: 'Database',
          technology: 'MySQL, PyMySQL',
          versionOrDetail: 'MySQL 8.4 (Docker) / 8.0+, PyMySQL 1.1.1',
        },
        {
          category: 'Cache & Coordination',
          technology: 'Redis',
          versionOrDetail: 'Redis 7 (redis-py 5.2.1)',
        },
        {
          category: 'AI',
          technology: 'Google Gemini API',
          versionOrDetail: 'google-genai 1.10.0 (Tool-based Agent)',
        },
        {
          category: 'ORM',
          technology: 'SQLAlchemy',
          versionOrDetail: 'SQLAlchemy 2.0.38',
        },
        {
          category: 'Database Migration',
          technology: 'Alembic',
          versionOrDetail: 'Alembic 1.14.1',
        },
        {
          category: 'Scheduling',
          technology: 'APScheduler',
          versionOrDetail: 'APScheduler 3.11.0',
        },
        {
          category: 'Security & HTTP',
          technology: 'PyJWT, Cryptography (Fernet), Passlib/Bcrypt, HTTPX',
          versionOrDetail: 'PyJWT 2.10.1, cryptography 44.0.1, bcrypt 4.2.1, httpx 0.28.1',
        },
        {
          category: 'Infrastructure',
          technology: 'Docker, Docker Compose, Nginx',
          versionOrDetail: 'Multi-container setup with healthchecks',
        },
        {
          category: 'Testing',
          technology: 'Pytest, Pytest-Asyncio',
          versionOrDetail: 'pytest 8.3.4, pytest-asyncio 0.25.3',
        },
      ],
    },
  },
  {
    id: 'nexamin',
    number: '02',
    title: 'Nexamin',
    subtitle: 'AI-Powered Learning Platform & Document-Grounded RAG',
    description:
      'An AI-powered learning workspace for university students: manage courses, process multi-format documents (PDF, DOCX, PPTX, TXT), query the citation-backed Emin AI Tutor (RAG), practice with quizzes, and collaborate through an academic social feed. (Currently in active development).',
    role: 'Full-Stack & AI Engineering',
    year: '2026',
    statusBadge: 'IN DEVELOPMENT',
    focus: [
      'Full-stack development (React 18 + FastAPI)',
      'Document-grounded RAG & Emin AI Tutor',
      'Multi-format Document Ingestion (PDF/DOCX/PPTX/TXT)',
      'Vietnamese Academic Dataset (426 Universities)',
      'Async SQLAlchemy, PostgreSQL/pgvector & Redis/Celery',
      'Automated Testing & CI Quality Gates',
    ],
    technologies: [
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'LLM / RAG',
      'Docker',
    ],
    href: 'https://github.com/dmins06/nexamin',
    repoUrl: 'https://github.com/dmins06/nexamin',
    liveUrl: 'https://studyhubai-bar8.onrender.com',
    portfolioUrl: 'https://my-portfolio-six-blond-38.vercel.app/',
    visualType: 'nexamin',
    caseStudy: {
      slogan: 'AI-powered academic workspace with document-grounded citations.',
      repoBadge: 'dmins06/nexamin',
      verifiedSummary:
        'All technical specifications and architecture details below are verified directly against the dmins06/nexamin repository (FastAPI async backend, PostgreSQL/pgvector, Celery/Redis, MinIO/S3, React 18 + CodeMirror/WASI, Vitest & Pytest). Project status: In Development.',
      overview: [
        'Nexamin is a full-stack AI learning platform designed for university students, combining course and document management, a citation-backed AI tutor (Emin AI), quiz generation, study planning, and an academic social network in a responsive interface.',
        'Currently in active development, the platform integrates a structured dataset of 426 Vietnamese higher-education institutions and 6,783 admission programs with multi-format document ingestion and Retrieval-Augmented Generation (RAG).',
      ],
      problem: {
        title: 'Limitations of Studying Long Documents with Generic AI Chatbots',
        summary:
          'When reviewing academic syllabi and technical textbooks, university students often encounter several challenges:',
        points: [
          'Study materials are fragmented across multiple file formats (PDF, DOCX, PPTX, TXT), making cross-referencing difficult.',
          'General-purpose AI chatbots generate answers without grounding in specific course documents or providing verifiable source citations.',
          'Lack of integrated self-assessment tools (quizzes, automated grading, mastery tracking) tied directly to uploaded course materials.',
          'Absence of standardized university, major, and curriculum structures tailored to Vietnamese higher education.',
        ],
        conclusion:
          'Students need a unified learning workspace that manages course documents, delivers citation-grounded AI answers from uploaded files, and tracks study progress systematically.',
      },
      solution: {
        title: 'Unified Learning Workspace with Document-Grounded RAG (Emin AI)',
        paragraphs: [
          'Nexamin addresses this by combining a multi-format document ingestion pipeline (PDF, DOCX, PPTX, TXT), semantic vector retrieval with PostgreSQL and pgvector, and the Emin AI Tutor (supporting Gemini API, OpenAI-compatible endpoints, or local mode) to prioritize answers cited directly from user-uploaded study materials.',
        ],
      },
      keyFeatures: [
        {
          category: 'Emin AI Tutor & Document-Grounded RAG',
          items: [
            'Ingest, validate, and parse content from PDF (`pypdf`), DOCX (`python-docx`), PPTX (`python-pptx`), and TXT files stored via Local Storage or S3/MinIO.',
            'Context-grounded academic Q&A with Emin AI powered by Gemini API or OpenAI-compatible models, prioritizing uploaded course documents with citations.',
            'Built-in AI usage quota management (`ai_quota.py`) and endpoint rate limiting (`slowapi`).',
          ],
        },
        {
          category: 'Quizzes, Mastery Tracking & Interactive Code Workspace',
          items: [
            'Generate practice quizzes, automate grading, track topic mastery levels, and receive study plan recommendations.',
            'Daily study schedule tracker allowing students to add, complete, and remove study sessions with real-time progress calculation.',
            'In-browser coding and practice environment integrating CodeMirror 6 (C++, Java, JS, Python), `@runno/wasi`, and `sql.js`.',
          ],
        },
        {
          category: 'Structured Academic Dataset of 426 Universities',
          items: [
            'Standardized catalog of 426 higher-education institutions and a snapshot of 6,783 admission programs across 303 universities with public data.',
            'Accent-insensitive Vietnamese search and structured major selection during onboarding.',
            '426/426 institutions equipped with local visual assets (official emblems or deterministic school-code badges).',
          ],
        },
        {
          category: 'Academic Social Feed & Real-Time Messaging',
          items: [
            'Academic feed supporting status/image posts, visibility controls (public, friends, private), likes, comments, reposts, and user profiles.',
            'Friend connections, online/last-active indicators, direct messaging with file/image attachments, and unread notification badges.',
          ],
        },
      ],
      architecture: {
        badge: 'ASYNC FASTAPI · PGVECTOR · CELERY · REACT 18',
        summary:
          'Nexamin employs a fully asynchronous backend architecture using FastAPI, SQLAlchemy Async, and asyncpg, paired with PostgreSQL/pgvector for relational and vector storage, Celery + Redis for background task queues, and MinIO/S3 for object storage.',
        layers: [
          {
            name: 'React 18 + TypeScript + Vite Frontend',
            role: 'Responsive SPA integrating React Router v7, CodeMirror 6, Three.js / React Three Fiber, and Vitest + Testing Library.',
          },
          {
            name: 'FastAPI Async Backend (/api/v1)',
            role: 'Asynchronous API layer organized by domain (`users`, `universities`, `topics`, `quizzes`, `practice`, `social`) with rate and upload limits.',
          },
          {
            name: 'Document Ingestion & RAG Pipeline',
            role: 'Parses PDF/DOCX/PPTX/TXT files, chunks text, indexes vectors, and retrieves grounded context for Emin AI.',
          },
          {
            name: 'PostgreSQL + pgvector & Alembic',
            role: 'Primary database managing users, universities/programs, documents, quizzes, social entities, and vector embeddings.',
          },
          {
            name: 'Redis & Celery Worker',
            role: 'Asynchronous task queue processing, caching, and session/quota coordination.',
          },
          {
            name: 'MinIO / S3 Object Storage',
            role: 'Persistent object storage for uploaded study documents, avatars, and media attachments (`boto3`).',
          },
        ],
      },
      engineeringHighlights: [
        {
          title: 'Asynchronous Backend Architecture (Async SQLAlchemy 2.0)',
          detail:
            'Built on `sqlalchemy[asyncio]` with `asyncpg` (and `aiosqlite` for standalone local development), with schema evolution managed strictly through Alembic migrations.',
        },
        {
          title: 'Multi-Format Document Ingestion & Storage Abstraction',
          detail:
            'End-to-end parsing pipeline for PDF, DOCX, PPTX, and TXT enforcing upload size/type validation (`upload_limits.py`) and abstracting storage providers (`storage.py` supporting Local and S3/MinIO).',
        },
        {
          title: 'Large-Scale Higher-Education Dataset Integration',
          detail:
            'Automated seeding of 426 institutions and 6,783 admission programs via Alembic migrations, supporting fast accent-insensitive search even when offline.',
        },
        {
          title: 'Security, Argon2 Authentication & Observability',
          detail:
            'JWT session authentication (`pyjwt`), Argon2 password hashing (`pwdlib[argon2]`), structured logging (`structlog`), rate limiting (`slowapi`), and automated secret scanning (`security-secret-scan.mjs`).',
        },
        {
          title: 'Automated Testing & CI Quality Gates',
          detail:
            'Comprehensive test and quality suites across Backend (`pytest`, `pytest-asyncio`, `pytest-cov`, `ruff`, `mypy --strict`) and Frontend (`vitest`, `@testing-library/react`, `playwright`, `eslint`, `tsc -b`).',
        },
      ],
      techStackTable: [
        {
          category: 'Backend',
          technology: 'Python, FastAPI, Uvicorn, Pydantic',
          versionOrDetail: 'Python 3.12+, FastAPI >=0.115, Uvicorn >=0.34, Pydantic >=2.10',
        },
        {
          category: 'Frontend',
          technology: 'React, TypeScript, Vite, React Router',
          versionOrDetail: 'React 18.3.1, TypeScript ~5.6.2, Vite 6.0.5, React Router 7.18.4',
        },
        {
          category: 'Database & Vector',
          technology: 'PostgreSQL, pgvector, AsyncPG, SQLAlchemy',
          versionOrDetail: 'SQLAlchemy[asyncio] >=2.0.36, asyncpg >=0.30, pgvector >=0.3.6',
        },
        {
          category: 'Database Migration',
          technology: 'Alembic',
          versionOrDetail: 'Alembic >=1.14',
        },
        {
          category: 'Queue & Cache',
          technology: 'Redis, Celery',
          versionOrDetail: 'Redis >=5.2, Celery[redis] >=5.4',
        },
        {
          category: 'AI & Document Parsing',
          technology: 'Gemini API / OpenAI-compatible, pypdf, python-docx, python-pptx',
          versionOrDetail: 'pypdf >=6.19.0, python-docx >=1.1, python-pptx >=1.0, openpyxl >=3.1',
        },
        {
          category: 'Object Storage',
          technology: 'MinIO / AWS S3 (Boto3)',
          versionOrDetail: 'boto3 >=1.35',
        },
        {
          category: 'Security & Logging',
          technology: 'PyJWT, pwdlib (Argon2), SlowAPI, Structlog',
          versionOrDetail: 'pyjwt >=2.15.0, pwdlib[argon2] >=0.2, slowapi >=0.1.9, structlog >=24.4',
        },
        {
          category: 'In-Browser Code & 3D',
          technology: 'CodeMirror 6, Runno WASI, SQL.js, Three.js',
          versionOrDetail: 'codemirror 6.0.2, @runno/wasi 0.10.0, sql.js 1.14.2, three 0.170.0',
        },
        {
          category: 'Testing & Quality',
          technology: 'Pytest, Vitest, Playwright, Ruff, Mypy, ESLint',
          versionOrDetail: 'pytest >=9.0.3, vitest 4.1.11, playwright 1.63.0, ruff >=0.9, mypy >=1.14',
        },
      ],
    },
  },
  {
    id: 'petrotwin',
    number: '03',
    title: 'PetroTwin',
    subtitle: 'Vietnamese Fuel Price Forecasting System',
    description:
      'An end-to-end data pipeline and forecasting system engineered to collect, clean, validate, and model domestic Vietnamese retail fuel price adjustments alongside international Brent crude oil prices and USD/VND exchange rates. (Project currently under active construction).',
    role: 'Data Science & Data Engineering',
    year: '2026',
    statusBadge: 'IN PROGRESS',
    focus: [
      'Data collection (Brent, USD/VND, Domestic Fuel)',
      'Data cleaning & temporal alignment',
      'Data validation & quarantine gates',
      'Feature engineering',
      'Time series forecasting (SARIMAX / XGBoost)',
      'Walk-forward evaluation (MAE / RMSE)',
      'Automated ETL data pipelines',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'MySQL', 'SARIMAX', 'XGBoost'],
    href: 'https://github.com/dmins06/PetroTwin-',
    repoUrl: 'https://github.com/dmins06/PetroTwin-',
    visualType: 'petrotwin',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-science',
    index: '01',
    title: 'Data Science',
    description:
      'Exploratory data analysis, hypothesis validation, feature formulation, and predictive modeling across structured datasets and temporal sequences.',
    skills: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Statistics',
      'Time Series',
      'XGBoost',
    ],
    diagramType: 'timeseries',
  },
  {
    id: 'data-engineering',
    index: '02',
    title: 'Data Engineering',
    description:
      'Designing deterministic ETL/ELT workflows, relational schemas, automated data quality gates, and containerized execution environments.',
    skills: [
      'SQL',
      'MySQL',
      'ETL/ELT',
      'Data Pipelines',
      'Data Quality',
      'Docker',
      'Linux',
      'Cloud',
    ],
    diagramType: 'pipeline',
  },
  {
    id: 'ai-ml',
    index: '03',
    title: 'AI / Machine Learning',
    description:
      'Developing representation learning workflows, natural language processing pipelines, and context-grounded Retrieval-Augmented Generation systems.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'RAG',
      'PyTorch',
    ],
    diagramType: 'neural',
  },
];

export const EDUCATION_ENTRY: TimelineEntry = {
  id: 'uth-degree',
  period: '2024 — PRESENT',
  title: 'B.S. in Data Science and Artificial Intelligence',
  institution: 'University of Transport Ho Chi Minh City (UTH)',
  location: 'Ho Chi Minh City, Vietnam',
  description:
    'Pursuing core theoretical and applied training in computational statistics, algorithmic systems, relational databases, and artificial intelligence.',
  highlights: [
    'Machine Learning & Statistical Pattern Recognition',
    'Database Systems, SQL Architecture & Data Mining',
    'Time Series Analysis & Data Structures and Algorithms',
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'otter-assistant-engineering',
    period: '2026 — IN DEVELOPMENT',
    title: 'AI-Powered Personal Academic Assistant (In Development)',
    institution: 'Otter Assistant',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Developing a centralized academic assistant combining a tool-based Google Gemini AI agent, schedule and assignment management, automated reminders, and Telegram Bot integration.',
    highlights: [
      'Modular FastAPI backend with SQLAlchemy 2.0, MySQL, Redis, and APScheduler',
      'Tool-based AI Agent orchestration with conversation memory and pluggable LLM provider',
      'One-time verification Telegram account linking and verified HTTPS webhook notifications',
    ],
  },
  {
    id: 'ai-platform-engineering',
    period: '2026 — IN DEVELOPMENT',
    title: 'Full-Stack AI & RAG System Development (In Development)',
    institution: 'Nexamin',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Developing end-to-end AI learning tools integrating typed React interfaces, FastAPI async services, PostgreSQL/pgvector databases, and document-grounded LLM retrieval.',
    highlights: [
      'Multi-format document ingestion (PDF, DOCX, PPTX, TXT) and RAG with Emin AI Tutor',
      'Integrated academic dataset covering 426 Vietnamese institutions and 6,783 admission programs',
      'Async FastAPI backend with SQLAlchemy 2.0, PostgreSQL/pgvector, Redis, Celery, and MinIO',
    ],
  },
  {
    id: 'data-pipelines-research',
    period: '2026 — IN PROGRESS',
    title: 'Data Pipelines & Time-Series Forecasting Systems (In Progress)',
    institution: 'PetroTwin',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Building a reproducible data engineering and forecasting pipeline for Vietnamese domestic retail fuel prices using Brent crude oil series, USD/VND exchange rates, and regulatory intervals.',
    highlights: [
      'End-to-end ETL orchestration, data cleaning, and temporal alignment with Python, Pandas, and SQL',
      'Data validation gates and anomaly filtering across historical fuel price adjustments',
      'Time-aware walk-forward forecasting evaluation across baseline, SARIMAX, and XGBoost models',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibm-data-literacy',
    index: '01',
    title: 'Data Literacy',
    issuer: 'IBM SkillsBuild',
    platform: 'Credly',
    issuedDate: '2026',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://www.credly.com/go/1vU9oCAI',
  },
  {
    id: 'ibm-generative-ai',
    index: '02',
    title: 'Generative AI in Action',
    issuer: 'IBM SkillsBuild',
    platform: 'Credly',
    issuedDate: '2026',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://www.credly.com/badges/450fd78f-c282-4217-bdca-d84a91ff963e',
  },
  {
    id: 'google-gemini-student',
    index: '03',
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    platform: 'Accredible',
    issuedDate: '2025 — 2028',
    recipient: 'Le Hoang Duy Minh',
    href: 'https://edu.google.accredible.com/4e20f6cf-4d03-4e45-9460-07f37aa16644#acc.cxAU9p2j',
  },
];
