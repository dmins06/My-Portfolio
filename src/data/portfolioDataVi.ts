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
  role: 'Kỹ thuật Dữ liệu | Khoa học Dữ liệu | Kỹ thuật AI',
  headline: 'Xây dựng Pipeline Dữ liệu Tin cậy & Hệ thống Thông minh.',
  introduction:
    'Xây dựng các pipeline dữ liệu tin cậy, quy trình tự động hóa và ứng dụng thông minh.',
  aboutParagraphs: [
    'Tôi là sinh viên năm ba ngành Khoa học Dữ liệu và Trí tuệ Nhân tạo tại Trường Đại học Giao thông Vận tải TP.HCM (UTH), với định hướng nghề nghiệp trọng tâm là Kỹ thuật Dữ liệu (Data Engineering).',
    'Thông qua việc dẫn dắt các dự án hợp tác và phát triển các hệ thống ứng dụng AI, tôi đã tích lũy kinh nghiệm thực tiễn về pipeline dữ liệu tự động, cơ sở dữ liệu quan hệ, dự báo chuỗi thời gian, kỹ nghệ phần mềm và phát triển AI Agent Harness.',
    'Mục tiêu của tôi là xây dựng các hệ thống dữ liệu và AI tin cậy, có khả năng mở rộng và tái lập, chuyển hóa các yêu cầu phức tạp thành giải pháp kỹ thuật thực tiễn.',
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
    subtitle: 'Nền tảng Kỹ thuật Dữ liệu Thị trường Xăng dầu & Dự báo Chuỗi thời gian',
    description:
      'Dự án trọng điểm về kỹ thuật dữ liệu và dự báo chuỗi thời gian (V2), hợp nhất pipeline Bronze–Silver–Gold từ 8 nguồn dữ liệu (giá xăng dầu bán lẻ COMECO, dầu thô Brent & WTI từ EIA/FRED, tỷ giá USD/VND từ SBV và dữ liệu thuế xăng dầu lịch sử), 11 migration TiDB Cloud / MySQL, kiến trúc dự báo thuần SARIMAX kết hợp Động cơ Chính sách Thuế theo luật, chuyển giao cold-start cho E10 RON95 và đối soát sai số tự động.',
    role: 'Trưởng nhóm | Phụ trách Kỹ thuật Dữ liệu',
    category: 'Kỹ thuật Dữ liệu · Dự báo Chuỗi thời gian',
    year: '2026',
    status: 'completed',
    statusBadge: 'HOÀN THÀNH',
    featured: true,
    focus: [
      'Pipeline Hợp nhất Bronze–Silver–Gold (8 nguồn)',
      'Thu thập Dầu thô Brent & WTI + Tỷ giá USD/VND',
      'Dữ liệu Thuế Xăng dầu (VAT, TTĐB, BVMT, Nhập khẩu)',
      'SARIMAX V2 + Động cơ Chính sách Thuế theo luật',
      'Phương pháp Cold-Start cho E10 RON95',
      'Giám sát Dự báo & Đối soát Giá Thực tế',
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
      slogan: 'Pipeline dữ liệu xăng dầu hợp nhất, động cơ thuế tất định và dự báo thuần SARIMAX.',
      repoBadge: 'dmins06/PetroTwin-',
      verifiedSummary:
        'Đã xác minh trực tiếp trên nhánh main mới nhất của dmins06/PetroTwin: 174 commits từ dmins06 cùng 4 thành viên và github-actions[bot], pipeline hợp nhất Bronze–Silver–Gold (dataset_id d15f0bcb467f88f56f75), 11 migration TiDB Cloud / MySQL (001–011), kiến trúc V2 thuần SARIMAX kèm Động cơ Chính sách Thuế theo luật, 11 notebook nghiên cứu Jupyter đã thực thi, backend FastAPI và dashboard Next.js 15.',
      statusNote:
        'Các pipeline lõi PetroTwin V2, gói mô hình ứng viên thuần SARIMAX (petrotwin-v2-sarimax-candidate) và các workflow GitHub Actions hướng sự kiện (petrotwin-detect.yml, petrotwin-update.yml, ci-regression.yml) đã được xác minh trên main. Giới hạn được ghi nhận minh bạch: 10 bản ghi thuế nhập khẩu bình quân gia quyền theo quý (IMPORT_DUTY:weighted_average_actual) giữ ở trạng thái NULL/chưa xác minh (không thay thế bằng thuế MFN), và gói chuyển giao cold-start E10 RON95 ở trạng thái tạm thời (provisional) cho tới khi đạt >=60 kỳ huấn luyện độc lập sau 2025.',
      overview: [
        'PetroTwin (P01) là nền tảng kỹ thuật dữ liệu và dự báo chuỗi thời gian theo dõi các kỳ điều chỉnh giá xăng dầu bán lẻ trong nước kết hợp chuẩn dầu thô Brent và WTI toàn cầu, tỷ giá USD/VND và các chính sách thuế xăng dầu theo quy định pháp luật.',
        'Ở phiên bản PetroTwin V2, hệ thống chuyển sang pipeline dữ liệu hợp nhất Bronze–Silver–Gold tái lập từng byte, kiến trúc dự báo thuần SARIMAX kết hợp Động cơ Chính sách Thuế theo luật (bao phủ VAT, thuế tiêu thụ đặc biệt, thuế bảo vệ môi trường và thuế nhập khẩu), bảo toàn module BOG phụ trợ và triển khai phương pháp cold-start cho xăng E10 RON95.',
      ],
      problem: {
        title: 'Dữ liệu Thị trường Phân mảnh, Biến động Thuế & Sản phẩm Xăng mới (Cold-Start)',
        summary:
          'Mô hình hóa kỳ điều chỉnh giá xăng dầu bán lẻ Việt Nam đòi hỏi đồng bộ nhiều nguồn dữ liệu kinh tế, thị trường và văn bản pháp lý mà không gây rò rỉ thời gian (temporal leakage):',
        points: [
          'Giá bán lẻ trong nước (COMECO), giá dầu thô giao ngay (Brent & WTI), tỷ giá tham chiếu USD/VND và các nghị định/quyết định thuế cập nhật theo lịch trình không đồng đều (chu kỳ điều hành 7, 10 hoặc 15 ngày).',
          'Các đợt điều chỉnh thuế theo văn bản pháp luật (VAT, Thuế BVMT, Thuế TTĐB và Thuế Nhập khẩu như Quyết định 482/QĐ-TTg hay Nghị quyết 54/2026/NQ-CP) tạo bước nhảy giá đột ngột mà mô hình thống kê thuần túy không thể tự suy ra.',
          'Các mặt hàng mới như xăng E10 RON95 (triển khai từ giữa năm 2025) không đủ lịch sử độc lập để huấn luyện SARIMAX riêng lẻ, trong khi RON95-III ngừng công bố sau tháng 05/2026.',
        ],
        conclusion:
          'Hệ thống dự báo tin cậy cần pipeline Bronze–Silver–Gold khớp thời điểm nghiêm ngặt (point-in-time), tách bạch động cơ thuế tất định khỏi dự báo thị trường, phương pháp chuyển giao cold-start không bịa dữ liệu giả và đối soát tự động với giá thực tế.',
      },
      solution: {
        title: 'Pipeline Hợp nhất Bronze–Silver–Gold, SARIMAX V2 & Động cơ Chính sách Thuế',
        paragraphs: [
          'PetroTwin V2 điều phối 8 nhóm nguồn dữ liệu qua pipeline Bronze–Silver–Gold dạng module (src/petrotwin/unified/, CLI petrotwin-unified), áp dụng phép nối khớp thời điểm (available_at <= forecast_cutoff), cách ly bản ghi giá bằng 0, tạo tập dữ liệu Gold tái lập tuyệt đối theo mã băm SHA-256 và lưu trữ qua 11 migration MySQL / TiDB Cloud (bao gồm bảng thuế, bảng dầu thô, kho đăng ký dataset hợp nhất và sổ trạng thái SARIMAX).',
          'Ở tầng dự báo, PetroTwin V2 chuẩn hóa hoàn toàn về SARIMAX theo từng mặt hàng với bộ biến ngoại sinh S8 (Brent, USD/VND, chênh lệch Brent–WTI, tỷ suất biến động trễ, độ biến động trượt 7 ngày), kết hợp Động cơ Chính sách Thuế theo luật (Phương pháp B điều chỉnh phần chênh lệch thuế), bảo toàn module xác suất/kịch bản BOG và áp dụng chuyển giao hiệu chỉnh MAP shrinkage (E10-T4) cho E10 RON95.',
        ],
      },
      keyFeatures: [
        {
          category: 'Pipeline Hợp nhất Bronze–Silver–Gold & Thu thập Hướng sự kiện',
          items: [
            'Pipeline GitHub Actions 2 giai đoạn (petrotwin-detect.yml chạy cron 30 phút bằng dấu vân tay nội dung -> petrotwin-update.yml qua repository_dispatch) kèm khóa chống trùng lặp và đồng bộ TiDB Cloud.',
            'Tích hợp 8 nhóm dữ liệu: xăng dầu nội địa COMECO, dầu thô Brent Spot (DCOILBRENTEU) & WTI Spot (DCOILWTICO) từ EIA/FRED, tỷ giá USD/VND từ SBV/Algolab và 4 chuỗi chính sách thuế.',
            'Áp dụng căn chỉnh point-in-time (available_at <= forecast_cutoff), cách ly tường minh 64 dòng dầu mazút giá 0 và tạo tập Gold trùng khớp từng byte theo SHA-256.',
          ],
        },
        {
          category: 'Dữ liệu Thuế Xăng dầu Lịch sử & Động cơ Chính sách Thuế theo Luật',
          items: [
            'Module dữ liệu thuế truy vết pháp lý (21/08/2018 đến nay; 29 nguồn chính thống từ vanban.chinhphu.vn, 316 chính sách) bao phủ VAT, Thuế Bảo vệ Môi trường (EPT), Thuế Tiêu thụ Đặc biệt (SCT) và Thuế Nhập khẩu (MFN & bình quân gia quyền thực tế).',
            'Hàm tra cứu không rò rỉ dữ liệu (petrotwin.taxes.get_tax_policy) và Động cơ Chính sách Thuế (petrotwin-tax-engine-v2.0.0) áp dụng điều chỉnh chênh lệch chính sách (Phương pháp B) tránh tính trùng thuế.',
            'Xử lý các mốc chuyển đổi thuế ngoài chu kỳ (như Quyết định 482/QĐ-TTg và gia hạn 01/01/2027 theo 54/2026/NQ-CP) với sai lệch 0,00 VND ở các kỳ không đổi thuế.',
          ],
        },
        {
          category: 'Kiến trúc SARIMAX V2 & Phương pháp Cold-Start cho E10 RON95',
          items: [
            'Gói mô hình ứng viên thuần SARIMAX (petrotwin-v2-sarimax-candidate) sử dụng tập ngoại sinh S8 (Brent, USD/VND, chênh lệch Brent–WTI, lợi suất trễ, biến động 7 ngày) cùng chiến lược cửa sổ W4 / W5b.',
            'Chuyển giao Cold-Start E10 RON95 (E10-T4, provisional): kế thừa động lực SARIMAX đã hiệu chỉnh từ chuỗi RON95-III giao thoa (51 kỳ trùng lặp, r = 0,9980) qua MAP shrinkage + Động cơ Thuế mà không tạo dữ liệu giả trước 2025.',
            'Bảo toàn nguyên vẹn từng byte hai module BOG Logistic Regression (bog_probability.joblib) và BOG Median Scenario (bog_scenario.joblib), đi kèm 11 notebook nghiên cứu Jupyter đã thực thi sạch.',
          ],
        },
        {
          category: 'Lưu trữ TiDB Cloud, Đối soát Thực tế & Hệ thống FastAPI / Next.js',
          items: [
            '11 migration MySQL / TiDB Cloud tuần tự (001–011) quản lý dữ liệu quan sát, nhật ký dự báo, bảng thuế (008), bảng dầu thô (009), danh mục dataset hợp nhất (010) và sổ trạng thái SARIMAX (011).',
            'Đối soát tự động sau công bố giá (actual-price reconciliation) ghép các dự báo đang chờ với giá thực tế mới phát hành để tính MAE/RMSE và độ chính xác xu hướng trung thực.',
            'Dịch vụ FastAPI trên Render tách bạch các probe /live, /health, /ready phục vụ giao diện Next.js 15 / React 19 Liquid Glass trên Vercel, kiểm định bởi hơn 330 test Pytest và 16 test Vitest.',
          ],
        },
      ],
      architecture: {
        badge: 'BRONZE–SILVER–GOLD · TIDB/MYSQL (11 SQL) · SARIMAX V2 · FASTAPI · NEXT.JS 15',
        summary:
          'Nền tảng kỹ thuật dữ liệu hướng sự kiện từ 8 nguồn đi qua pipeline Bronze–Silver–Gold khớp thời điểm vào TiDB Cloud / MySQL, vận hành tầng dự báo thuần SARIMAX + Động cơ Chính sách Thuế theo luật và giao diện Next.js 15 có đối soát tự động.',
        layers: [
          {
            name: 'Bộ phát hiện thay đổi định kỳ',
            role: 'petrotwin-detect.yml kiểm tra mỗi 30 phút bằng dấu vân tay nội dung cho COMECO, Brent/WTI, USD/VND và thuế trước khi kích hoạt cập nhật.',
          },
          {
            name: 'Pipeline Hợp nhất Bronze–Silver–Gold',
            role: 'src/petrotwin/unified/ căn chỉnh 8 nguồn với available_at <= forecast_cutoff, cách ly bản ghi giá 0 và xuất CSV Gold trùng mã băm SHA-256.',
          },
          {
            name: 'TiDB Cloud / MySQL (001–011)',
            role: '11 migration SQL lưu quan sát thị trường, biểu thuế, chuỗi WTI/Brent, danh mục dataset hợp nhất, log dự báo và sổ trạng thái SARIMAX.',
          },
          {
            name: 'SARIMAX V2 & Động cơ Chính sách Thuế',
            role: 'Chạy SARIMAX theo từng mặt hàng (ngoại sinh S8), Động cơ Thuế theo luật (Phương pháp B), chuyển giao E10-T4 và module BOG bảo toàn.',
          },
          {
            name: 'Dịch vụ FastAPI & Đối soát Thực tế',
            role: 'Cung cấp các endpoint /live, /health, /ready, forecast, history và monitoring trên Render đồng thời đối soát giá thực tế với dự báo chờ.',
          },
          {
            name: 'Dashboard Next.js 15 Liquid Glass',
            role: 'Triển khai trên Vercel (petro-twin-three.vercel.app) hiển thị chuỗi thị trường, dự báo PetroTwin-v2, chuyển đổi thuế ngoài chu kỳ và bảng đối soát.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'TẬP TEST KHÓA 2026 (n=218)',
          label: 'SARIMAX V2 + Động cơ Chính sách Thuế',
          metric: 'MAE 1.241,74 VND/L',
          qualification:
            'Giảm 5,5% MAE so với Champion V1 (1.313,56) và giảm 14,5% so với Naive Persistence (1.451,70); đạt 70,64% độ chính xác xu hướng trên 5 mặt hàng chính.',
          tone: 'verified',
        },
        {
          group: 'KỲ CHUYỂN ĐỔI THUẾ (n=8)',
          label: 'Tác động Quyết định 482/QĐ-TTg',
          metric: 'Giảm 19,4% MAE',
          qualification:
            'MAE giảm từ 2.541,19 xuống 2.048,43 VND/L ở các kỳ thay đổi thuế và không gây sai lệch (0,00 VND) trên toàn bộ 210 kỳ không đổi thuế.',
          tone: 'verified',
        },
        {
          group: 'COLD-START E10 (n=60, TẠM THỜI)',
          label: 'Chuyển giao E10-T4 + Động cơ Thuế',
          metric: 'MAE 883,34 VND/L',
          qualification:
            'Giảm 19,1% MAE so với Naive (1.091,50), độ chính xác xu hướng 73,33% và giảm 46,5% MAE ở kỳ đổi thuế E10 (DA 100%). Giữ trạng thái provisional cho tới khi đạt >=60 kỳ huấn luyện độc lập.',
          tone: 'internal',
        },
      ],
      historicalNote:
        'Thử nghiệm Lịch sử V1: Các phiên bản V1 trước đây (được lưu trữ trong gói dự phòng petrotwin-m4-v1) từng đánh giá mô hình XGBoost dự phòng và giải thích TreeSHAP song song với SARIMAX. Trong PetroTwin V2, XGBoost và SHAP đã được ngừng sử dụng và gỡ bỏ hoàn toàn khỏi mã dự báo hiện hành, API, giao diện, pyproject.toml, render.yaml và CI (xem docs/XGBOOST_REMOVAL_REPORT.md và PR #45).',
      responsibilities: [
        'Dẫn dắt nhóm 5 thành viên xuyên suốt các mảng kỹ thuật dữ liệu, mô hình hóa chuỗi thời gian, tích hợp dữ liệu thuế, backend API và giao diện dashboard.',
        'Định nghĩa kiến trúc mã nguồn, hợp đồng dữ liệu Bronze–Silver–Gold, quy trình quản trị migration SQL (001–011) và tiêu chí nghiệm thu.',
        'Thiết kế và duy trì các bộ thu thập dữ liệu thị trường/thuế, kiểm định ETL hợp nhất, lưu trữ TiDB Cloud / MySQL và tự động hóa GitHub Actions.',
      ],
      contributions: [
        'Đóng góp 174 commits trên dmins06/PetroTwin cho các bộ thu thập (COMECO, Brent, WTI, USD/VND, thuế), pipeline Bronze–Silver–Gold, chuyển đổi SARIMAX V2 và ổn định vận hành.',
        'Xây dựng cơ chế thu thập hướng sự kiện theo dấu vân tay (petrotwin-detect.yml -> petrotwin-update.yml), đồng bộ TiDB Cloud và CI hồi quy Python 3.13 + MySQL 8.',
        'Thực hiện hợp nhất kiến trúc V2 gỡ bỏ phụ thuộc XGBoost/SHAP đã ngừng dùng, xử lý mốc chuyển đổi thuế ngoài chu kỳ và kiểm chứng 11 notebook nghiên cứu cùng bộ đối soát.',
      ],
      engineeringHighlights: [
        {
          title: 'Pipeline Hợp nhất Bronze–Silver–Gold Tái lập Tuyệt đối',
          detail:
            'Hợp nhất 8 nguồn dữ liệu thị trường và thuế với căn chỉnh available_at <= forecast_cutoff, cách ly 64 bản ghi giá 0 và tạo bộ dữ liệu Gold trùng khớp SHA-256 qua các lần dựng độc lập.',
        },
        {
          title: 'Tách bạch Dự báo Thống kê & Chính sách Thuế Tất định',
          detail:
            'Mô hình hóa thuế theo văn bản luật (VAT, EPT, SCT, Thuế Nhập khẩu) bằng động cơ quy tắc minh bạch thay vì học máy hộp đen, giảm 19,4% MAE kỳ đổi thuế với 0,00 VND sai lệch ở kỳ thường.',
        },
        {
          title: 'Chuyển giao Cold-Start E10 RON95 Không Tạo Dữ liệu Giả',
          detail:
            'Không bịa lịch sử giá E10 trước năm 2025; chuyển giao động lực SARIMAX đã hiệu chỉnh từ chuỗi RON95-III trùng lặp (r = 0,9980) dưới cơ chế quản trị provisional minh bạch.',
        },
        {
          title: '11 SQL Migrations & Probe Sẵn sàng Sản xuất',
          detail:
            '11 kịch bản SQL tuần tự trên TiDB Cloud / MySQL quản lý dữ liệu thị trường, biểu thuế, siêu dữ liệu dataset và sổ trạng thái SARIMAX cùng 3 probe FastAPI /live, /health, /ready.',
        },
      ],
      techStackTable: [
        {
          category: 'Kỹ thuật Dữ liệu & ETL Hợp nhất',
          technology: 'Python, Pandas, NumPy, PyArrow, PyYAML, Pydantic Settings',
          versionOrDetail: 'Python >=3.11 (Render 3.13.15), CLI Bronze–Silver–Gold (petrotwin-unified)',
        },
        {
          category: 'Thu thập & Nguồn Dữ liệu',
          technology: 'Requests, urllib3, BeautifulSoup4',
          versionOrDetail: 'COMECO nội địa, EIA/FRED Brent & WTI, SBV USD/VND, Cổng TTĐT Chính phủ (Thuế)',
        },
        {
          category: 'Cơ sở dữ liệu & Migration',
          technology: 'TiDB Cloud / MySQL, SQLAlchemy, PyMySQL',
          versionOrDetail: 'SQLAlchemy >=2.0, PyMySQL[rsa] >=1.1, 11 SQL migrations (001–011)',
        },
        {
          category: 'Dự báo & Động cơ Thuế',
          technology: 'Statsmodels (SARIMAX), Scikit-learn, Optuna, Rule-Based Tax Engine',
          versionOrDetail: 'Gói V2 thuần SARIMAX (ngoại sinh S8), chuyển giao E10-T4, bảo toàn BOG',
        },
        {
          category: 'Backend API',
          technology: 'FastAPI, Uvicorn',
          versionOrDetail: 'FastAPI >=0.110, Uvicorn >=0.27; tách probe /live, /health, /ready trên Render',
        },
        {
          category: 'Dashboard Frontend',
          technology: 'Next.js, React, TypeScript, Tailwind CSS v4',
          versionOrDetail: 'Next.js 15.5.29, React 19.0.9, TypeScript ^5.8.2, Vitest ^5.1.2 (Vercel)',
        },
        {
          category: 'CI/CD, Nghiên cứu & Kiểm thử',
          technology: 'GitHub Actions, Pytest, Ruff, JupyterLab, Matplotlib, Plotly',
          versionOrDetail: '330+ Pytest + 16 Vitest tests, 11 notebook đã thực thi, cron & dispatch CI',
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
    id: 'agentix',
    projectCode: 'P07',
    number: '03',
    title: 'Agentix',
    subtitle: 'Framework Kỹ năng & Kỹ thuật Ngữ cảnh Local-First cho AI Agent',
    description:
      'Framework kỹ thuật dạng module, chạy cục bộ (v1.0.0-rc.1) giúp xây dựng các kỹ năng tái sử dụng và ngữ cảnh có cấu trúc cho AI coding agent. Kết hợp 3 kỹ năng lõi (diminn-workflow, agentix-knowledge với 187 mục kiến thức đã kiểm chứng, agentix-flowmap phân tích tác động mã Python AST theo Git), hồ sơ thực thi thích ứng, điểm phục hồi ngữ cảnh và trình cài đặt đa nền tảng xem trước an toàn.',
    role: 'Lập trình viên Độc lập | Kỹ sư Công cụ AI Agent',
    category: 'Kỹ thuật AI · Agent Skills · Kỹ thuật Ngữ cảnh',
    year: '2026',
    status: 'release-candidate',
    statusBadge: 'RELEASE CANDIDATE',
    focus: [
      '3 Kỹ năng Lõi cho Agent (Workflow, Knowledge, FlowMap)',
      'Truy xuất Kiến thức Tất định (187 Mục / 405 Nguồn)',
      'Bản đồ Python AST theo Git & Phân tích Tác động',
      'Integration Engine (FAST · STANDARD · DEEP · RECOVERY)',
      'Điểm Phục hồi Ngữ cảnh & Bàn giao Phiên làm việc',
      'Trình Cài đặt Theo vết Manifest (4 Nền tảng Agent)',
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
      slogan: 'Ngữ cảnh tinh gọn hơn. Agent thông minh hơn.',
      repoBadge: 'dmins06/Agentix',
      verifiedSummary:
        'Đã xác minh trên nhánh main của dmins06/Agentix (v1.0.0-rc.1, giấy phép MIT): skills/ (diminn-workflow, agentix-knowledge, agentix-flowmap), integration/ (hồ sơ thích ứng, động cơ phục hồi ngữ cảnh, nguyên mẫu MCP chỉ đọc), CLI agentix.py, trình cài đặt install.py, docs/architecture.md, docs/benchmark.md cùng các bộ kiểm thử kiến thức, toán học, FlowMap, tích hợp, phục hồi, đánh giá và đóng gói.',
      statusNote:
        'Trạng thái: Release Candidate (v1.0.0-rc.1). Các tác vụ lõi chạy hoàn toàn cục bộ bằng Python 3.10+ chuẩn và đã kiểm chứng thực tế trên Linux. Benchmark thăm dò theo cặp (24/24 lượt thử trên 4 tác vụ) được ghi rõ chưa đạt ý nghĩa thống kê (Holm-adjusted p = 0,375); bộ đánh giá held-out (6/50 lượt), kích hoạt tự nhiên trên từng agent và kiểm thử Windows/macOS thuộc lộ trình v1.0.0.',
      overview: [
        'Agentix (P07) là framework kỹ thuật local-first dạng module giúp trang bị cho các AI coding agent (Google Antigravity, OpenAI Codex, Claude Code, Gemini CLI) bộ kỹ năng tái sử dụng, truy xuất kiến thức kỹ thuật có chọn lọc, bản đồ hiểu mã nguồn và khả năng phục hồi phiên làm việc.',
        'Thay vì thay thế mô hình ngôn ngữ nền hay nhồi toàn bộ kho mã nguồn vào mỗi prompt, Agentix đóng vai trò lớp kỹ thuật gọn nhẹ xoay quanh coding agent — tổng hợp ngữ cảnh đúng ngân sách, đúng tác vụ mà không cần cơ sở dữ liệu, GPU, dịch vụ đám mây hay API trả phí.',
      ],
      problem: {
        title: 'Phình to Ngữ cảnh, Quy trình Agent Rời rạc & Mất Trạng thái Phiên',
        summary:
          'Khi AI coding agent làm việc trên các kho mã nguồn nhiều tệp mà thiếu hạ tầng kỹ năng có cấu trúc, những nút thắt lặp đi lặp lại thường xuất hiện:',
        points: [
          'Nạp toàn bộ repo hoặc tài liệu chưa chọn lọc vào mọi prompt gây lãng phí token và làm nhiễu tín hiệu quan trọng.',
          'Agent thiếu kỷ luật kỹ thuật nhất quán (lập kế hoạch, làm MVP trước, gỡ lỗi theo bằng chứng, cổng kiểm duyệt và đồng bộ tài liệu) giữa các phiên và nền tảng.',
          'Phiên làm việc bị gián đoạn buộc agent phải đọc lại mã nguồn từ đầu, trong khi sửa tệp rời rạc dễ bỏ sót phụ thuộc biểu tượng hoặc gây lệch kiến trúc.',
        ],
        conclusion:
          'Nâng cao độ tin cậy của coding agent cần các kỹ năng tái sử dụng chạy cục bộ, truy xuất kiến thức có ngân sách tất định, bản đồ mã nguồn tĩnh theo Git và trình cài đặt theo vết an toàn.',
      },
      solution: {
        title: 'Ba Kỹ năng Lõi Điều phối bởi Động cơ Tích hợp & Phục hồi Ngữ cảnh',
        paragraphs: [
          'Agentix đóng gói ba kỹ năng bổ trợ nhau: diminn-workflow (vòng đời kỹ thuật 11 bước có cổng phê duyệt), agentix-knowledge (truy xuất xếp hạng tất định trên 187 mục kiến thức đã xác minh và 405 bản ghi nguồn), và agentix-flowmap (phân tích tĩnh Python AST & từ vựng theo Git lập đồ thị phụ thuộc, kiểm tra độ mới, tác động thay đổi và độ lệch kiến trúc).',
          'Integration Engine chọn hồ sơ thực thi thích ứng (FAST, STANDARD, DEEP, RECOVERY) để lắp ráp ngữ cảnh có giới hạn qua agentix.py, trong khi Context Recovery Engine quản lý checkpoint cục bộ, nén trạng thái tất định, phát hiện xung đột 11 nhóm và gói bàn giao di động — triển khai an toàn sang các agent đích qua install.py.',
        ],
      },
      keyFeatures: [
        {
          category: 'Ba Kỹ năng Bổ trợ cho AI Coding Agent',
          items: [
            'diminn-workflow: chuẩn hóa vòng đời kỹ thuật 11 giai đoạn (Define → Design → Breakdown → Build MVP → Implement → Test → Refactor → Validate → Review → Commit → Document) theo nguyên tắc KISS, DRY, YAGNI và Never Assume.',
            'agentix-knowledge: động cơ tra cứu chỉ mục phân loại cục bộ trích xuất đoạn mục tiêu từ 187 mục đã kiểm chứng và 405 bản ghi nguồn (toán, thống kê, data engineering, ML/DL, kỹ nghệ phần mềm) trong ngân sách ngữ cảnh chặt chẽ.',
            'agentix-flowmap: bộ phân tích tĩnh nhận biết Git dùng Python AST và quét từ vựng để nhận diện symbol, đồ thị phụ thuộc, kiểm tra độ mới, phân tích tác động thay đổi và phát hiện lệch kiến trúc.',
          ],
        },
        {
          category: 'Integration Engine & Hồ sơ Thực thi Thích ứng',
          items: [
            'Tự chọn hồ sơ FAST (chỉnh sửa nhỏ), STANDARD (triển khai/gỡ lỗi thông thường), DEEP (công việc đa module phức tạp) hoặc RECOVERY (phiên bị gián đoạn).',
            'Tổng hợp ngữ cảnh đúng ngân sách kết hợp kế hoạch workflow, trích đoạn kiến thức xếp hạng, đồ thị FlowMap và checkpoint hiện hành.',
            'Bao gồm CLI thống nhất (agentix.py) và nguyên mẫu MCP chỉ đọc phục vụ tích hợp công cụ có cấu trúc.',
          ],
        },
        {
          category: 'Context Recovery Engine & Liên tục Phiên làm việc',
          items: [
            'Bộ nhớ phiên cục bộ và checkpoint viết bằng thư viện chuẩn Python (integration/recovery/) kèm truy vết nguồn và kiểm tra toàn vẹn SHA-256.',
            'Nén trạng thái tất định, vô hiệu hóa chọn lọc theo ảnh chụp và phát hiện xung đột theo 11 phân loại.',
            'Sinh gói bàn giao di động giữa các agent và kế hoạch khôi phục chỉ đọc 15 bước, đồng thời tách bộ nhớ riêng tư khỏi gói phân phối công khai.',
          ],
        },
        {
          category: 'Trình Cài đặt Đa Agent An toàn & Kiểm thử Đa nhánh',
          items: [
            'Trình cài đặt theo vết manifest xem trước (install.py) hỗ trợ install, status, validate, upgrade, backup, restore và uninstall mà không ghi đè kỹ năng khác của người dùng.',
            'Tích hợp bộ chuyển đổi nền tảng cho Google Antigravity, OpenAI Codex, Claude Code và Gemini CLI (đã kiểm chứng thực tế trên Linux).',
            'Độ phủ kiểm thử tự động bao gồm truy xuất kiến thức, kiểm chứng số học, FlowMap AST/tác động/độ lệch, hồ sơ tích hợp, phục hồi ngữ cảnh, khung đánh giá và đóng gói.',
          ],
        },
      ],
      architecture: {
        badge: 'PYTHON LOCAL-FIRST · 3 KỸ NĂNG LÕI · INTEGRATION & RECOVERY · INSTALLER',
        summary:
          'Framework kỹ năng dạng module chạy cục bộ xoay quanh AI coding agent: Integration Engine điều phối diminn-workflow, agentix-knowledge, agentix-flowmap và Context Recovery Engine tạo ngữ cảnh đúng ngân sách không cần dịch vụ đám mây.',
        layers: [
          {
            name: 'Tầng AI Coding Agent',
            role: 'Tiêu thụ các kỹ năng đã cài và ngữ cảnh có ngân sách trên Google Antigravity, OpenAI Codex, Claude Code và Gemini CLI.',
          },
          {
            name: 'Integration Engine (agentix.py)',
            role: 'Đánh giá phạm vi tác vụ, chọn hồ sơ FAST/STANDARD/DEEP/RECOVERY, áp trần ngân sách ngữ cảnh và điều phối kỹ năng.',
          },
          {
            name: 'Kỹ năng diminn-workflow',
            role: 'Cung cấp vòng đời kỹ thuật 11 giai đoạn, cổng phê duyệt, kỷ luật kiểm thử và đồng bộ tài liệu.',
          },
          {
            name: 'Động cơ agentix-knowledge',
            role: 'Tìm kiếm xếp hạng tất định trên 187 mục kiến thức kiểm chứng và 405 bản ghi nguồn có lọc phiên bản & siêu dữ liệu.',
          },
          {
            name: 'Động cơ agentix-flowmap',
            role: 'Kết hợp trạng thái Git với phân tích Python AST/từ vựng không thực thi mã để dựng đồ thị symbol, đồng bộ tăng dần, tác động và độ lệch.',
          },
          {
            name: 'Recovery Engine & install.py',
            role: 'Lưu checkpoint, nén bàn giao và kiểm tra xung đột 11 nhóm song song triển khai kỹ năng theo manifest có xem trước.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'BENCHMARK THĂM DÒ (24 LƯỢT THỬ)',
          label: 'Agentix Tối ưu (E2) so với Baseline (A)',
          metric: '-22,84% Token Trung bình',
          qualification:
            'Số token trung bình giảm từ 201.592,6 (Baseline A) xuống 155.554,9 (E2), và giảm 29,06% so với Agentix Gốc (E: 219.263,4), đạt 24/24 lượt thử thành công và giảm 18,36% chuỗi sự kiện. Chỉ mang tính thăm dò (Holm-adjusted p = 0,375; chưa đạt ý nghĩa thống kê).',
          tone: 'internal',
        },
        {
          group: 'KHO KIẾN THỨC & KIỂM THỬ XÁC MINH',
          label: 'Cơ sở Kiến thức Cục bộ & Bộ Test',
          metric: '187 Mục · 405 Nguồn',
          qualification:
            'Danh mục kiến thức chuẩn hóa lược đồ đi kèm các bộ kiểm thử unittest/Pytest cho knowledge, numerical, FlowMap, integration, recovery, evaluation và packaging.',
          tone: 'verified',
        },
        {
          group: 'LỘ TRÌNH RELEASE CANDIDATE',
          label: 'Đánh giá Held-Out & Kích hoạt Tự nhiên',
          metric: 'v1.0.0-rc.1 (6/50 Held-Out)',
          qualification:
            'Bộ đánh giá held-out (6/50 lượt), kiểm chứng kích hoạt tự nhiên trên cả 4 coding agent và tương thích Windows/macOS đang hoàn thiện cho bản v1.0.0.',
          tone: 'pending',
        },
      ],
      responsibilities: [
        'Tự thiết kế và phát triển Agentix (P07) như một framework kỹ thuật AI agent mã nguồn mở từ khung Phase 1 tới bản v1.0.0-rc.1.',
        'Xây dựng kiến trúc tách biệt 3 kỹ năng (Workflow, Knowledge, FlowMap), hồ sơ Integration Engine, Context Recovery Engine và vòng đời trình cài đặt an toàn.',
        'Thiết lập phương pháp benchmark thăm dò minh bạch và ghi nhận trung thực giới hạn ý nghĩa thống kê trong docs/benchmark.md.',
      ],
      contributions: [
        'Lập trình CLI Python 3.10+ lõi (agentix.py), trình cài đặt theo vết manifest đa agent (install.py) và 3 gói kỹ năng dạng module trong skills/.',
        'Biên soạn và kiểm định lược đồ 187 mục kiến thức kỹ thuật gắn 405 bản ghi nguồn cùng bộ kiểm thử truy xuất xếp hạng và ngân sách ngữ cảnh.',
        'Triển khai phân tích FlowMap Python AST theo Git, động cơ phục hồi checkpoint/nén/xung đột, nguyên mẫu MCP chỉ đọc và hệ thống kiểm thử tự động đa nhánh.',
      ],
      engineeringHighlights: [
        {
          title: 'Kiến trúc Local-First Không Phụ thuộc Hạ tầng Ngoài',
          detail:
            'Chạy hoàn toàn cục bộ bằng thư viện chuẩn Python 3.10+ cho workflow, tra cứu kiến thức, phân tích tĩnh FlowMap và phục hồi ngữ cảnh — không cần DB, GPU, vector store hay API đám mây trả phí.',
        },
        {
          title: 'Truy xuất Kiến thức Tất định theo Ngân sách',
          detail:
            'Thay thế việc nhồi toàn bộ tài liệu vào prompt bằng các trích đoạn cấp mục được xếp hạng, lọc phiên bản từ 187 tài liệu có nguồn gốc rõ ràng dưới trần byte/token cố định.',
        },
        {
          title: 'Bản đồ Python AST Không Thực thi & Phân tích Tác động',
          detail:
            'Phân tích cấu trúc kho mã, phụ thuộc biểu tượng, độ mới và lệch kiến trúc mà không chạy mã nguồn đang quét, xuất bản đồ dự án và gói bàn giao nguyên tử.',
        },
        {
          title: 'Trình Cài đặt Xem trước theo Manifest & Phục hồi Ngữ cảnh',
          detail:
            'Hỗ trợ chạy thử (dry-run), sao lưu, kiểm tra SHA-256 và hoàn tác sạch trên 4 nền tảng agent song song cơ chế phát hiện xung đột 11 nhóm cho phiên bị gián đoạn.',
        },
      ],
      techStackTable: [
        {
          category: 'Nền tảng Chạy & CLI Lõi',
          technology: 'Python 3.10+, agentix.py, install.py',
          versionOrDetail: 'Lõi thư viện chuẩn chạy cục bộ (v1.0.0-rc.1, MIT License)',
        },
        {
          category: 'Phân tích Tĩnh & Bản đồ Mã',
          technology: 'Python AST, Phân tích Từ vựng, Git CLI',
          versionOrDetail: 'Nhận diện symbol không thực thi mã, đồ thị phụ thuộc, tác động & lệch kiến trúc',
        },
        {
          category: 'Kiến thức & Chuẩn hóa Dữ liệu',
          technology: 'Tìm kiếm Xếp hạng Tất định, JSON, Markdown, SHA-256',
          versionOrDetail: '187 mục đã xác minh, 405 bản ghi nguồn, kiểm định phân loại & lược đồ',
        },
        {
          category: 'Tích hợp & Phục hồi Ngữ cảnh',
          technology: 'Hồ sơ Thích ứng, Checkpoint, Nguyên mẫu MCP Chỉ đọc',
          versionOrDetail: 'Hồ sơ FAST/STANDARD/DEEP/RECOVERY, nén trạng thái, phát hiện xung đột 11 nhóm',
        },
        {
          category: 'Kiểm thử & Xác thực',
          technology: 'Python unittest, Pytest, Static Scaffold Validator',
          versionOrDetail: 'Độ phủ đa nhánh: knowledge, numerical, flowmap, integration, recovery, packaging',
        },
      ],
    },
  },
  {
    id: 'minh-harness',
    projectCode: 'VNPT-T2',
    number: '04',
    title: 'Minh Harness',
    subtitle: 'AI Agent Harness Thực thi Tự chủ (VNPT AI Hackathon 2026)',
    description:
      'AI Agent Harness tương thích Harbor 0.27.0 được phát triển và nộp bài cho VNPT AI Hackathon 2026 (Track 2: The Builder), thiết kế để thực thi tác vụ tự chủ trên dữ liệu có cấu trúc, bảng tính, tài liệu, ứng dụng web nội bộ và môi trường desktop với điều phối đa mô hình LLM, tối ưu ngữ cảnh, kiểm định đầu ra tự động và ghi vết ATIF-v1.8.',
    role: 'Phát triển AI Agent Harness',
    category: 'Kỹ thuật AI · Kỹ thuật Harness · Điều phối LLM',
    year: '2026',
    status: 'submitted',
    statusBadge: 'ĐÃ NỘP BÀI',
    focus: [
      'Vòng đời Agent tương thích Harbor 0.27.0',
      'Điều phối đa mô hình LLM (v-swift → v-pro)',
      'Xử lý tệp, XLSX, PDF & hình ảnh đa phương thức',
      'Bộ chuyển đổi Web ERP, X11 & Desktop API',
      'Kiểm định đầu ra, Giới hạn tần suất & Retry',
      'Ghi vết ATIF-v1.8, Ẩn danh Secret & Docker Read-Only',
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
      slogan: 'Thực thi tác vụ đa phương thức tự chủ với đầu ra được kiểm định và quỹ đạo tái lập.',
      repoBadge: 'dmins06/Minh-Harness',
      verifiedSummary:
        'Đã xác minh trên nhánh main của dmins06/Minh-Harness: submission/minh_harness/ (agent.py, models.py, gui_state.py, verify.py, trajectory.py, vision_audit.py, tools/env_tools.py, gui_x11.py, gui_desktop.py), submission.json (minh_harness.agent:MinhAgent), Dockerfile linux/amd64 read-only, 42 bài kiểm thử Pytest và báo cáo work/reports/examples_progress.md.',
      statusNote:
        'Cuộc thi: VNPT AI Hackathon 2026 — Track 2: The Builder (Vòng 2 — Private Test, Đã nộp bài). Các kết quả benchmark phát triển (6/6 bài mẫu đạt Reward 1.000 qua Docker verifier; 5/5 nhánh public đại diện tự kiểm theo instruction) là mốc kiểm chứng nội bộ, không phải điểm hay thứ hạng chính thức của cuộc thi. Được duy trì độc lập với kho bộ kỹ năng Agentix (P07).',
      overview: [
        'Minh Harness (VNPT-T2) là AI Agent Harness tương thích Harbor 0.27.0 được phát triển cho VNPT AI Hackathon 2026 — Track 2: The Builder, nhằm thực thi tự chủ các tác vụ nghiệp vụ trên dữ liệu cấu trúc, bảng tính Excel, tài liệu PDF, ảnh phiếu viết tay, ứng dụng web nội bộ và giao diện desktop.',
        'Hệ thống tập trung vào điều phối đa mô hình LLM, chọn lọc mô hình theo giai đoạn, nén ngữ cảnh hiệu quả, thực thi công cụ an toàn, kiểm định đầu ra tự động, ẩn danh bí mật và đánh giá agent tái lập theo chuẩn ATIF-v1.8 trong container giới hạn tài nguyên.',
      ],
      problem: {
        title: 'Vòng lặp Công cụ Đa phương thức Dễ lỗi dưới Giới hạn Quota & Container Cô lập',
        summary:
          'Xây dựng agent harness tự chủ giải quyết đồng thời tác vụ tệp, web và GUI bên trong container Docker cô lập đặt ra nhiều thách thức kỹ thuật hệ thống:',
        points: [
          'Giới hạn dùng chung trên toàn API key (20 RPM / 200K TPM) cùng lịch sử ảnh chụp màn hình và HTML phình to dễ gây nghẽn quota hoặc vượt cửa sổ ngữ cảnh nếu thiếu chiến lược nén chủ động.',
          'Bảng tính Excel, PDF scan, hóa đơn viết tay, web nội bộ có xác thực, ứng dụng X11 và Desktop API đòi hỏi các bộ chuyển đổi công cụ riêng biệt mà không để rò rỉ cookie phiên hay GUI token.',
          'Đầu ra rỗng, sửa nhầm tệp đầu vào gốc, lời gọi công cụ bị cắt cụt JSON hoặc vòng lặp cuộn GUI vô ích dễ dẫn đến lỗi âm thầm hoặc vượt quá thời gian của Harbor.',
        ],
        conclusion:
          'Thực thi tự chủ tin cậy đòi hỏi các bộ chuyển đổi công cụ tất định, bộ giới hạn token/request dùng chung, điều phối có kiểm soát thời hạn, kiểm định tự động trước khi kết thúc và ghi vết ATIF-v1.8 minh bạch.',
      },
      solution: {
        title: 'Bộ Điều phối Harbor 0.27.0, Công cụ Đa phương thức & Cổng Kiểm định Tự động',
        paragraphs: [
          'MinhAgent kế thừa Harbor 0.27.0 BaseAgent (AgentCapabilities(base_url=True, atif=True)) và tự nhận diện chế độ tác vụ (không GUI, X11 DISPLAY=:99 hoặc Desktop API gui.local:8000). Hệ thống điều phối tối đa 40 bước trong ngân sách nội bộ 520 giây với cơ chế định tuyến 2 pha (v-swift cho khảo sát/thu thập dữ liệu, chuyển sang v-pro với reasoning_effort="low" cho tổng hợp quy chế) qua bộ giới hạn trượt SharedRateLimiter.',
          'Mọi thao tác tệp, Excel, PDF, web và GUI chạy cô lập trong container tác vụ trong khi giữ kín /app/.session và /app/.gui_token. Trước khi chấp nhận finish_task, OutputVerifier kiểm tra mã băm SHA-256 tệp đầu vào được bảo vệ, cấu trúc .xlsx/.json/.csv và trạng thái sẵn sàng GUI 3 miền, đồng thời TrajectoryRecorder ghi nguyên tử quỹ đạo ATIF-v1.8 đã ẩn danh bí mật.',
        ],
      },
      keyFeatures: [
        {
          category: 'Vòng đời Harbor, Điều phối Đa mô hình & Hiệu quả Ngữ cảnh',
          items: [
            'Điểm vào Harbor 0.27.0 BaseAgent (minh_harness.agent:MinhAgent) khai báo trong submission.json với dependencies khóa phiên bản chạy offline.',
            'GatewayModelClient gọi VNPT AI LLM Gateway với kiểm soát allowlist, chia tải 2 pha v-swift → v-pro cho bài có quy chế PDF và ưu tiên v-pro cho định vị thị giác Desktop API.',
            'Nén chủ động kết quả công cụ cũ (bảo toàn read_pdf, read_text_file, inspect_xlsx), lược ảnh cũ, khử trùng lặp gui_progress và phục hồi khẩn cấp khi gặp ContextLengthExceededError.',
          ],
        },
        {
          category: 'Bộ Chuyển đổi Tệp, Bảng tính, PDF, Ảnh & Web Nội bộ',
          items: [
            'Công cụ Excel phía harness (inspect_xlsx hỗ trợ xuất JSON & mặc định 60 cột, update_xlsx_cells, write_xlsx bảo toàn chính xác kiểu int/float bằng OpenPyXL 3.1.5).',
            'Công cụ tài liệu đa phương thức: read_pdf kết hợp trích xuất văn bản pypdf và kết xuất ảnh trang pypdfium2 cho PDF scan/đóng dấu, cùng inspect_image bằng Pillow 13.0.0.',
            'Bộ chuyển đổi web_request đọc kín /app/.session bên trong container, hỗ trợ tải tệp nhị phân (save_to), trích xuất toàn bộ bảng HTML lớn sang JSON (save_tables_json) và không tự retry thao tác ghi.',
          ],
        },
        {
          category: 'Thực thi GUI X11 & Desktop API với Trạng thái 3 Miền',
          items: [
            'Bộ chuyển đổi X11 (tools/gui_x11.py): chụp DISPLAY=:99 qua import -window root kèm crop phóng to và lưới tọa độ 50px/100px, thao tác xdotool và gõ tiếng Việt UTF-8 qua clipboard (xclip/xsel + Ctrl+V).',
            'Bộ chuyển đổi Desktop API (tools/gui_desktop.py): xác thực Bearer kín từ /app/.gui_token, tự dò lược đồ thao tác từ /openapi.json, hỗ trợ 7 thao tác cơ bản và chuỗi desktop_sequence.',
            'Quản lý trạng thái GUI 3 miền độc lập (gui_state.py: policy, list_survey, record_processing), phát hiện vòng lặp cuộn màn hình và VisionAudit kiểm chứng ảnh được gửi tới HTTP payload.',
          ],
        },
        {
          category: 'Kiểm định Tự động, Giới hạn Quota, ATIF-v1.8 & Docker Read-Only',
          items: [
            'OutputVerifier chụp mã băm SHA-256 thư mục /app/files và /app/du_lieu_cu, kiểm tra tồn tại và cấu trúc hợp lệ của .xlsx/.json/.csv tại /app/output/* cùng điều kiện hoàn tất GUI.',
            'SharedRateLimiter kiểm soát 20 RPM, 200.000 TPM toàn key (v-flash 80K, v-swift 66,7K, v-pro 53,3K TPM), retry giới hạn cho lỗi tạm thời 429/502/503/504 và quản lý hạn mức nội bộ 520 giây.',
            'Ghi nguyên tử quỹ đạo ATIF-v1.8 (trajectory.py) kết hợp SecretRedactor (ẩn API key, Bearer, Cookie, session=, gui-) trong image Docker linux/amd64, uid 65534 và rootfs read-only.',
          ],
        },
      ],
      architecture: {
        badge: 'HARBOR 0.27.0 · VNPT LLM GATEWAY · CÔNG CỤ ĐA PHƯƠNG THỨC · ATIF v1.8 · DOCKER',
        summary:
          'Kiến trúc khái niệm dựa trên mã nguồn thực tế trong submission/minh_harness/: từ Yêu cầu Tác vụ và ảnh chụp container qua bộ điều phối đa mô hình, công cụ đa phương thức, thực thi cô lập, kiểm định đầu ra tự động tới ghi vết ATIF-v1.8 đã ẩn danh bí mật.',
        layers: [
          {
            name: 'Yêu cầu Tác vụ & Ảnh chụp /app',
            role: 'Nhận diện chế độ (không GUI, X11, Desktop API), băm SHA-256 thư mục đầu vào được bảo vệ và liệt kê cấu trúc /app ban đầu.',
          },
          {
            name: 'Bộ Điều phối Agent (MinhAgent)',
            role: 'Vận hành tối đa 40 bước trong ngân sách 520s với nén ngữ cảnh chủ động, trạng thái GUI 3 miền và cơ chế chống vòng lặp.',
          },
          {
            name: 'VNPT LLM Gateway Client',
            role: 'Định tuyến v-swift → v-pro qua HTTPX 0.29.0 đi qua bộ giới hạn trượt dùng chung 20 RPM / 200K TPM kèm retry có chặn.',
          },
          {
            name: 'Công cụ Đa phương thức',
            role: 'Điều phối công cụ tệp/XLSX/PDF/ảnh, yêu cầu Web ERP xác thực kín, thao tác X11 (:99) và chuỗi lệnh Desktop API.',
          },
          {
            name: 'Cổng Kiểm định Đầu ra',
            role: 'OutputVerifier đối chiếu tính nguyên vẹn đầu vào, kiểm định cấu trúc .xlsx/.json/.csv và xác nhận hoàn tất nghiệp vụ GUI.',
          },
          {
            name: 'ATIF-v1.8 & Docker Read-Only',
            role: 'TrajectoryRecorder ghi nguyên tử tệp ATIF-v1.8 đã qua SecretRedactor bên trong container linux/amd64, uid 65534, rootfs chỉ đọc.',
          },
        ],
      },
      benchmarks: [
        {
          group: 'BÀI MẪU CHẤM CHÍNH THỨC',
          label: '6 / 6 Bài Mẫu (Docker Verifier)',
          metric: 'Reward 1.000 (6/6)',
          qualification:
            'Toàn bộ 6 bài mẫu (d1–d6) đạt Reward 1.000 (F=1, G=1, P=1, 0 ngoại lệ, ATIF-v1.8 hợp lệ) khi chạy với API VNPT thật và Harbor Docker verifier.',
          tone: 'verified',
        },
        {
          group: 'BÀI PUBLIC TỰ KIỂM NỘI BỘ',
          label: '5 / 5 Nhánh Public Đại diện',
          metric: '5 / 5 Đã tự kiểm',
          qualification:
            'Đã chạy thực tế và tự kiểm đối chiếu instruction trên 5 nhánh: GUI X11, Desktop API, bảng lương XLSX+PDF, ảnh phiếu thu viết tay và Web ERP+PDF. Bài public không có verifier nên KHÔNG gán Reward 1.000.',
          tone: 'internal',
        },
        {
          group: 'TRẠNG THÁI CUỘC THI CHÍNH THỨC',
          label: 'VNPT AI Hackathon 2026 — Vòng 2',
          metric: 'Đã nộp (Chờ kết quả)',
          qualification:
            'Đã nộp bài cho Track 2 — The Builder (Vòng 2: Private Test). Điểm số và thứ hạng chính thức từ Ban Tổ chức chưa được công bố/xác nhận.',
          tone: 'pending',
        },
      ],
      responsibilities: [
        'Thiết kế và phát triển toàn diện AI Agent Harness tương thích Harbor 0.27.0 (minh_harness) cho VNPT AI Hackathon 2026 — Track 2: The Builder.',
        'Xây dựng kiến trúc điều phối đa mô hình, giới hạn RPM/TPM dùng chung, nén ngữ cảnh, bộ chuyển đổi công cụ đa phương thức và cổng kiểm định đầu ra.',
        'Kiểm định đóng gói container theo tiêu chuẩn Vòng 2 (linux/amd64, uid 65534 không root, rootfs read-only, dependencies cài offline).',
      ],
      contributions: [
        'Phát triển các module lõi gồm agent.py, models.py, gui_state.py, verify.py, trajectory.py, vision_audit.py và tools/ (env_tools.py, gui_x11.py, gui_desktop.py).',
        'Xây dựng 42 bài kiểm thử Pytest đơn vị & bất đồng bộ (test_minh_harness.py, test_gui_efficiency.py, test_vision_audit.py) kiểm chứng rate limit, compaction, ẩn danh bí mật, tuân thủ GUI và bảo toàn kiểu XLSX.',
        'Thực thi đánh giá thực tế qua Docker verifier đạt 6/6 Reward 1.000 ở bài mẫu và tự kiểm 5/5 nhánh public đại diện trước khi nộp bài Vòng 2.',
      ],
      engineeringHighlights: [
        {
          title: 'Định tuyến Đa mô hình 2 Pha & Giới hạn Quota Dùng chung',
          detail:
            'Kết hợp v-swift (trần 66,7K TPM) cho bước khảo sát/thu thập nhanh với v-pro (trần 53,3K TPM, reasoning_effort="low") cho tổng hợp quy chế và định vị Desktop GUI trong khung 20 RPM / 200K TPM toàn key.',
        },
        {
          title: 'Nén Ngữ cảnh Thông minh & Kiểm toán Vision Delivery',
          detail:
            'Chủ động rút gọn kết quả công cụ cũ và lược bỏ ảnh base64 cũ trong khi bảo toàn tài liệu quy chế PDF/XLSX, kèm VisionAudit xác nhận ảnh hiện tại đi tới HTTP request.',
        },
        {
          title: 'Bảo mật Secret Không Rò rỉ & Ghi vết ATIF-v1.8',
          detail:
            'Nạp kín /app/.session và /app/.gui_token trong bộ công cụ và lọc toàn bộ log quỹ đạo ATIF-v1.8 qua SecretRedactor trước khi ghi nguyên tử xuống đĩa.',
        },
        {
          title: 'Kiểm định Chặt chẽ & Đóng gói Container Giới hạn Tài nguyên',
          detail:
            'Kết hợp OutputVerifier trước khi finish_task, kiểm tra mã băm SHA-256 tệp đầu vào, bảo vệ deadline 520s và image Docker linux/amd64 chạy ổn định với uid 65534 và rootfs chỉ đọc.',
        },
      ],
      techStackTable: [
        {
          category: 'Nền tảng & Framework Lõi',
          technology: 'Python 3.12, Harbor 0.27.0',
          versionOrDetail: 'python:3.12-slim-bookworm, harbor==0.27.0 (BaseAgent + ATIF)',
        },
        {
          category: 'LLM Gateway & HTTP Client',
          technology: 'VNPT AI LLM Gateway, HTTPX',
          versionOrDetail: 'httpx==0.29.0, chuẩn OpenAI Chat Completions (v-flash, v-swift, v-pro)',
        },
        {
          category: 'Bảng tính, PDF & Thị giác',
          technology: 'OpenPyXL, PyPDF, PyPDFium2, Pillow',
          versionOrDetail: 'openpyxl==3.1.5, et-xmlfile==2.0.0, pypdf==7.4.2, pypdfium2==5.16.1, pillow==13.0.0',
        },
        {
          category: 'Tương tác GUI & Web',
          technology: 'X11 (DISPLAY=:99), Desktop API, Internal Web Adapter',
          versionOrDetail: 'xdotool, clipboard UTF-8 xclip/xsel, ImageMagick import, tự dò /openapi.json',
        },
        {
          category: 'Giám sát & Bảo mật',
          technology: 'ATIF v1.8, SecretRedactor, OutputVerifier',
          versionOrDetail: 'Ghi nguyên tử trajectory.json chuẩn ATIF-v1.8, ẩn danh token, đối chiếu SHA-256',
        },
        {
          category: 'Container hóa & Kiểm thử',
          technology: 'Docker, Pytest',
          versionOrDetail: 'linux/amd64, uid 65534, rootfs read-only; 42 bài kiểm thử trong work/tests/',
        },
      ],
    },
  },
  {
    id: 'resuvo',
    projectCode: 'P04',
    number: '05',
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
      'Ứng dụng mô hình thống kê và học máy, dự báo chuỗi thời gian, xử lý đặc trưng, đánh giá mô hình và tích hợp API AI vào hệ thống thực tế.',
    skills: [
      'Scikit-learn',
      'Statsmodels & SARIMAX',
      'Dự báo Chuỗi thời gian',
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
  {
    id: 'ai-agent-harness',
    index: '08',
    title: 'AI Agent & Harness Engineering',
    description:
      'Thiết kế bộ kỹ năng tái sử dụng cho AI agent, động cơ ngữ cảnh theo ngân sách và AI Agent Harness tương thích Harbor với điều phối đa mô hình LLM, công cụ đa phương thức, kiểm định đầu ra tự động và đánh giá quỹ đạo ATIF.',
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
      'Dẫn dắt nhóm 5 thành viên xây dựng PetroTwin V2 — nền tảng kỹ thuật dữ liệu thị trường xăng dầu và dự báo SARIMAX hợp nhất pipeline Bronze–Silver–Gold từ 8 nguồn, dữ liệu thuế lịch sử, TiDB Cloud / MySQL, FastAPI và dashboard Next.js 15.',
    highlights: [
      'Xây dựng pipeline hợp nhất Bronze–Silver–Gold (COMECO, Brent, WTI, USD/VND, VAT/EPT/SCT/Thuế Nhập khẩu) khớp thời điểm',
      'Triển khai 11 migration TiDB Cloud / MySQL, Động cơ Chính sách Thuế theo luật, chuyển giao E10 RON95 và đối soát thực tế',
      'Đóng góp 174 commits trên main điều phối collectors, chuyển đổi SARIMAX V2, 11 notebook nghiên cứu và tự động hóa CI',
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
      'Thiết lập Pytest, Ruff và GitHub Actions CI (Python 3.11 & 3.12); đang điều phối thu thập dữ liệu (đã gộp nhánh M4 market) & EDA',
    ],
  },
  {
    id: 'agentix-skills-framework',
    period: '2026 — RELEASE CANDIDATE',
    title: 'Lập trình viên Độc lập — Framework Kỹ năng & Kỹ thuật AI Agent',
    institution: 'Agentix (P07)',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    description:
      'Thiết kế và phát triển Agentix (v1.0.0-rc.1), framework Python chạy cục bộ giúp trang bị cho AI coding agent bộ kỹ năng tái sử dụng, truy xuất kiến thức kỹ thuật theo ngân sách, bản đồ mã Python AST theo Git và phục hồi ngữ cảnh phiên làm việc.',
    highlights: [
      'Xây dựng 3 kỹ năng lõi: diminn-workflow (vòng đời 11 bước), agentix-knowledge (187 mục / 405 nguồn) và agentix-flowmap (Python AST & lệch kiến trúc)',
      'Triển khai Integration Engine (hồ sơ FAST/STANDARD/DEEP/RECOVERY), Context Recovery checkpoints thuần stdlib và trình cài đặt theo manifest (install.py)',
      'Chạy 24/24 lượt benchmark thăm dò theo cặp (-22,84% token trung bình so với baseline; Holm-adjusted p = 0,375, đang hoàn thiện held-out)',
    ],
  },
  {
    id: 'minh-harness-hackathon',
    period: '2026 — ĐÃ NỘP BÀI',
    title: 'Phát triển AI Agent Harness',
    institution: 'Minh Harness (VNPT-T2) · VNPT AI Hackathon 2026',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    description:
      'Phát triển và nộp bài AI Agent Harness tương thích Harbor 0.27.0 cho VNPT AI Hackathon 2026 (Track 2 — The Builder) thực thi tác vụ tự chủ trên tệp, bảng tính, PDF, ảnh, web nội bộ, X11 và Desktop API.',
    highlights: [
      'Xây dựng điều phối đa mô hình qua VNPT Gateway (v-swift → v-pro) kèm giới hạn 20 RPM / 200K TPM và bảo vệ deadline 520s',
      'Triển khai bộ công cụ đa phương thức (OpenPyXL, PyPDF/PyPDFium2, Pillow, Web ERP, X11 UTF-8, Desktop API) với trạng thái GUI 3 miền',
      'Đạt 6/6 bài mẫu Reward 1.000 (Docker verifier), tự kiểm 5/5 nhánh public đại diện và đóng gói image Docker read-only',
    ],
  },
  {
    id: 'resuvo-leadership',
    period: '2026 — HOÀN THÀNH',
    title: 'Trưởng nhóm, Lập trình Full-stack & Kỹ sư Tích hợp AI',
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
    stage: 'Vòng 2 — Private Test',
    projectName: 'Minh Harness (VNPT-T2)',
    projectId: 'minh-harness',
    category: 'AI Agent & Harness Engineering',
    year: '2026',
    role: 'Thí sinh',
    status: 'submitted',
    statusLabel: 'Đã nộp bài',
    description:
      'Phát triển và nộp bài Minh Harness — AI Agent Harness thực thi tự chủ cho VNPT AI Hackathon 2026, tập trung vào điều phối LLM, thực thi tác vụ đa phương thức, tối ưu ngữ cảnh, kiểm định đầu ra tự động và vận hành trong container.',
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
      { label: 'Bài mẫu (Docker Verifier)', value: '6 / 6 · Reward 1.000' },
      { label: 'Bài Public (Tự kiểm nội bộ)', value: '5 / 5 Đã tự kiểm' },
      { label: 'Vòng 2 Private Test', value: 'Đã nộp · Chờ kết quả' },
    ],
  },
];
