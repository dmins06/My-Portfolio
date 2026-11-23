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
  overview: string[];
  problem: {
    summary: string;
    points: string[];
    conclusion: string;
  };
  solution: string[];
  keyFeatures: CaseStudyFeatureGroup[];
  architecture: {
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
  focus: string[];
  technologies: string[];
  href: string;
  repoUrl: string;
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
      'Trợ lý học tập ứng dụng AI, hỗ trợ sinh viên quản lý lịch học, bài tập và các hoạt động học tập thông qua hội thoại thông minh, nhắc nhở tự động và tích hợp Telegram.',
    role: 'AI Engineering · Full-stack Development',
    year: '2026',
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
      overview: [
        'Otter Assistant là trợ lý học tập cá nhân ứng dụng AI, kết hợp các quy trình quản lý học tập với khả năng tương tác hội thoại thông minh dành cho sinh viên trường Đại học Giao thông Vận tải TP.HCM (UTH).',
        'Hệ thống tập trung dữ liệu lịch học, học phần, bài tập, bộ lập lịch nhắc nhở tự động và tích hợp Telegram Bot vào một nền tảng thống nhất.',
      ],
      problem: {
        summary:
          'Sinh viên đại học thường phải quản lý thông tin học tập phân tán trên nhiều hệ thống khác nhau, bao gồm:',
        points: [
          'Lịch học (cổng thông tin đào tạo / thời khóa biểu học kỳ).',
          'Học phần và thông tin môn học.',
          'Bài tập và hạn nộp trên hệ thống LMS.',
          'Nền tảng học tập và tài liệu môn học.',
          'Nhắc nhở cá nhân và ghi chú hằng ngày.',
        ],
        conclusion:
          'Việc chuyển đổi liên tục giữa các hệ thống khiến quá trình tổ chức, đối chiếu lịch trùng và theo dõi hạn nộp bài tập trở nên kém thuận tiện.',
      },
      solution: [
        'Otter Assistant tập trung toàn bộ quy trình học tập liên quan vào một ứng dụng duy nhất, kết hợp giao diện React 19, dịch vụ backend FastAPI, tương tác hội thoại với AI Agent (Google Gemini) và thông báo tự động qua Telegram.',
      ],
      keyFeatures: [
        {
          category: 'Hội thoại AI & Kiến trúc Agent sử dụng Tool',
          items: [
            'Trợ lý AI sử dụng Google Gemini API thông qua thư viện google-genai.',
            'Kiến trúc Tool-based Agent cho phép AI truy vấn và thao tác trực tiếp trên dữ liệu lịch học, môn học, bài tập và lời nhắc của sinh viên.',
            'Tách biệt logic mô hình qua giao diện LLM Provider (pluggable LLM provider interface).',
            'Quản lý lịch sử hội thoại và ngữ cảnh người dùng (conversation history & memory management).',
          ],
        },
        {
          category: 'Quản lý lịch học, học phần & bài tập',
          items: [
            'Quản lý danh sách môn học, lịch học theo cấu trúc thời khóa biểu UTH và phát hiện xung đột lịch học.',
            'Theo dõi bài tập, trạng thái hoàn thành và thời hạn nộp bài.',
            'Module tích hợp đồng bộ dữ liệu lịch học (Portal integration) và bài tập (LMS integration).',
          ],
        },
        {
          category: 'Nhắc nhở tự động & Lập lịch tác vụ nền',
          items: [
            'Tự động lên lịch nhắc nhở buổi học, hạn nộp bài tập và lời nhắc tùy chỉnh.',
            'Tổng hợp báo cáo học tập theo ngày và theo tuần.',
            'Sử dụng APScheduler kết hợp cơ chế khóa phân tán trên Redis và idempotency để tránh gửi trùng thông báo.',
          ],
        },
        {
          category: 'Tích hợp Telegram Bot & Liên kết tài khoản',
          items: [
            'Liên kết tài khoản sinh viên với Telegram Bot bằng mã xác thực dùng một lần (one-time verification code).',
            'Nhận thông báo nhắc nhở học tập và tương tác hai chiều qua Telegram HTTPS Webhook đã xác thực.',
          ],
        },
      ],
      architecture: {
        summary:
          'Hệ thống được thiết kế theo kiến trúc Modular Monolith, tách biệt rõ các tầng API routes, services, repositories, integrations, AI agent tools và background scheduler.',
        layers: [
          {
            name: 'React 19 + TypeScript Frontend',
            role: 'Giao diện web quản lý lịch học, bài tập, cấu hình kết nối và khung hội thoại với Otter AI Agent (được phục vụ qua Nginx container).',
          },
          {
            name: 'FastAPI Backend',
            role: 'Cung cấp RESTful API (/api/v1) cho xác thực, môn học, lịch học, bài tập, lời nhắc, tích hợp Portal/LMS, Telegram và AI Agent.',
          },
          {
            name: 'AI Agent & LLM Provider Layer',
            role: 'Điều phối hội thoại với Google Gemini API, thực thi các tool nghiệp vụ học tập và quản lý bộ nhớ phiên trò chuyện.',
          },
          {
            name: 'MySQL 8.4 & SQLAlchemy 2.x + Alembic',
            role: 'Lưu trữ quan hệ cho người dùng, học phần, lịch học, bài tập, lịch sử hội thoại, thông báo và thông tin kết nối.',
          },
          {
            name: 'Redis 7',
            role: 'Phục vụ caching, quản lý khóa phân tán (distributed locks) cho worker lập lịch và điều phối trạng thái.',
          },
          {
            name: 'APScheduler Background Worker',
            role: 'Thực thi các tác vụ định kỳ kiểm tra lịch học, hạn bài tập và phát thông báo.',
          },
          {
            name: 'Telegram Bot & External Integrations',
            role: 'Xử lý liên kết tài khoản, gửi thông báo đẩy và nhận tin nhắn qua webhook cùng các client đồng bộ Portal/LMS.',
          },
        ],
      },
      engineeringHighlights: [
        {
          title: 'Thiết kế Backend API & Tổ chức Module dịch vụ',
          detail:
            'Phân tách rõ ràng giữa tầng điều hướng (`api/routes`), kiểm tra dữ liệu (`schemas` với Pydantic v2), xử lý nghiệp vụ (`services`) và truy xuất dữ liệu (`repositories`).',
        },
        {
          title: 'Tích hợp AI Agent & Thực thi Tool',
          detail:
            'Xây dựng hệ thống tool chuyên biệt cho phép Gemini Agent gọi hàm truy vấn thời khóa biểu, bài tập sắp tới và tạo lời nhắc trực tiếp trên dữ liệu đã cô lập theo từng người dùng.',
        },
        {
          title: 'Thiết kế Cơ sở dữ liệu & Migration',
          detail:
            'Sử dụng SQLAlchemy 2.0 ORM cùng Alembic để quản lý lược đồ MySQL (UTF8MB4, chuẩn hóa múi giờ) cho các thực thể `user`, `academic`, `agent`, `connection` và `notification`.',
        },
        {
          title: 'Điều phối Redis & Lập lịch tác vụ nền',
          detail:
            'Kết hợp APScheduler (`scheduler/jobs.py`, `scheduler/locks.py`) với Redis để đảm bảo các tiến trình quét nhắc nhở chạy an toàn, có kiểm soát trùng lặp (idempotency).',
        },
        {
          title: 'Tích hợp API bên ngoài (Telegram, Portal, LMS)',
          detail:
            'Sử dụng HTTPX bất đồng bộ để giao tiếp với Telegram Bot API (kèm cơ chế mã liên kết một lần và xác thực webhook) cùng các bộ parser/session manager cho hệ thống học tập.',
        },
        {
          title: 'Cơ chế Xác thực & Bảo mật ứng dụng',
          detail:
            'Xác thực bằng JWT (`PyJWT`, `bcrypt`), cô lập dữ liệu theo user, mã hóa thông tin tích hợp nhạy cảm bằng Fernet (`cryptography`), ẩn dữ liệu nhạy cảm trong structured logs và giới hạn tần suất (rate limiting).',
        },
        {
          title: 'Đóng gói Container & Hạ tầng triển khai',
          detail:
            'Đóng gói toàn bộ hệ thống bằng Docker và Docker Compose gồm 4 dịch vụ (`mysql:8.4`, `redis:7-alpine`, `backend`, `frontend` Nginx) kèm cấu hình healthcheck đầy đủ.',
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
    id: 'petrotwin',
    number: '02',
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
    number: '03',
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
    id: 'otter-assistant-engineering',
    period: '2026',
    title: 'AI-Powered Personal Academic Assistant',
    institution: 'Otter Assistant',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Developed a centralized academic assistant combining a tool-based Google Gemini AI agent, schedule and assignment management, automated reminders, and Telegram Bot integration.',
    highlights: [
      'Modular FastAPI backend with SQLAlchemy 2.0, MySQL, Redis, and APScheduler',
      'Tool-based AI Agent orchestration with conversation memory and pluggable LLM provider',
      'One-time verification Telegram account linking and verified HTTPS webhook notifications',
    ],
  },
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
