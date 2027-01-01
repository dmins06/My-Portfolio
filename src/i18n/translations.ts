import { Locale } from './LanguageContext';

export interface UiTranslations {
  nav: {
    work: string;
    stack: string;
    experience: string;
    certificates: string;
    contact: string;
    available: string;
    cv: string;
    downloadCv: string;
    getInTouch: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
    toggleMenu: string;
  };
  preloader: {
    subtitle: string;
    portfolio: string;
  };
  hero: {
    trackPrefix: string;
    headlineLine1: string;
    headlineLine2: string;
    exploreProjects: string;
    aboutMe: string;
    downloadCv: string;
  };
  projects: {
    sectionLabel: string;
    sectionHeading: string;
    flagshipPrefix: string;
    keyCapabilities: string;
    technologies: string;
    projectDetails: string;
    github: string;
    liveDemo: string;
    clickNextCase: string;
  };
  modal: {
    projectDetailsPrefix: string;
    githubRepo: string;
    close: string;
    sourceCodeGithub: string;
    liveApplication: string;
    problemLabel: string;
    solutionLabel: string;
    repoVerification: string;
    featuresLabel: string;
    functionalTracks: string;
    architectureLabel: string;
    benchmarksLabel: string;
    benchmarksQualificationNote: string;
    historicalExperimentsLabel: string;
    responsibilitiesLabel: string;
    roleResponsibilitiesTitle: string;
    verifiedContributionsTitle: string;
    highlightsLabel: string;
    highlightPrefix: string;
    techStackLabel: string;
    tableCategory: string;
    tableTechnologies: string;
    tableSpec: string;
    repositoryLabel: string;
    openOnGithub: string;
  };
  stack: {
    sectionLabel: string;
    sectionHeading: string;
    subLabel: string;
    primaryFocus: string;
    coreSpecialty: string;
  };
  experience: {
    sectionLabel: string;
    sectionHeading: string;
    downloadCvPdf: string;
    aboutMeBadge: string;
    careerPriority: string;
    careerPriorityValue: string;
    secondary: string;
    secondaryValue: string;
    academicLevel: string;
    educationBadge: string;
    keyCoursework: string;
    studentLabel: string;
    majorLabel: string;
    standingLabel: string;
    downloadFullCv: string;
    leadershipBadge: string;
  };
  certificates: {
    sectionLabel: string;
    sectionHeading: string;
    sortedLabel: string;
    issuedTo: string;
    date: string;
    verifyCredential: string;
  };
  github: {
    sectionLabel: string;
    sectionHeading: string;
    loading: string;
    contributionsLastYear: string;
    contributionsSuffix: string;
    less: string;
    more: string;
  };
  competitions: {
    sectionLabel: string;
    tabLabel: string;
    trackLabel: string;
    stageLabel: string;
    projectLabel: string;
    categoryLabel: string;
    roleLabel: string;
    yearLabel: string;
    statusLabel: string;
    technicalFocusLabel: string;
    achievementsLabel: string;
    benchmarksLabel: string;
    viewProjectLabel: string;
    officialLinkLabel: string;
    emptyState: string;
  };
  contact: {
    sectionLabel: string;
    headline: string;
    downloadCv: string;
  };
  footer: {
    tagline: string;
    top: string;
  };
}

export const UI_TEXT: Record<Locale, UiTranslations> = {
  en: {
    nav: {
      work: 'Work',
      stack: 'Stack',
      experience: 'Experience',
      certificates: 'Certificates',
      contact: 'Contact',
      available: 'Available',
      cv: 'CV',
      downloadCv: 'Download CV',
      getInTouch: 'Get in Touch',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      switchLanguage: 'Switch to Vietnamese (VN)',
      toggleMenu: 'Toggle Menu',
    },
    preloader: {
      subtitle: 'DATA ENGINEERING / DATA SCIENCE / AI',
      portfolio: 'PORTFOLIO',
    },
    hero: {
      trackPrefix: 'TRACK //',
      headlineLine1: 'Aspiring Data Engineer.',
      headlineLine2: 'Reliable Pipelines & Applied AI.',
      exploreProjects: 'Explore Projects',
      aboutMe: 'About Me',
      downloadCv: 'Download CV',
    },
    projects: {
      sectionLabel: 'FEATURED PROJECTS',
      sectionHeading: 'Selected Projects.',
      flagshipPrefix: 'PRIMARY FLAGSHIP // DATA ENGINEERING',
      keyCapabilities: 'KEY CAPABILITIES',
      technologies: 'TECHNOLOGIES',
      projectDetails: 'Project Details',
      github: 'GitHub',
      liveDemo: 'Live Demo',
      clickNextCase: 'CLICK SCREEN FOR NEXT CASE →',
    },
    modal: {
      projectDetailsPrefix: 'PROJECT DETAILS //',
      githubRepo: 'GitHub Repository',
      close: 'Close',
      sourceCodeGithub: 'Source Code (GitHub)',
      liveApplication: 'Live Application',
      problemLabel: '01 // THE PROBLEM',
      solutionLabel: '02 // ENGINEERING SOLUTION',
      repoVerification: 'REPOSITORY VERIFICATION',
      featuresLabel: '03 // VERIFIED FEATURES & MODULES',
      functionalTracks: 'FUNCTIONAL TRACKS',
      architectureLabel: '04 // SYSTEM ARCHITECTURE & DATA FLOW',
      benchmarksLabel: 'VERIFIED BENCHMARKS & EVALUATION',
      benchmarksQualificationNote: 'Evaluations are strictly categorized by verification scope.',
      historicalExperimentsLabel: 'HISTORICAL EXPERIMENTS (ARCHIVED / RETIRED)',
      responsibilitiesLabel: '05 // MY RESPONSIBILITIES & CONTRIBUTIONS',
      roleResponsibilitiesTitle: 'Role & Leadership Responsibilities',
      verifiedContributionsTitle: 'Verified Technical Contributions',
      highlightsLabel: '06 // ENGINEERING HIGHLIGHTS',
      highlightPrefix: 'HIGHLIGHT //',
      techStackLabel: '07 // VERIFIED TECHNOLOGY STACK',
      tableCategory: 'Category',
      tableTechnologies: 'Technologies',
      tableSpec: 'Verified Version / Specification',
      repositoryLabel: 'REPOSITORY:',
      openOnGithub: 'Open on GitHub',
    },
    stack: {
      sectionLabel: 'TECHNICAL SKILLS',
      sectionHeading: 'Technical Stack.',
      subLabel: 'DATA ENGINEERING FIRST',
      primaryFocus: 'PRIMARY FOCUS',
      coreSpecialty: 'CORE SPECIALTY',
    },
    experience: {
      sectionLabel: 'ABOUT & EXPERIENCE',
      sectionHeading: 'About Me & Leadership.',
      downloadCvPdf: 'Download CV (PDF)',
      aboutMeBadge: 'ABOUT ME',
      careerPriority: 'CAREER PRIORITY',
      careerPriorityValue: 'Data Engineer',
      secondary: 'SECONDARY',
      secondaryValue: 'Data Scientist & AI Engineer',
      academicLevel: 'ACADEMIC LEVEL',
      educationBadge: 'EDUCATION',
      keyCoursework: 'KEY COURSEWORK',
      studentLabel: 'STUDENT',
      majorLabel: 'MAJOR',
      standingLabel: 'STANDING',
      downloadFullCv: 'Download Full CV',
      leadershipBadge: 'LEADERSHIP & PROJECT EXPERIENCE',
    },
    certificates: {
      sectionLabel: 'CERTIFICATIONS',
      sectionHeading: 'Verified Certifications.',
      sortedLabel: 'SORTED NEWEST FIRST',
      issuedTo: 'ISSUED TO',
      date: 'DATE',
      verifyCredential: 'Verify Credential',
    },
    github: {
      sectionLabel: 'GITHUB ACTIVITY',
      sectionHeading: 'GitHub Activity.',
      loading: 'Loading GitHub contributions...',
      contributionsLastYear: 'contributions in the last year',
      contributionsSuffix: 'contributions',
      less: 'Less',
      more: 'More',
    },
    competitions: {
      sectionLabel: 'COMPETITIONS & HACKATHONS',
      tabLabel: '04 / Competitions & Hackathons',
      trackLabel: 'TRACK',
      stageLabel: 'STAGE',
      projectLabel: 'PROJECT',
      categoryLabel: 'CATEGORY',
      roleLabel: 'ROLE',
      yearLabel: 'YEAR',
      statusLabel: 'STATUS',
      technicalFocusLabel: 'TECHNICAL FOCUS',
      achievementsLabel: 'ACHIEVEMENTS',
      benchmarksLabel: 'VERIFIED DEV BENCHMARKS',
      viewProjectLabel: 'View Project',
      officialLinkLabel: 'Official Competition',
      emptyState: 'No competition entries yet.',
    },
    contact: {
      sectionLabel: 'CONTACT',
      headline: "Hiring a Data Engineering Intern? Let's connect.",
      downloadCv: 'Download CV',
    },
    footer: {
      tagline: 'Engineer. Automate. Analyze.',
      top: 'Top',
    },
  },
  vi: {
    nav: {
      work: 'Dự án',
      stack: 'Kỹ năng',
      experience: 'Giới thiệu',
      certificates: 'Chứng chỉ',
      contact: 'Liên hệ',
      available: 'Sẵn sàng',
      cv: 'CV',
      downloadCv: 'Tải CV',
      getInTouch: 'Liên hệ ngay',
      switchToLight: 'Chuyển sang giao diện sáng',
      switchToDark: 'Chuyển sang giao diện tối',
      switchLanguage: 'Switch to English (EN)',
      toggleMenu: 'Mở menu',
    },
    preloader: {
      subtitle: 'KỸ THUẬT DỮ LIỆU / KHOA HỌC DỮ LIỆU / AI',
      portfolio: 'HỒ SƠ NĂNG LỰC',
    },
    hero: {
      trackPrefix: 'ĐỊNH HƯỚNG //',
      headlineLine1: 'Định hướng Kỹ sư Dữ liệu.',
      headlineLine2: 'Pipeline Tin cậy & AI Ứng dụng.',
      exploreProjects: 'Xem dự án',
      aboutMe: 'Về tôi',
      downloadCv: 'Tải CV',
    },
    projects: {
      sectionLabel: 'DỰ ÁN TIÊU BIỂU',
      sectionHeading: 'Dự án Nổi bật.',
      flagshipPrefix: 'DỰ ÁN TRỌNG ĐIỂM // KỸ THUẬT DỮ LIỆU',
      keyCapabilities: 'NĂNG LỰC CHÍNH',
      technologies: 'CÔNG NGHỆ SỬ DỤNG',
      projectDetails: 'Chi tiết dự án',
      github: 'GitHub',
      liveDemo: 'Xem Demo',
      clickNextCase: 'NHẤN MÀN HÌNH ĐỂ XEM DỰ ÁN TIẾP THEO →',
    },
    modal: {
      projectDetailsPrefix: 'CHI TIẾT DỰ ÁN //',
      githubRepo: 'Mã nguồn GitHub',
      close: 'Đóng',
      sourceCodeGithub: 'Mã nguồn (GitHub)',
      liveApplication: 'Ứng dụng trực tuyến',
      problemLabel: '01 // BÀI TOÁN ĐẶT RA',
      solutionLabel: '02 // GIẢI PHÁP KỸ THUẬT',
      repoVerification: 'XÁC MINH MÃ NGUỒN',
      featuresLabel: '03 // TÍNH NĂNG & MODULE ĐÃ XÁC MINH',
      functionalTracks: 'NHÓM CHỨC NĂNG',
      architectureLabel: '04 // KIẾN TRÚC HỆ THỐNG & LUỒNG DỮ LIỆU',
      benchmarksLabel: 'KẾT QUẢ BENCHMARK & ĐÁNH GIÁ XÁC MINH',
      benchmarksQualificationNote: 'Mọi kết quả được phân loại rõ theo phạm vi kiểm định.',
      historicalExperimentsLabel: 'THỬ NGHIỆM LỊCH SỬ (ĐÃ LƯU TRỮ / NGỪNG SỬ DỤNG)',
      responsibilitiesLabel: '05 // VAI TRÒ & ĐÓNG GÓP CỦA TÔI',
      roleResponsibilitiesTitle: 'Trách nhiệm & Điều phối nhóm',
      verifiedContributionsTitle: 'Đóng góp kỹ thuật đã xác minh',
      highlightsLabel: '06 // ĐIỂM NHẤN KỸ THUẬT',
      highlightPrefix: 'ĐIỂM NHẤN //',
      techStackLabel: '07 // CÔNG NGHỆ & PHIÊN BẢN XÁC MINH',
      tableCategory: 'Danh mục',
      tableTechnologies: 'Công nghệ',
      tableSpec: 'Phiên bản / Chi tiết xác minh',
      repositoryLabel: 'KHO MÃ NGUỒN:',
      openOnGithub: 'Mở trên GitHub',
    },
    stack: {
      sectionLabel: 'KỸ NĂNG KỸ THUẬT',
      sectionHeading: 'Năng lực Công nghệ.',
      subLabel: 'ƯU TIÊN KỸ THUẬT DỮ LIỆU',
      primaryFocus: 'TRỌNG TÂM CHÍNH',
      coreSpecialty: 'CHUYÊN MÔN CỐT LÕI',
    },
    experience: {
      sectionLabel: 'GIỚI THIỆU & KINH NGHIỆM',
      sectionHeading: 'Về tôi & Dẫn dắt dự án.',
      downloadCvPdf: 'Tải CV (PDF)',
      aboutMeBadge: 'VỀ TÔI',
      careerPriority: 'ƯU TIÊN NGHỀ NGHIỆP',
      careerPriorityValue: 'Kỹ sư Dữ liệu (Data Engineer)',
      secondary: 'BỔ TRỢ',
      secondaryValue: 'Khoa học Dữ liệu & Kỹ sư AI',
      academicLevel: 'TRÌNH ĐỘ HIỆN TẠI',
      educationBadge: 'HỌC VẤN',
      keyCoursework: 'MÔN HỌC TRỌNG TÂM',
      studentLabel: 'SINH VIÊN',
      majorLabel: 'CHUYÊN NGÀNH',
      standingLabel: 'NIÊN KHÓA',
      downloadFullCv: 'Tải bản CV đầy đủ',
      leadershipBadge: 'KINH NGHIỆM DỰ ÁN & LÃNH ĐẠO',
    },
    certificates: {
      sectionLabel: 'CHỨNG CHỈ',
      sectionHeading: 'Chứng chỉ Đã xác minh.',
      sortedLabel: 'MỚI NHẤT TRƯỚC',
      issuedTo: 'CẤP CHO',
      date: 'NGÀY CẤP',
      verifyCredential: 'Xác minh chứng chỉ',
    },
    github: {
      sectionLabel: 'HOẠT ĐỘNG GITHUB',
      sectionHeading: 'Hoạt động GitHub.',
      loading: 'Đang tải đóng góp GitHub...',
      contributionsLastYear: 'đóng góp trong năm qua',
      contributionsSuffix: 'đóng góp',
      less: 'Ít',
      more: 'Nhiều',
    },
    competitions: {
      sectionLabel: 'CUỘC THI & HACKATHON',
      tabLabel: '04 / Cuộc thi & Hackathon',
      trackLabel: 'HẠNG MỤC',
      stageLabel: 'VÒNG THI',
      projectLabel: 'DỰ ÁN',
      categoryLabel: 'LĨNH VỰC',
      roleLabel: 'VAI TRÒ',
      yearLabel: 'NĂM',
      statusLabel: 'TRẠNG THÁI',
      technicalFocusLabel: 'TRỌNG TÂM KỸ THUẬT',
      achievementsLabel: 'THÀNH TÍCH',
      benchmarksLabel: 'BENCHMARK PHÁT TRIỂN ĐÃ XÁC MINH',
      viewProjectLabel: 'Xem dự án',
      officialLinkLabel: 'Trang cuộc thi',
      emptyState: 'Chưa có thông tin cuộc thi nào.',
    },
    contact: {
      sectionLabel: 'LIÊN HỆ',
      headline: 'Đang tìm Thực tập sinh Data Engineer? Hãy kết nối.',
      downloadCv: 'Tải CV',
    },
    footer: {
      tagline: 'Kỹ thuật. Tự động hóa. Phân tích.',
      top: 'Lên đầu',
    },
  },
};
