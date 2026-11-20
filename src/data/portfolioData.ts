export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  year: string;
  focus: string[];
  technologies: string[];
  href: string;
  repoUrl: string;
  visualType: 'petrotwin' | 'nexamin';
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
  avatarUrl: '/avatar.png',
  cvUrl: '/Le_Hoang_Duy_Minh_CV.pdf',
  cvFileName: 'Le_Hoang_Duy_Minh_CV.pdf',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'petrotwin',
    number: '01',
    title: 'PetroTwin',
    subtitle: 'Vietnamese Fuel Price Forecasting System',
    description:
      'An end-to-end data pipeline and forecasting system engineered to collect, clean, validate, and model domestic Vietnamese retail fuel price adjustments alongside macro energy indicators.',
    role: 'Data Science & Data Engineering',
    year: '2026',
    focus: [
      'Data collection',
      'Data cleaning',
      'Data validation',
      'Feature engineering',
      'Time series forecasting',
      'Machine Learning',
      'Data pipelines',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'MySQL', 'SARIMAX', 'XGBoost'],
    href: 'https://github.com/dmins06',
    repoUrl: 'https://github.com/dmins06',
    visualType: 'petrotwin',
  },
  {
    id: 'nexamin',
    number: '02',
    title: 'Nexamin',
    subtitle: 'AI-Powered Learning Platform',
    description:
      'Full-stack AI learning and document-grounded retrieval platform uniting structured backend services, relational data management, and Large Language Model (RAG) workflows.',
    role: 'Full-Stack & AI Engineering',
    year: '2026',
    focus: [
      'Full-stack development',
      'AI integration',
      'Backend engineering',
      'Data management',
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'LLM', 'RAG'],
    href: 'https://github.com/dmins06',
    repoUrl: 'https://github.com/dmins06',
    visualType: 'nexamin',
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
    id: 'data-pipelines-research',
    period: '2026',
    title: 'Data Pipelines & Time-Series Forecasting Systems',
    institution: 'PetroTwin',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Built ingestion, schema validation, and hybrid statistical/gradient-boosted forecasting models for Vietnamese fuel price series.',
    highlights: [
      'End-to-end ETL orchestration with Python, Pandas, and MySQL',
      'Data cleaning, anomaly filtering, and temporal feature engineering',
      'Comparative modeling across SARIMAX and XGBoost architectures',
    ],
  },
  {
    id: 'ai-platform-engineering',
    period: '2026',
    title: 'Full-Stack AI & RAG System Development',
    institution: 'Nexamin',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Engineered end-to-end AI learning tools integrating typed React interfaces, FastAPI services, relational databases, and document-grounded LLM retrieval.',
    highlights: [
      'Document ingestion, chunking, and Retrieval-Augmented Generation (RAG)',
      'Backend API design with FastAPI, TypeScript, and relational storage',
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

