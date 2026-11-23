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
      repoBadge: 'dmins06/OtterAssistant',
      verifiedSummary:
        'Toàn bộ tính năng dưới đây được đối chiếu trực tiếp từ repository dmins06/OtterAssistant (FastAPI routes, SQLAlchemy models, Gemini tool-calling agent, APScheduler jobs, Telegram webhook & Docker Compose).',
      overview: [
        'Otter Assistant là trợ lý học tập cá nhân ứng dụng AI, kết hợp các quy trình quản lý học tập với khả năng tương tác hội thoại thông minh dành cho sinh viên trường Đại học Giao thông Vận tải TP.HCM (UTH).',
        'Hệ thống tập trung dữ liệu lịch học, học phần, bài tập, bộ lập lịch nhắc nhở tự động và tích hợp Telegram Bot vào một nền tảng thống nhất.',
      ],
      problem: {
        title: 'Phân mảnh thông tin học tập của sinh viên',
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
      solution: {
        title: 'Nền tảng học tập tập trung kết hợp AI Agent & Telegram',
        paragraphs: [
          'Otter Assistant tập trung toàn bộ quy trình học tập liên quan vào một ứng dụng duy nhất, kết hợp giao diện React 19, dịch vụ backend FastAPI, tương tác hội thoại với AI Agent (Google Gemini) và thông báo tự động qua Telegram.',
        ],
      },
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
        badge: 'MODULAR MONOLITH · DOCKER COMPOSE',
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
    id: 'nexamin',
    number: '02',
    title: 'Nexamin',
    subtitle: 'AI-Powered Learning Platform & Document-Grounded RAG',
    description:
      'Không gian học tập ứng dụng AI dành cho sinh viên Việt Nam: quản lý môn học, xử lý tài liệu đa định dạng (PDF, DOCX, PPTX, TXT), hỏi gia sư Emin AI có trích dẫn tài liệu (RAG), luyện tập Quiz và kết nối cộng đồng học tập.',
    role: 'Full-Stack & AI Engineering',
    year: '2026',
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
      slogan: 'Không gian học tập tiếng Việt ứng dụng AI có trích dẫn tài liệu.',
      repoBadge: 'dmins06/nexamin',
      verifiedSummary:
        'Toàn bộ thông số và kiến trúc dưới đây được đối chiếu trực tiếp từ repository dmins06/nexamin (FastAPI async backend, PostgreSQL/pgvector, Celery/Redis, MinIO/S3, React 18 + CodeMirror/WASI, Vitest & Pytest).',
      overview: [
        'Nexamin là nền tảng học tập full-stack tiếng Việt dành cho sinh viên đại học, tích hợp quản lý môn học, lưu trữ và phân tích tài liệu, gia sư AI có trích dẫn nguồn (Emin AI), tạo bài kiểm tra (Quiz), lập kế hoạch học tập và mạng xã hội học thuật.',
        'Hệ thống kết hợp cơ sở dữ liệu giáo dục đại học Việt Nam (426 cơ sở tuyển sinh và 6.783 chương trình đào tạo) với quy trình xử lý tài liệu và truy xuất ngữ nghĩa (RAG).',
      ],
      problem: {
        title: 'Hạn chế khi tự học với tài liệu dài và công cụ AI chung chung',
        summary:
          'Khi ôn tập giáo trình và tài liệu chuyên ngành, sinh viên thường gặp các rào cản:',
        points: [
          'Tài liệu học tập nằm rải rác ở nhiều định dạng (PDF, DOCX, PPTX, TXT) khó tra cứu chéo.',
          'Các công cụ chatbot AI phổ thông trả lời thiếu căn cứ vào giáo trình thực tế của môn học và không có trích dẫn trang/đoạn nguồn.',
          'Thiếu công cụ tự lượng giá mức độ hiểu bài (Quiz, chấm bài tự động, theo dõi độ thành thạo) gắn liền với từng học phần.',
          'Thiếu dữ liệu chuẩn hóa về trường, ngành và khung chương trình đại học tại Việt Nam.',
        ],
        conclusion:
          'Sinh viên cần một không gian học tập tích hợp vừa quản lý được tài liệu môn học, vừa hỗ trợ hỏi đáp AI bám sát tài liệu gốc kèm theo lộ trình ôn tập có kiểm chứng.',
      },
      solution: {
        title: 'Không gian học tập hợp nhất với Document-Grounded RAG (Emin AI)',
        paragraphs: [
          'Nexamin giải quyết bài toán bằng cách kết hợp hệ thống nạp tài liệu đa định dạng (PDF, DOCX, PPTX, TXT), tìm kiếm vector/ngữ nghĩa với PostgreSQL & pgvector, và gia sư Emin AI (hỗ trợ Gemini API / OpenAI-compatible / local mode) ưu tiên trả lời kèm trích dẫn trực tiếp từ tài liệu người dùng đã tải lên.',
        ],
      },
      keyFeatures: [
        {
          category: 'Emin AI Tutor & Document-Grounded RAG',
          items: [
            'Nạp, kiểm tra và bóc tách nội dung từ tệp PDF (`pypdf`), DOCX (`python-docx`), PPTX (`python-pptx`) và TXT, lưu trữ qua Local Storage hoặc S3/MinIO.',
            'Hỏi đáp học thuật với Emin AI sử dụng Gemini API hoặc OpenAI-compatible endpoint, ưu tiên ngữ cảnh từ tài liệu môn học đã tải lên kèm trích dẫn.',
            'Quản lý hạn mức sử dụng AI (`ai_quota.py`) và giới hạn tần suất yêu cầu (`slowapi`).',
          ],
        },
        {
          category: 'Luyện tập Quiz, Chấm bài & Lập kế hoạch học tập',
          items: [
            'Tạo bài tập trắc nghiệm (Quiz), tự động chấm điểm và đánh giá mức độ thành thạo theo từng chủ đề/môn học.',
            'Lịch học theo ngày cho phép thêm, hoàn thành, xóa buổi học và tính toán tiến độ thực tế.',
            'Môi trường thực hành mã nguồn trên trình duyệt tích hợp CodeMirror 6 (C++, Java, JS, Python) và `@runno/wasi` / `sql.js`.',
          ],
        },
        {
          category: 'Dữ liệu học thuật của 426 trường Đại học Việt Nam',
          items: [
            'Tích hợp danh mục chuẩn hóa gồm 426 cơ sở tuyển sinh và snapshot 6.783 chương trình đào tạo từ 303 trường có dữ liệu công khai.',
            'Hỗ trợ tìm kiếm tiếng Việt không dấu và tự động ánh xạ học phần theo ngành học khi đăng ký.',
            '426/426 trường có tài nguyên nhận diện cục bộ (logo chính thức hoặc con dấu mã trường riêng).',
          ],
        },
        {
          category: 'Mạng xã hội học tập & Tương tác thời gian thực',
          items: [
            'Bảng tin học thuật hỗ trợ đăng bài, chia sẻ hình ảnh, phân quyền hiển thị (công khai / bạn bè / riêng tư), thích, bình luận và đăng lại.',
            'Kết bạn, theo dõi trạng thái hoạt động, nhắn tin trực tiếp kèm đính kèm ảnh/tệp và thông báo tin nhắn chưa đọc.',
          ],
        },
      ],
      architecture: {
        badge: 'ASYNC FASTAPI · PGVECTOR · CELERY · REACT 18',
        summary:
          'Nexamin sử dụng kiến trúc bất đồng bộ hoàn toàn ở tầng Backend với FastAPI + SQLAlchemy Async + asyncpg, kết hợp PostgreSQL/pgvector để lưu trữ quan hệ và vector, Celery + Redis cho tác vụ nền và MinIO/S3 cho lưu trữ đối tượng.',
        layers: [
          {
            name: 'React 18 + TypeScript + Vite Frontend',
            role: 'Ứng dụng SPA tích hợp React Router v7, CodeMirror 6, Three.js / React Three Fiber và bộ kiểm thử Vitest + Testing Library.',
          },
          {
            name: 'FastAPI Async Backend (/api/v1)',
            role: 'Tầng API bất đồng bộ phân chia theo domain (`users`, `universities`, `topics`, `quizzes`, `practice`, `social`) kèm kiểm soát rate-limit và upload limits.',
          },
          {
            name: 'Document Ingestion & RAG Pipeline',
            role: 'Xử lý tài liệu PDF/DOCX/PPTX/TXT, phân đoạn văn bản, lập chỉ mục và truy xuất ngữ cảnh phục vụ Emin AI.',
          },
          {
            name: 'PostgreSQL + pgvector & Alembic',
            role: 'Cơ sở dữ liệu chính quản lý thực thể người dùng, trường/ngành, tài liệu, bài quiz, mạng xã hội và vector embeddings.',
          },
          {
            name: 'Redis & Celery Worker',
            role: 'Hàng đợi xử lý tác vụ bất đồng bộ, caching và kiểm soát phiên/hạn mức.',
          },
          {
            name: 'MinIO / S3 Object Storage',
            role: 'Lưu trữ bền vững cho tài liệu học tập tải lên và ảnh đại diện/tệp đính kèm (`boto3`).',
          },
        ],
      },
      engineeringHighlights: [
        {
          title: 'Kiến trúc Backend Bất đồng bộ (Async SQLAlchemy 2.0)',
          detail:
            'Sử dụng `sqlalchemy[asyncio]` kết hợp driver `asyncpg` (và `aiosqlite` cho môi trường dev độc lập), quản lý schema nhất quán bằng Alembic migrations.',
        },
        {
          title: 'Quy trình nạp tài liệu đa định dạng & Kiểm soát an toàn',
          detail:
            'Xây dựng pipeline đọc và chuẩn hóa PDF, DOCX, PPTX, TXT với kiểm tra giới hạn dung lượng (`upload_limits.py`) và trừu tượng hóa tầng lưu trữ (`storage.py` hỗ trợ cả Local và S3/MinIO).',
        },
        {
          title: 'Chuẩn hóa dữ liệu giáo dục Việt Nam quy mô lớn',
          detail:
            'Tự động nạp danh mục 426 trường đại học/cao đẳng và 6.783 ngành tuyển sinh qua Alembic migration, hỗ trợ tìm kiếm tiếng Việt bỏ dấu nhanh ngay cả khi ngoại tuyến.',
        },
        {
          title: 'Bảo mật, Xác thực Argon2 & Quan sát hệ thống',
          detail:
            'Xác thực JWT (`pyjwt`) kết hợp băm mật khẩu Argon2 (`pwdlib[argon2]`), ghi log có cấu trúc bằng `structlog`, giới hạn tốc độ bằng `slowapi` và kịch bản quét rò rỉ secret (`security-secret-scan.mjs`).',
        },
        {
          title: 'Kiểm thử tự động & Cổng chất lượng (Quality Gates)',
          detail:
            'Thiết lập kiểm thử toàn diện trên cả Backend (`pytest`, `pytest-asyncio`, `pytest-cov`, `ruff`, `mypy --strict`) và Frontend (`vitest`, `@testing-library/react`, `playwright`, `eslint`, `tsc -b`).',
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
      'Hệ thống pipeline dữ liệu và dự báo giá xăng dầu bán lẻ tại Việt Nam kết hợp dữ liệu giá dầu Brent quốc tế, tỷ giá USD/VND và chu kỳ điều hành giá trong nước. (Dự án hiện đang trong quá trình hoàn thiện xây dựng).',
    role: 'Data Science & Data Engineering',
    year: '2026',
    statusBadge: 'IN PROGRESS // ĐANG HOÀN THIỆN',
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
    id: 'ai-platform-engineering',
    period: '2026',
    title: 'Full-Stack AI & RAG System Development',
    institution: 'Nexamin',
    location: 'Ho Chi Minh City, Vietnam',
    description:
      'Engineered end-to-end AI learning tools integrating typed React interfaces, FastAPI async services, PostgreSQL/pgvector databases, and document-grounded LLM retrieval.',
    highlights: [
      'Multi-format document ingestion (PDF, DOCX, PPTX, TXT) and RAG with Emin AI Tutor',
      'Integrated academic dataset covering 426 Vietnamese institutions and 6,783 admission programs',
      'Async FastAPI backend with SQLAlchemy 2.0, PostgreSQL/pgvector, Redis, Celery, and MinIO',
    ],
  },
  {
    id: 'data-pipelines-research',
    period: '2026 — IN PROGRESS',
    title: 'Data Pipelines & Time-Series Forecasting Systems (Đang hoàn thiện)',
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
