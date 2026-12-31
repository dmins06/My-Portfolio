import {
  CertificateItem,
  CompetitionItem,
  PERSONAL_INFO,
  ProjectItem,
  SkillCategory,
  TimelineEntry,
} from './portfolioData';

export const PERSONAL_INFO_VI = {
  ...PERSONAL_INFO,
  primaryTitle: 'Định hướng Kỹ sư Dữ liệu',
  rotatingTitles: ['Kỹ sư Dữ liệu', 'Khoa học Dữ liệu', 'Kỹ sư AI'] as const,
  role: 'Kỹ thuật Dữ liệu | Trí tuệ Nhân tạo | Phát triển Full-stack',
  headline: 'Xây dựng Pipeline Dữ liệu Tin cậy & Hệ thống Thông minh.',
  introduction:
    'Xây dựng các pipeline dữ liệu tin cậy, quy trình tự động hóa và ứng dụng thông minh.',
  aboutParagraphs: [
    'Tôi là sinh viên năm ba ngành Khoa học Dữ liệu và Trí tuệ Nhân tạo tại Trường Đại học Giao thông Vận tải TP.HCM (UTH), với định hướng nghề nghiệp trọng tâm là Kỹ thuật Dữ liệu (Data Engineering).',
    'Thông qua việc dẫn dắt các dự án hợp tác như PetroTwin (P01), Drone Analytics (P05) và Resuvo (P04), tôi đã tích lũy kinh nghiệm thực tiễn trong thiết kế pipeline ETL tự động, kiểm định lược đồ và cách ly dữ liệu lỗi (quarantine), thiết kế cơ sở dữ liệu quan hệ, tự động hóa luồng dữ liệu bằng GitHub Actions và phát triển ứng dụng AI full-stack.',
    'Mục tiêu của tôi là xây dựng các hệ thống dữ liệu ổn định, có khả năng tái lập và quy trình tự động hóa phục vụ phân tích, dự báo và các sản phẩm ứng dụng AI.',
  ],
  location: 'TP. Hồ Chí Minh, Việt Nam',
  university: 'Đại học Giao thông Vận tải TP.HCM (UTH)',
  major: 'Khoa học Dữ liệu và Trí tuệ Nhân tạo',
  academicLevel: 'Sinh viên năm 3',
  availability: 'Sẵn sàng cho vị trí Thực tập sinh Data Engineer & Dự án',
};

export const PROJECTS_VI: ProjectItem[] = [
  {
    id: 'petrotwin',
    projectCode: 'P01',
    number: '01',
    title: 'PetroTwin',
    subtitle: 'Nền tảng Kỹ thuật Dữ liệu Tự động & Dự báo Giá Xăng Dầu',
    description:
      'Dự án trọng điểm về kỹ thuật dữ liệu và dự báo giá xăng dầu bán lẻ Việt Nam, tích hợp bộ thu thập tự động (xăng dầu COMECO, dầu thô Brent, tỷ giá USD/VND), phát hiện thay đổi theo dấu vân tay nội dung, cổng kiểm định & cách ly lỗi, lưu trữ MySQL / TiDB Cloud và mô hình dự báo SARIMAX + XGBoost có phiên bản.',
    role: 'Trưởng nhóm | Phụ trách Kỹ thuật Dữ liệu',
    category: 'Kỹ thuật Dữ liệu · Tự động hóa Dữ liệu',
    year: '2026',
    status: 'completed',
    statusBadge: 'HOÀN THÀNH',
    featured: true,
    focus: [
      'Thu thập dữ liệu hướng sự kiện (Collectors)',
      'Làm sạch, chuẩn hóa & cổng cách ly Quarantine',
      'Thiết kế lược đồ & Migration MySQL / TiDB Cloud',
      'Tự động hóa lịch chạy & Dispatch bằng GitHub Actions',
      'Dự báo SARIMAX, XGBoost, Kịch bản BOG & SHAP',
      'Giám sát & đối soát sai số dự báo thực tế',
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
      slogan: 'Thu thập dữ liệu thị trường xăng dầu tự động, kiểm định chặt chẽ và dự báo minh bạch.',
      repoBadge: 'dmins06/PetroTwin-',
      verifiedSummary:
        'Đã xác minh trực tiếp trên nhánh main của dmins06/PetroTwin-: 103 commits từ dmins06 cùng 4 thành viên và github-actions[bot], các workflow cập nhật dữ liệu định kỳ & hướng sự kiện đang chạy, 7 kịch bản migration MySQL, backend FastAPI và giao diện Market Terminal Next.js 15.',
      statusNote:
        'Nền tảng cốt lõi và các pipeline cập nhật dữ liệu tự động trên main đã hoàn thành và chạy ổn định (petrotwin-detect.yml & petrotwin-update.yml). Workflow kiểm tra nhánh riêng collector-live-check.yml (giới hạn cho feature/comeco-collector) có lịch sử lỗi ngày 16/11/2026 và kho phụ PetroTwin-Automation-Test không công khai (404).',
      overview: [
        'PetroTwin (P01) là nền tảng kỹ thuật dữ liệu và dự báo chuỗi thời gian theo dõi kỳ điều chỉnh giá xăng dầu bán lẻ trong nước kết hợp giá dầu thô Brent quốc tế và tỷ giá USD/VND.',
        'Được thiết kế để tách bạch rõ dữ liệu quan sát thực tế với dự báo có phiên bản và các kịch bản giả định Quỹ Bình ổn giá (BOG), hệ thống tự động hóa phát hiện thay đổi nguồn, kiểm định ETL, lưu trữ quan hệ trên TiDB Cloud / MySQL và đối soát độ chính xác sau khi giá thực tế công bố.',
      ],
      problem: {
        title: 'Dữ liệu Thị trường Phân mảnh & Tổng hợp Thủ công',
        summary:
          'Việc theo dõi và mô hình hóa các kỳ điều chỉnh giá xăng dầu Việt Nam đòi hỏi đồng bộ nhiều nguồn dữ liệu khác nhau về tần suất và định dạng:',
        points: [
          'Giá bán lẻ trong nước, dầu thô Brent và tỷ giá USD/VND cập nhật theo lịch trình và cấu trúc HTML/API khác nhau.',
          'Ghép tệp CSV thủ công dễ phát sinh thiếu dữ liệu, lệch múi giờ, trùng lặp kỳ điều chỉnh và sai lệch lược đồ.',
          'Các thử nghiệm dự báo thường thiếu truy vết phiên bản mô hình, khó đối soát lại dự đoán cũ khi có giá mới.',
        ],
        conclusion:
          'Một hệ thống dự báo đáng tin cậy cần pipeline ETL tất định, cơ chế cách ly bản ghi lỗi rõ ràng và tự động hóa qua GitHub Actions gắn với cơ sở dữ liệu quan hệ.',
      },
      solution: {
        title: 'Pipeline Thu thập Hướng sự kiện, Cổng Quarantine & MLOps có Phiên bản',
        paragraphs: [
          'PetroTwin tách biệt khâu phát hiện và khâu xử lý nặng: petrotwin-detect.yml chạy theo lịch 30 phút/lần, băm nội dung nguồn qua change_detector.py và chỉ kích hoạt petrotwin-update.yml qua repository_dispatch khi phát hiện dữ liệu mới.',
          'Khi được kích hoạt, pipeline Python chuẩn hóa dữ liệu, đẩy bản ghi bất thường sang quarantine.csv kèm báo cáo quality_report.json, nạp vào TiDB Cloud / MySQL qua 7 migration SQL, cập nhật gói mô hình SARIMAX / XGBoost / BOG & TreeSHAP (petrotwin-m4-v1) và phục vụ qua FastAPI cùng Next.js Market Terminal.',
        ],
      },
      keyFeatures: [
        {
          category: 'Thu thập Tự động & Phát hiện Thay đổi',
          items: [
            'Các module collector chuyên biệt cho giá xăng dầu COMECO, dầu thô Brent và tỷ giá USD/VND (src/petrotwin/collectors/).',
            'Phát hiện thay đổi bằng dấu vân tay nội dung trong change_detector.py kết hợp nhánh trạng thái state/detector.',
            'Điều phối sự kiện (petrotwin-detect.yml -> petrotwin-update.yml) kèm cơ chế khóa chống chạy chồng chéo.',
          ],
        },
        {
          category: 'Làm sạch ETL, Quarantine & Lưu trữ Cơ sở dữ liệu',
          items: [
            'Pipeline hợp nhất (src/petrotwin/data/pipeline.py) tạo fuel_market_panel.csv, quality_report.json và manifest.json.',
            'Tách bản ghi lỗi sang quarantine.csv và kiểm tra độ tươi dữ liệu trước khi công bố.',
            '7 tệp migration SQL tuần tự (001–007) trên MySQL / TiDB Cloud với PyMySQL và SQLAlchemy 2.0.',
          ],
        },
        {
          category: 'Dự báo, Kịch bản BOG & Giải thích Mô hình',
          items: [
            'Gói mô hình có phiên bản (petrotwin-m4-v1) kết hợp SARIMAX, XGBoost, xác suất BOG và mô phỏng kịch bản.',
            'Tối ưu siêu tham số bằng Optuna, kiểm thử walk-forward theo thời gian và giải thích đặc trưng bằng TreeSHAP.',
            'Tự động ghi log dự báo và đối soát sai số độc lập sau mỗi kỳ điều chỉnh (src/petrotwin/monitoring/).',
          ],
        },
        {
          category: 'Dịch vụ FastAPI & Giao diện Next.js Market Terminal',
          items: [
            'Backend FastAPI (backend/app/main.py) triển khai trên Render tương thích Python 3.13.',
            'Dashboard Next.js 15 / React 19 / TypeScript với biểu đồ Market Terminal hỗ trợ pan/zoom, bảng giải thích XAI và đa ngôn ngữ.',
            'Bộ kiểm thử tự động Unit & Integration trên cả Python (Pytest) và Frontend (Vitest).',
          ],
        },
      ],
      architecture: {
        badge: 'ETL HƯỚNG SỰ KIỆN · TIDB/MYSQL · FASTAPI · NEXT.JS 15',
        summary:
          'Pipeline dữ liệu hướng sự kiện kích hoạt qua GitHub Actions, lưu trữ dữ liệu thị trường đã kiểm định và gói mô hình vào TiDB Cloud / MySQL, đồng thời hiển thị qua FastAPI và Next.js trên Vercel.',
        layers: [
          {
            name: 'Bộ phát hiện thay đổi định kỳ',
            role: 'petrotwin-detect.yml kiểm tra mỗi 30 phút bằng dấu vân tay nội dung cho nguồn xăng dầu, Brent và FX.',
          },
          {
            name: 'Pipeline ETL & Cổng Chất lượng',
            role: 'Chuẩn hóa mốc thời gian, ghép bảng thị trường, cách ly bản ghi lỗi và ghi manifest cho từng lần chạy.',
          },
          {
            name: 'Cơ sở dữ liệu MySQL / TiDB Cloud',
            role: '7 migration SQL lưu quan sát thị trường, lịch sử đối soát, log dự báo và metadata kho mô hình.',
          },
          {
            name: 'Động cơ Dự báo & Giám sát',
            role: 'Chạy SARIMAX, XGBoost, xác suất kịch bản BOG và giải thích TreeSHAP theo kiểm thử walk-forward.',
          },
          {
            name: 'FastAPI Backend (/health, forecast)',
            role: 'Nạp gói mô hình petrotwin-m4-v1 đã xác minh và cung cấp API dự báo, kịch bản và đối soát.',
          },
          {
            name: 'Next.js 15 Market Terminal',
            role: 'Triển khai trên Vercel (petro-twin-three.vercel.app) với biểu đồ giá tương tác và bảng giải thích XAI.',
          },
        ],
      },
      responsibilities: [
        'Dẫn dắt nhóm 5 thành viên xuyên suốt các mảng kỹ thuật dữ liệu, mô hình dự báo, backend API và giao diện terminal.',
        'Định nghĩa kiến trúc mã nguồn, hợp đồng dữ liệu, quy trình migration và phân công tiến độ theo cột mốc.',
        'Thiết kế và duy trì các bộ thu thập dữ liệu, kiểm định pipeline ETL, tích hợp TiDB Cloud / MySQL và tự động hóa GitHub Actions.',
      ],
      contributions: [
        'Đóng góp 103 commits trên dmins06/PetroTwin- cho các module collector, tự động hóa workflow, tích hợp MLOps backend và giao diện Market Terminal.',
        'Xây dựng cơ chế phát hiện thay đổi bằng dấu vân tay nội dung (petrotwin-detect.yml -> petrotwin-update.yml) tự động commit dữ liệu và đồng bộ TiDB Cloud.',
        'Triển khai cổng kiểm tra chất lượng, xuất tệp quarantine, giao diện XAI trung thực với mô hình và hoàn thiện tự động hóa E2E qua các PR #33–#36.',
      ],
      engineeringHighlights: [
        {
          title: 'Pipeline GitHub Actions Hướng sự kiện 2 Giai đoạn',
          detail:
            'Workflow nhẹ chạy định kỳ mỗi 30 phút chỉ kích hoạt job cập nhật dữ liệu và đối soát mô hình nặng khi phát hiện mã băm nguồn thay đổi.',
        },
        {
          title: 'Kiến trúc Chất lượng Dữ liệu Ưu tiên Quarantine',
          detail:
            'Bản ghi sai định dạng hoặc ngoài ngưỡng được tách riêng vào quarantine.csv kèm báo cáo quality_report.json thay vì âm thầm lọt vào tập đặc trưng.',
        },
        {
          title: 'Migration SQL & Đối soát Dự báo Độc lập',
          detail:
            '7 kịch bản SQL quản lý dữ liệu thị trường, lịch sử dự báo và metadata đăng ký mô hình bền vững trên TiDB Cloud / MySQL.',
        },
        {
          title: 'Minh bạch Trạng thái Vận hành',
          detail:
            'Tách bạch rõ tự động hóa trên nhánh main đang chạy đạt (petrotwin-detect.yml, petrotwin-update.yml) với workflow kiểm tra thủ công collector-live-check.yml trên nhánh cũ.',
        },
      ],
      techStackTable: [
        {
          category: 'Kỹ thuật Dữ liệu & ETL',
          technology: 'Python, Pandas, NumPy, PyYAML, Pydantic Settings',
          versionOrDetail: 'Python >=3.11 (CI 3.12 / 3.13.15), Pandas >=2.2, NumPy >=1.26',
        },
        {
          category: 'Thu thập & HTTP',
          technology: 'Requests, urllib3, BeautifulSoup4',
          versionOrDetail: 'Collectors cho giá bán lẻ COMECO, dầu thô Brent và tỷ giá USD/VND',
        },
        {
          category: 'Cơ sở dữ liệu & ORM',
          technology: 'TiDB Cloud / MySQL, SQLAlchemy, PyMySQL',
          versionOrDetail: 'SQLAlchemy >=2.0, PyMySQL[rsa] >=1.1, 7 tệp SQL migration',
        },
        {
          category: 'Dự báo & XAI',
          technology: 'Statsmodels (SARIMAX), XGBoost, Scikit-learn, Optuna, SHAP',
          versionOrDetail: 'Gói petrotwin-m4-v1 kèm TreeSHAP và kịch bản BOG',
        },
        {
          category: 'Backend API',
          technology: 'FastAPI, Uvicorn',
          versionOrDetail: 'FastAPI >=0.110, Uvicorn >=0.27 (triển khai Render)',
        },
        {
          category: 'Frontend Terminal',
          technology: 'Next.js, React, TypeScript, Tailwind CSS',
          versionOrDetail: 'Next.js 15.5.29, React 19.0.9, TypeScript ^5.8.2 (Vercel)',
        },
        {
          category: 'CI/CD & Kiểm thử',
          technology: 'GitHub Actions, Pytest, Vitest, Ruff, HTTPX',
          versionOrDetail: 'Cron change detector, repository_dispatch, kiểm thử unit & E2E',
        },
      ],
    },
  },
  {
    id: 'drone-analytics',
    projectCode: 'P05',
    number: '02',
    title: 'Drone Analytics',
    subtitle: 'Kỹ thuật Dữ liệu Truy vết Nguồn gốc & Nghiên cứu Xu hướng UAS Dân sự',
    description:
      'Dự án nghiên cứu và kỹ thuật dữ liệu phân tích xu hướng ứng dụng thiết bị bay không người lái (Drone / UAS) trong giao thông và logistics (2015–2026) trên phạm vi toàn cầu và bối cảnh Việt Nam/Đông Nam Á. Kết hợp pipeline Python ETL 3 tập dữ liệu kiểm định bằng Pandera cùng CI tự động, trong khi giai đoạn thu thập dữ liệu thực và phân tích đang được triển khai.',
    role: 'Trưởng nhóm | Kỹ sư Dữ liệu',
    category: 'Kỹ thuật Dữ liệu · Phân tích Dữ liệu · Nghiên cứu',
    year: '2026',
    status: 'in-development',
    statusBadge: 'ĐANG PHÁT TRIỂN',
    focus: [
      'Kiến trúc ETL 3 tập dữ liệu truy vết nguồn gốc',
      'Chuẩn hóa đơn vị (kg, km, min) & kiểu số nullable',
      'Kiểm định lược đồ Pandera & cách ly dòng lỗi',
      'Cơ chế chặn dữ liệu mẫu lọt vào đầu ra thật',
      'Danh mục nguồn dữ liệu hàng không & thị trường đã xác minh',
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
      slogan: 'Pipeline ETL truy vết nguồn gốc và phương pháp nghiên cứu cho phân tích UAS dân sự.',
      repoBadge: 'dmins06/Drone-Analytics',
      verifiedSummary:
        'Đã xác minh trên dmins06/Drone-Analytics: hạ tầng ETL M1 (src/*.py), lược đồ Pandera, tệp mẫu thu thập, bộ xuất báo cáo chất lượng JSON/Markdown, danh mục nguồn công khai đã kiểm tra (FAA UDDS, FAA Aerospace Forecasts, EASA, ICAO, World Bank) và Python CI chạy đạt ngày 16/12/2026.',
      statusNote:
        'Trạng thái: Đang phát triển. Hạ tầng kỹ thuật M1 (pipeline ETL, kiểm định lược đồ, xuất quarantine, tài liệu và smoke test CI) đã hoàn thiện và chạy đạt. Bước chốt phạm vi câu hỏi nghiên cứu (RQ1–RQ7 PENDING_APPROVAL), thu thập dữ liệu thực của nhóm M2–M4, notebook EDA và trang Streamlit đang tiếp tục triển khai.',
      overview: [
        'Drone Analytics (P05) nghiên cứu xu hướng ứng dụng thiết bị bay không người lái dân sự (UAS) trong vận tải hàng hóa, giám sát giao thông, khảo sát hạ tầng và cứu hộ giai đoạn 2015–2026.',
        'Với vai trò Trưởng nhóm & Kỹ sư Dữ liệu (M1 / Lead Orchestrator), tôi đã xây dựng nền tảng ETL 3 tập dữ liệu và quy chuẩn chất lượng ngay từ đầu để quá trình thu thập của nhóm không trộn lẫn giữa dự án triển khai, thông số kỹ thuật và dự báo thị trường.',
      ],
      problem: {
        title: 'Sai lệch Phương pháp & Dữ liệu Drone Công khai Phân mảnh',
        summary:
          'Các phân tích thứ cấp về ứng dụng drone trong giao thông và logistics thường gặp các lỗi cấu trúc dữ liệu nghiêm trọng:',
        points: [
          'Đánh đồng đơn vị phân tích khi gộp dự án triển khai, mẫu thiết bị, chuyến bay đơn lẻ và quy mô thị trường vào cùng một bảng.',
          'Trộn lẫn thông số lý tưởng của nhà sản xuất với kết quả thực nghiệm có kiểm soát hoặc quan sát thực địa.',
          'Không tách bạch số liệu thị trường lịch sử đã quan sát với các con số dự báo tương lai.',
          'Thiếu trích dẫn nguồn gốc từng dòng và tự ý thay giá trị thiếu (NaN) bằng 0 khi làm sạch thủ công.',
        ],
        conclusion:
          'Phân tích xu hướng đáng tin cậy đòi hỏi tách biệt tập dữ liệu, bắt buộc siêu dữ liệu nguồn gốc, chuẩn hóa đơn vị và kiểm định lược đồ tự động trước khi làm EDA.',
      },
      solution: {
        title: 'Pipeline ETL 3 Tập dữ liệu Truy vết Nguồn gốc & Kiểm định Pandera',
        paragraphs: [
          'Kiến trúc M1 chia dữ liệu thành 3 tập độc lập (applications, performance, market) chạy qua CLI pipeline tất định (src/pipeline.py): Extract -> Quy đổi đơn vị -> Làm sạch -> Gắn nguồn gốc -> Kiểm định Pandera -> Lưu trữ -> Báo cáo QA.',
          'Bản ghi không hợp lệ được tách sang data/interim/rejected_<dataset>.csv kèm cột validation_errors, đầu ra data/processed/ chủ động từ chối dữ liệu mẫu tổng hợp, và dữ liệu thị trường được phân tách rõ lịch sử/dự báo qua cờ is_forecast.',
        ],
      },
      keyFeatures: [
        {
          category: 'Đã triển khai — Pipeline ETL & Kiểm định Lược đồ',
          items: [
            'Pipeline CLI Python theo module (src/ingestion.py, cleaning.py, transformation.py, validation.py, pipeline.py).',
            'Kiểm định lược đồ bằng Pandera (src/schemas.py) tách dữ liệu đạt chuẩn khỏi tệp cách ly rejected_<dataset>.csv.',
            'Tự động chuẩn hóa hậu tố đơn vị hiệu năng về kg, km, min và giữ nguyên kiểu số nullable Int64/float64 không thay NaN bằng 0.',
          ],
        },
        {
          category: 'Đã triển khai — Truy vết, Bảo vệ Đầu ra & Báo cáo QA',
          items: [
            'Bắt buộc siêu dữ liệu nguồn gốc và tách riêng dữ liệu thị trường lịch sử với dự báo (separate_market_forecasts).',
            'Cơ chế chặn dữ liệu mẫu tổng hợp (SYNTH-*) ghi đè vào thư mục data/processed/.',
            'Xuất đồng thời CSV + Parquet (pyarrow) và tự động tạo báo cáo chất lượng JSON/Markdown tại reports/quality/.',
          ],
        },
        {
          category: 'Đã triển khai — Danh mục Nguồn Xác minh & CI Tự động',
          items: [
            'Kiểm tra cổng truy cập các nguồn công khai uy tín (FAA UDDS, FAA Aerospace Forecasts, EASA, ICAO UAS Toolkit, World Bank) trong docs/data_sources.md.',
            'Bộ kiểm thử Pytest đầy đủ cho ingestion, cleaning, validation, transformation, QA pipeline và đối chiếu schema với tài liệu.',
            'GitHub Actions ma trận Python 3.11 & 3.12 chạy Ruff lint, Pytest và smoke test --sample --parquet đạt chuẩn.',
          ],
        },
        {
          category: 'Đang phát triển — Thu thập Dữ liệu, EDA & Dashboard',
          items: [
            'Hoàn tất phê duyệt nội bộ 7 câu hỏi nghiên cứu RQ1–RQ7 (hiện ở trạng thái PENDING_APPROVAL).',
            'Các thành viên M2–M4 thu thập dữ liệu thật vào data/raw/ cho 3 nhánh applications, performance và market.',
            'Phân tích EDA trong notebooks/, xây dựng dashboard Streamlit (pages/) và đánh giá cổng khả thi mô hình hóa sau khi có dữ liệu sạch.',
          ],
        },
      ],
      architecture: {
        badge: 'PYTHON ETL MODULE · PANDERA · PARQUET · PYTHON CI',
        summary:
          'Hệ thống batch ETL 3 nhánh đảm bảo truy vết nguồn gốc, chuẩn hóa đơn vị, kiểm định Pandera, cách ly bản ghi lỗi và xuất báo cáo chất lượng JSON/Markdown.',
        layers: [
          {
            name: 'Nhập liệu & Bảo vệ Dữ liệu mẫu (src/ingestion.py)',
            role: 'Đọc CSV UTF-8 từ data/raw/ hoặc dữ liệu mẫu, đồng thời chặn rò rỉ dữ liệu mẫu vào đầu ra chính thức.',
          },
          {
            name: 'Làm sạch & Chuẩn hóa Đơn vị',
            role: 'Quy đổi đơn vị hiệu năng về kg/km/min, chuẩn hóa mã quốc gia/khu vực và giữ nguyên kiểu số nullable.',
          },
          {
            name: 'Biến đổi & Tách Dự báo Thị trường',
            role: 'Gắn cột truy vết nguồn gốc, kiểm tra trùng khóa chính và tách tập quan sát lịch sử với dự báo.',
          },
          {
            name: 'Kiểm định Pandera & Quarantine',
            role: 'Áp dụng hợp đồng lược đồ trong src/schemas.py và xuất bản ghi vi phạm kèm lý do lỗi sang CSV cách ly.',
          },
          {
            name: 'Lưu trữ Parquet / CSV & Báo cáo QA',
            role: 'Xuất bảng sạch (CSV/Parquet) và sinh báo cáo quality_report (.json / .md) tự động.',
          },
          {
            name: 'Tầng EDA & Streamlit (Đang chuẩn bị)',
            role: 'Thư mục notebooks/ và pages/ đã cấu hình sẵn Plotly và Streamlit chờ dữ liệu thu thập hoàn tất.',
          },
        ],
      },
      responsibilities: [
        'Đảm nhận vai trò Trưởng nhóm (M1) & Lead Orchestrator điều phối nhóm nghiên cứu qua 7 bước vòng đời Khoa học Dữ liệu.',
        'Đề xuất khung phạm vi nghiên cứu (RQ1–RQ7), tiêu chí chọn lọc/loại trừ, cổng kiểm định khả thi mô hình và tài liệu bàn giao nhóm.',
        'Thiết kế và lập trình toàn bộ hạ tầng kỹ thuật dữ liệu M1, lược đồ kiểm định, bộ test và GitHub Actions CI trước khi thu thập dữ liệu thực.',
      ],
      contributions: [
        'Xây dựng các module ETL lõi (ingestion.py, cleaning.py, transformation.py, validation.py, quality_report.py, pipeline.py) bằng Python.',
        'Soạn thảo lược đồ Pandera, mẫu CSV thu thập, bộ dữ liệu smoke test và danh mục nguồn dữ liệu đã xác minh (docs/data_sources.md).',
        'Thiết lập 4 bộ kiểm thử Pytest (bao gồm kiểm tra nhất quán giữa schema và từ điển dữ liệu) cùng GitHub Actions CI chạy đạt trên Python 3.11 & 3.12.',
        'Đang thực hiện: Chốt phê duyệt RQ1–RQ7 cùng nhóm, kiểm định QA dữ liệu thô do M2–M4 nộp và hỗ trợ tích hợp EDA/Dashboard.',
      ],
      engineeringHighlights: [
        {
          title: 'Nguyên tắc Không Tự ý Biến đổi Giá trị Thiếu',
          detail:
            'Sử dụng kiểu Int64/float64 nullable của pandas thay vì điền 0 cho giá trị khuyết, tránh làm sai lệch chỉ số tải trọng, tầm bay và thị trường.',
        },
        {
          title: 'Cô lập Đầu ra Chính thức Tuyệt đối',
          detail:
            'Pipeline chủ động báo lỗi ValueError nếu chế độ --sample trỏ vào thư mục data/processed/, bảo vệ dữ liệu nghiên cứu chính thức.',
        },
        {
          title: 'Kiểm thử Đồng bộ giữa Schema và Tài liệu',
          detail:
            'Bài test test_schema_doc_consistency.py đảm bảo hợp đồng Pandera trong mã Python luôn khớp với docs/data_dictionary.md.',
        },
        {
          title: 'Theo dõi Tiến độ Hạ tầng và Nghiên cứu Minh bạch',
          detail:
            'TASK_PROGRESS.md phân biệt rõ phần hạ tầng ETL đã hoàn thiện với phần thu thập dữ liệu và phê duyệt nghiên cứu còn đang chờ.',
        },
      ],
      techStackTable: [
        {
          category: 'ETL Lõi & Kiểu dữ liệu',
          technology: 'Python, Pandas, NumPy, PyArrow',
          versionOrDetail: 'Python 3.11+ (CI 3.11 & 3.12), Pandas >=2.2.0, NumPy >=1.26.0, PyArrow >=15.0.0',
        },
        {
          category: 'Lược đồ & Chất lượng',
          technology: 'Pandera',
          versionOrDetail: 'Pandera >=0.20.0 kiểm định schema & xuất lỗi quarantine',
        },
        {
          category: 'Nhập liệu & Cấu hình',
          technology: 'Requests, python-dotenv',
          versionOrDetail: 'requests >=2.31.0, python-dotenv >=1.0.0',
        },
        {
          category: 'Trực quan hóa (Đã chuẩn bị)',
          technology: 'Plotly, Streamlit, Jupyter',
          versionOrDetail: 'plotly >=5.20.0, streamlit >=1.35.0, jupyter >=1.0.0',
        },
        {
          category: 'Kiểm thử, Lint & CI',
          technology: 'Pytest, pytest-cov, Ruff, GitHub Actions',
          versionOrDetail: 'pytest >=8.0.0, ruff >=0.4.0; Python CI đạt trên 3.11 & 3.12',
        },
      ],
    },
  },
  {
    id: 'resuvo',
    projectCode: 'P04',
    number: '03',
    title: 'Resuvo',
    subtitle: 'Nền tảng Đánh giá & Tối ưu CV theo Tiêu chí ATS bằng AI',
    description:
      'Nền tảng full-stack & AI đã hoàn thiện của nhóm 6 thành viên, hỗ trợ ứng viên đánh giá mức độ tương thích ATS và so khớp CV với mô tả công việc (JD). Hỗ trợ bóc tách PDF/DOCX, Quick Scan & Deep Scan, chấm điểm thích ứng theo 5 cấp bậc (Intern đến Senior), chuẩn hóa kỹ năng theo dữ liệu mở ESCO, gợi ý AI bằng Gemini kèm cơ chế dự phòng theo luật, lịch sử phân tích và cấu hình trọng số quản trị.',
    role: 'Trưởng nhóm | Lập trình Full-stack | Kỹ sư Tích hợp AI',
    category: 'Trí tuệ Nhân tạo · Phát triển Full-stack',
    year: '2026',
    status: 'completed',
    statusBadge: 'HOÀN THÀNH',
    focus: [
      'Kiến trúc Modular Monolith React 19 + FastAPI',
      'Bóc tách PDF/DOCX & Phát hiện file scan / Prompt Injection',
      'Quick Scan & Deep Scan (TF-IDF + Đối khớp từ khóa)',
      'Chấm điểm thích ứng 5 cấp bậc (Intern đến Senior)',
      'Gợi ý Gemini API có ẩn danh PII + Dự phòng theo luật',
      'Chuẩn hóa kỹ năng ESCO & Pipeline CI 5 cổng kiểm định',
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
      slogan: 'Đánh giá CV. Hiểu rõ điểm thiếu sót. Cải thiện dựa trên bằng chứng.',
      repoBadge: 'dmins06/Resuvo',
      verifiedSummary:
        'Đã xác minh trên dmins06/Resuvo: hoàn thành giao nộp Wave 5 trên backend/app (FastAPI, SQLAlchemy 2.0, chấm điểm thích ứng, dữ liệu mở ESCO, GeminiProvider), 13 bảng SQL (001_initial_schema.sql & 002_rls_policies.sql), frontend React 19 + TypeScript, 13 sơ đồ Mermaid và Resuvo CI chạy đạt.',
      statusNote:
        'Trạng thái: Đã hoàn thành (Wave 5 Final Delivery). Chuỗi 5 job GitHub Actions Resuvo CI (Ruff lint, Pytest offline, kiểm định sơ đồ, đối khớp SQL/ORM/ERD và kiểm tra lệch hợp đồng OpenAPI) đã chạy đạt ngày 18/12/2026.',
      overview: [
        'Resuvo (P04) là hệ thống thông tin đánh giá và tối ưu CV dành cho ứng viên, được phát triển bởi nhóm 6 thành viên trong môn Phân tích và Thiết kế Hệ thống Thông tin tại Trường Đại học Giao thông Vận tải TP.HCM (UTH).',
        'Hướng đến phản hồi minh bạch có dẫn chứng thay vì chấm điểm hộp đen, Resuvo phân tích tệp PDF/DOCX, đối chiếu kỹ năng chuẩn ESCO, chấm điểm theo 5 cấp bậc nghề nghiệp, lưu lịch sử phiên bản CV và bổ sung gợi ý cải thiện từ Gemini sau khi ẩn danh thông tin cá nhân (PII).',
      ],
      problem: {
        title: 'Phản hồi CV Thiếu Minh bạch & Tiêu chí ATS Cứng nhắc',
        summary:
          'Sinh viên và ứng viên mới ra trường thường gặp nhiều hạn chế khi tối ưu CV cho các vị trí kỹ thuật:',
        points: [
          'Các công cụ kiểm tra CV phổ thông áp dụng cùng một thang đo cho cả Intern lẫn Senior mà không điều chỉnh trọng số kinh nghiệm hay kỹ năng.',
          'Ứng viên khó biết chính xác tiêu chí ATS, từ khóa hay định lượng nào đang làm giảm điểm tương thích.',
          'Gửi trực tiếp thông tin cá nhân nhạy cảm vào prompt LLM tiềm ẩn rủi ro bảo mật dữ liệu (PII).',
          'Quá trình chỉnh sửa CV qua nhiều phiên bản thiếu hệ thống lưu vết và so sánh lịch sử đánh giá.',
        ],
        conclusion:
          'Ứng viên cần một nền tảng minh bạch, thích ứng theo cấp bậc nghề nghiệp, kết hợp phân tích tất định, dữ liệu kỹ năng mở và hướng dẫn AI an toàn.',
      },
      solution: {
        title: 'Modular Monolith Chấm điểm Thích ứng với ESCO & Gemini AI',
        paragraphs: [
          'Resuvo kết hợp backend FastAPI dạng modular monolith (/api/v1) cùng tầng lưu trữ SQLAlchemy 2.0 (13 bảng hỗ trợ PostgreSQL RLS và SQLite cục bộ) với ứng dụng web React 19 + TypeScript + Vite.',
          'CV được trích xuất từ PDF/DOCX kèm cảnh báo tệp scan và cờ phát hiện prompt injection, đi qua AnalysisStateMachine hỗ trợ Quick Scan và Deep Scan, chuẩn hóa kỹ năng qua API ESCO (có cache DB và fixture offline) và gọi GeminiProvider đã ẩn danh PII với bộ dự phòng RuleBasedRecommendationProvider.',
        ],
      },
      keyFeatures: [
        {
          category: 'Bóc tách CV, Quản lý Phiên bản & Kiểm tra An toàn',
          items: [
            'Hỗ trợ tải và trích xuất PDF (pypdf, PyMuPDF) và DOCX (python-docx) kèm băm tệp và quản lý nhiều phiên bản CV.',
            'Phát hiện PDF dạng ảnh scan (<30 ký tự trích xuất được) để cảnh báo sớm và gắn cờ văn bản nghi ngờ prompt injection.',
            'Trừu tượng hóa lưu trữ hỗ trợ cả hệ thống tệp cục bộ lẫn Supabase/S3.',
          ],
        },
        {
          category: 'Quick Scan, Deep Scan & Chấm điểm Thích ứng 5 Cấp bậc',
          items: [
            'Quick Scan: Đánh giá 7 tiêu chí độc lập (tương thích ATS, cấu trúc, độ đầy đủ, khả năng đọc, kỹ năng, kinh nghiệm, chất lượng nội dung) không cần JD.',
            'Deep Scan: So khớp CV với JD qua từ khóa, kỹ năng chuẩn hóa ESCO, độ tương đồng cosine TF-IDF (scikit-learn) và bằng cấp.',
            'Chiến lược chấm điểm điều chỉnh kỳ vọng kỹ năng và số năm kinh nghiệm theo 5 cấp: Intern, Fresher, Junior, Middle và Senior.',
          ],
        },
        {
          category: 'Tích hợp Gemini AI & Dữ liệu Mở ESCO',
          items: [
            'GeminiProvider (generativelanguage.googleapis.com) ép cấu trúc JSON nghiêm ngặt, ẩn danh PII trước khi gọi AI và tự động chuyển sang RuleBasedRecommendationProvider khi không có API key.',
            'Tích hợp API phân loại kỹ năng nghề nghiệp Châu Âu (ESCO) kèm bộ lọc độ liên quan, cache cơ sở dữ liệu và dữ liệu dự phòng offline.',
          ],
        },
        {
          category: 'Lịch sử Phân tích, Cấu hình Quản trị & Tự động hóa CI',
          items: [
            'Theo dõi lịch sử điểm số qua từng phiên bản CV với biểu đồ Recharts và TanStack Query.',
            'Module Admin quản lý phiên bản hồ sơ trọng số bất biến (khởi tạo qua database/seeds/001_default_scoring_profiles.sql).',
            'Tự động sinh kiểu TypeScript từ OpenAPI, kiểm tra đối khớp SQL/ORM/ERD và quản lý 13 sơ đồ kiến trúc Mermaid.',
          ],
        },
      ],
      architecture: {
        badge: 'MODULAR MONOLITH · FASTAPI · REACT 19 · POSTGRESQL · DOCKER',
        summary:
          'Kiến trúc modular monolith tách biệt rõ router API FastAPI, các module nghiệp vụ (auth, users, resumes, jobs, parsing, open_data, scoring, recommendations, analysis, admin), tầng hạ tầng và giao diện React 19.',
        layers: [
          {
            name: 'Giao diện React 19 + TypeScript',
            role: 'Vite + Tailwind CSS v4 + React Router v7 + TanStack Query + Recharts đồng bộ kiểu trực tiếp từ OpenAPI.',
          },
          {
            name: 'FastAPI /api/v1 Routers',
            role: 'Cung cấp REST API cho xác thực, người dùng, CV, mô tả công việc, máy trạng thái phân tích và quản trị cấu hình.',
          },
          {
            name: 'Bộ Bóc tách & Chấm điểm Thích ứng',
            role: 'Trích xuất văn bản PDF/DOCX, điều khiển trạng thái phân tích, chấm điểm 5 cấp bậc và tính tương đồng TF-IDF.',
          },
          {
            name: 'Tầng Tích hợp AI & ESCO',
            role: 'Giao diện AIProvider linh hoạt (Gemini ẩn danh PII + dự phòng theo luật) và bộ đệm kỹ năng mở ESCO.',
          },
          {
            name: 'Cơ sở dữ liệu PostgreSQL / SQLAlchemy 2.0',
            role: '13 bảng quan hệ tích hợp chính sách bảo mật dòng (RLS) và lưu phiên bản hồ sơ trọng số bất biến.',
          },
          {
            name: 'Docker & GitHub Actions CI 5 Cổng',
            role: 'Triển khai Docker Compose kèm CI kiểm tra Ruff, Pytest, sơ đồ Mermaid/SVG, đối khớp ERD và OpenAPI.',
          },
        ],
      },
      responsibilities: [
        'Đảm nhận vai trò Trưởng nhóm phụ trách lập kế hoạch, phân công nhiệm vụ, quản trị kiến trúc (ADR) và tích hợp hệ thống cho nhóm 6 thành viên.',
        'Điều phối kiến trúc full-stack từ thiết kế cơ sở dữ liệu, hợp đồng REST API, logic chấm điểm thích ứng, tích hợp AI đến giao diện React.',
        'Phụ trách rà soát kiểm toán kỹ thuật cuối kỳ, tự động hóa đối khớp mô hình/sơ đồ và ổn định toàn bộ pipeline CI.',
      ],
      contributions: [
        'Thiết kế cấu trúc modular monolith, 8 tài liệu quyết định kiến trúc (ADR) và quy trình đồng bộ hợp đồng API/OpenAPI.',
        'Tích hợp endpoint FastAPI /api/v1 với PostgreSQL/SQLAlchemy 2.0, bộ gợi ý Gemini có ẩn danh PII và luồng giao diện React 19.',
        'Thực hiện audit kho mã nguồn và hoàn thiện 5 cổng kiểm định CI (lint, Pytest offline, xác thực sơ đồ, đối khớp SQL-ORM-ERD, kiểm tra lệch OpenAPI).',
      ],
      engineeringHighlights: [
        {
          title: 'Tích hợp AI An toàn Quyền riêng tư & Dự phòng Tất định',
          detail:
            'GeminiProvider chạy redact_pii() trước khi dựng prompt và kiểm tra JSON đầu ra chặt chẽ, tự động chuyển về RuleBasedRecommendationProvider khi thiếu cấu hình API.',
        },
        {
          title: 'Kiểm định Tự động Đối khớp Mô hình & Mã nguồn',
          detail:
            'CI tự động kiểm tra sự khớp nhau giữa SQL migration, SQLAlchemy ORM và ERD (verify_schema_erd.py), xác thực 13 sơ đồ Mermaid/SVG và chặn lệch hợp đồng OpenAPI.',
        },
        {
          title: 'Chiến lược Đánh giá Thích ứng 5 Cấp bậc',
          detail:
            'Áp dụng Strategy Pattern tách biệt ngưỡng kỹ năng, số năm kinh nghiệm, động từ hành động và chỉ số định lượng giữa các bậc từ Intern đến Senior.',
        },
        {
          title: 'Kiểm thử Bảo mật & Tính toàn vẹn Kiến trúc',
          detail:
            'Bộ kiểm thử Pytest xác minh phân quyền RBAC, chống prompt injection, chuyển trạng thái AnalysisStateMachine và ranh giới phụ thuộc giữa các module.',
        },
      ],
      techStackTable: [
        {
          category: 'Framework Backend',
          technology: 'Python, FastAPI, Uvicorn, Pydantic v2',
          versionOrDetail: 'Python 3.13, FastAPI 0.115.6, Uvicorn 0.34.0, Pydantic 2.10.4',
        },
        {
          category: 'Frontend',
          technology: 'React, TypeScript, Vite, Tailwind CSS v4',
          versionOrDetail: 'React 19.1.0, TypeScript 5.8.3, Vite 6.3.5, TanStack Query 5.76, Recharts 2.15',
        },
        {
          category: 'Cơ sở dữ liệu & ORM',
          technology: 'PostgreSQL (SQL RLS), SQLite, SQLAlchemy 2.0',
          versionOrDetail: 'SQLAlchemy 2.0.36, 13 bảng lõi & migration phân quyền RLS',
        },
        {
          category: 'Bóc tách Tài liệu & NLP/ML',
          technology: 'PyMuPDF, pypdf, python-docx, Scikit-learn',
          versionOrDetail: 'pymupdf 1.25.1, pypdf >=5.1.0, python-docx 1.1.2, scikit-learn 1.6.1',
        },
        {
          category: 'AI & Dữ liệu Mở',
          technology: 'Google Gemini REST API (HTTPX), ESCO Taxonomy API',
          versionOrDetail: 'httpx 0.28.1, ẩn danh PII, dự phòng theo luật & cache kỹ năng DB',
        },
        {
          category: 'Xác thực, Kiểm thử & CI',
          technology: 'PyJWT, Pytest, Ruff, Docker, GitHub Actions',
          versionOrDetail: 'PyJWT 2.10.1, pytest 8.3.4, ruff 0.9.1, pipeline CI 5 cổng',
        },
      ],
    },
  },
];

export const SKILL_CATEGORIES_VI: SkillCategory[] = [
  {
    id: 'data-engineering-analytics',
    index: '01',
    title: 'Kỹ thuật & Phân tích Dữ liệu',
    description:
      'Trọng tâm chuyên môn chính: thiết kế pipeline ETL/ELT tất định, thu thập dữ liệu hướng sự kiện, kiểm định lược đồ và cách ly lỗi (quarantine), làm sạch dữ liệu, phân tích xu hướng và trực quan hóa.',
    featured: true,
    skills: [
      'Pipeline ETL / ELT',
      'Thu thập & Nhập liệu',
      'Làm sạch & Biến đổi',
      'Kiểm định & Quarantine',
      'Pandera & Pandas',
      'Đồng bộ Chuỗi thời gian',
      'Tự động hóa Quy trình',
      'Phân tích & Trực quan hóa',
    ],
    diagramType: 'pipeline',
  },
  {
    id: 'programming-languages',
    index: '02',
    title: 'Ngôn ngữ Lập trình',
    description:
      'Các ngôn ngữ cốt lõi sử dụng trong pipeline dữ liệu, truy vấn SQL, phát triển API backend và ứng dụng web.',
    skills: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
    diagramType: 'code',
  },
  {
    id: 'databases-storage',
    index: '03',
    title: 'Cơ sở dữ liệu & Lưu trữ',
    description:
      'Thiết kế lược đồ quan hệ, quản lý migration SQL, mô hình hóa dữ liệu và lưu trữ bền vững trên cả cloud và cục bộ.',
    skills: [
      'MySQL',
      'TiDB Cloud',
      'PostgreSQL',
      'SQLite',
      'SQLAlchemy 2.0',
      'Mô hình dữ liệu & Parquet',
    ],
    diagramType: 'database',
  },
  {
    id: 'devops-automation',
    index: '04',
    title: 'DevOps & Tự động hóa',
    description:
      'Tự động hóa luồng cập nhật dữ liệu định kỳ, cổng kiểm định CI, kiểm thử tự động và triển khai ứng dụng container.',
    skills: [
      'Git & GitHub',
      'GitHub Actions CI/CD',
      'Cron & Dispatch Workflow',
      'Pytest & Vitest',
      'Docker & Compose',
      'Triển khai Vercel & Render',
    ],
    diagramType: 'automation',
  },
  {
    id: 'ai-ml',
    index: '05',
    title: 'Trí tuệ Nhân tạo & Học máy',
    description:
      'Ứng dụng mô hình thống kê và học máy, xử lý đặc trưng, đánh giá mô hình và tích hợp API AI vào hệ thống thực tế.',
    skills: [
      'Scikit-learn',
      'XGBoost & SARIMAX',
      'Giải thích SHAP',
      'Đánh giá Mô hình',
      'Tiền xử lý Dữ liệu',
      'Google Gemini API',
    ],
    diagramType: 'ml',
  },
  {
    id: 'fullstack-development',
    index: '06',
    title: 'Phát triển Full-stack',
    description:
      'Xây dựng REST API và giao diện web responsive giúp trực quan hóa pipeline, giám sát dữ liệu và tương tác AI.',
    skills: [
      'FastAPI',
      'Thiết kế REST API',
      'React & Next.js',
      'Tailwind CSS',
      'Đồng bộ OpenAPI',
      'Tích hợp Hệ thống',
    ],
    diagramType: 'fullstack',
  },
  {
    id: 'leadership-collaboration',
    index: '07',
    title: 'Lãnh đạo & Hợp tác Nhóm',
    description:
      'Điều phối các nhóm kỹ thuật và nghiên cứu học thuật từ khâu thiết kế kiến trúc, phân công đến nghiệm thu sản phẩm.',
    skills: [
      'Dẫn dắt Nhóm',
      'Điều phối Kỹ thuật',
      'Phân công Nhiệm vụ',
      'Lập kế hoạch Dự án',
      'Tài liệu Kỹ thuật & ADR',
      'Gỡ lỗi & Kiểm định QA',
    ],
    diagramType: 'leadership',
  },
];

export const EDUCATION_ENTRY_VI: TimelineEntry = {
  id: 'uth-degree',
  period: '2024 — HIỆN TẠI',
  title: 'Cử nhân Khoa học Dữ liệu và Trí tuệ Nhân tạo (Sinh viên năm 3)',
  institution: 'Đại học Giao thông Vận tải TP.HCM (UTH)',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  description:
    'Sinh viên năm ba tập trung vào nền tảng kỹ thuật dữ liệu, hệ quản trị cơ sở dữ liệu quan hệ, phân tích thống kê và học máy ứng dụng.',
  highlights: [
    'Hệ cơ sở dữ liệu, Kiến trúc SQL & Khai phá dữ liệu',
    'Cấu trúc dữ liệu, Giải thuật & Phân tích Thiết kế Hệ thống',
    'Học máy, Phân tích Chuỗi thời gian & Mô hình Thống kê',
  ],
};

export const TIMELINE_ENTRIES_VI: TimelineEntry[] = [
  {
    id: 'petrotwin-leadership',
    period: '2026 — HOÀN THÀNH',
    title: 'Trưởng nhóm & Phụ trách Kỹ thuật Dữ liệu',
    institution: 'PetroTwin (P01)',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    description:
      'Dẫn dắt nhóm 5 thành viên xây dựng nền tảng dữ liệu thị trường xăng dầu tự động, kết hợp thu thập hướng sự kiện trên GitHub Actions, cổng quarantine, lưu trữ TiDB Cloud / MySQL, dịch vụ FastAPI và giao diện Next.js Market Terminal.',
    highlights: [
      'Thiết kế pipeline cron + repository_dispatch 2 giai đoạn cho dữ liệu xăng dầu, Brent và tỷ giá USD/VND',
      'Triển khai kiểm định quarantine, 7 tệp migration SQL và hệ thống đối soát sai số dự báo thực tế',
      'Đóng góp 103 commits điều phối collectors, kiểm định ETL, tích hợp MLOps backend và giao diện',
    ],
  },
  {
    id: 'drone-analytics-leadership',
    period: '2026 — ĐANG PHÁT TRIỂN',
    title: 'Trưởng nhóm & Kỹ sư Dữ liệu',
    institution: 'Drone Analytics (P05)',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    description:
      'Điều phối dự án nghiên cứu và phân tích xu hướng ứng dụng UAS dân sự trong giao thông và logistics (2015–2026), hoàn thiện pipeline ETL truy vết nguồn gốc trước giai đoạn thu thập dữ liệu toàn nhóm.',
    highlights: [
      'Thiết kế kiến trúc ETL 3 tập dữ liệu (applications, performance, market) với kiểm định lược đồ Pandera',
      'Chuẩn hóa đơn vị (kg/km/min), giữ kiểu số nullable, chặn rò rỉ dữ liệu mẫu và xuất Parquet/báo cáo QA',
      'Thiết lập Pytest, Ruff và GitHub Actions CI (Python 3.11 & 3.12); đang điều phối thu thập dữ liệu & EDA',
    ],
  },
  {
    id: 'resuvo-leadership',
    period: '2026 — HOÀN THÀNH',
    title: 'Trưởng nhóm | Lập trình Full-stack | Kỹ sư Tích hợp AI',
    institution: 'Resuvo (P04)',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    description:
      'Dẫn dắt nhóm 6 thành viên hoàn thiện nền tảng đánh giá CV theo chuẩn ATS hỗ trợ bóc tách PDF/DOCX, Quick/Deep Scan, chấm điểm thích ứng 5 cấp bậc, dữ liệu kỹ năng mở ESCO và gợi ý từ Gemini.',
    highlights: [
      'Xây dựng tài liệu ADR modular monolith, 13 bảng PostgreSQL/SQLite và hợp đồng OpenAPI React 19 + FastAPI',
      'Tích hợp gợi ý Gemini API ẩn danh PII kèm cơ chế dự phòng theo luật và so khớp TF-IDF',
      'Thiết lập GitHub Actions CI 5 cổng kiểm tra Ruff, Pytest, sơ đồ Mermaid và đối khớp SQL/ORM/ERD',
    ],
  },
];

export const CERTIFICATES_VI: CertificateItem[] = [
  {
    id: 'openai-ai-foundations',
    index: '01',
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    issuerLogoType: 'openai',
    platform: 'Accredible',
    issuedDate: '16/12/2026',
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
    issuedDate: '16/12/2026',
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

export const COMPETITIONS_VI: CompetitionItem[] = [
  {
    id: 'vnpt-ai-hackathon-2026',
    index: '01',
    name: 'VNPT AI Hackathon 2026',
    organizer: 'VNPT AI',
    track: 'Track 2 — The Builder',
    category: 'AI Agent & Harness Engineering',
    year: '2026',
    role: 'Thí sinh',
    status: 'in-progress',
    statusLabel: 'Đang tham gia',
    description:
      'Phát triển AI Agent Harness hướng tới thực thi tác vụ tự chủ, điều phối LLM thông minh, quản lý ngữ cảnh hiệu quả và vận hành tin cậy trong môi trường thực thi có giới hạn tài nguyên.',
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
