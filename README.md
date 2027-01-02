# Diminn — Portfolio

Portfolio tương tác song ngữ Việt/Anh của **Lê Hoàng Duy Minh**, giới thiệu định hướng nghề nghiệp **Data Engineer** (chính), **Data Scientist** & **AI Engineer** (bổ trợ), 5 dự án tiêu biểu, hồ sơ năng lực, 8 nhóm kỹ năng kỹ thuật, chứng chỉ, cuộc thi & hackathon và thông tin liên hệ.

## Dự án tiêu biểu (05)

1. **PetroTwin (`P01`)** — *Data Engineering & Time-Series Forecasting (V2)*: Pipeline hợp nhất Bronze–Silver–Gold từ 8 nguồn dữ liệu (COMECO, Brent & WTI Spot, USD/VND, và thuế xăng dầu lịch sử VAT/TTĐB/BVMT/Nhập khẩu), 11 migration TiDB Cloud / MySQL, kiến trúc dự báo thuần SARIMAX kết hợp Động cơ Chính sách Thuế theo luật, chuyển giao cold-start cho E10 RON95 và đối soát giá thực tế tự động.
2. **Drone Analytics (`P05`)** — *Data Engineering & Research (In Development)*: Pipeline ETL Python 3 tập dữ liệu (`applications`, `performance`, `market`) truy vết nguồn gốc, chuẩn hóa đơn vị và kiểm định lược đồ Pandera với CI Python 3.11 & 3.12.
3. **Agentix (`P07`)** — *AI Agent Skills & Engineering Framework (`v1.0.0-rc.1`, Release Candidate)*: Framework kỹ thuật chạy cục bộ (`dmins06/Agentix`) gồm 3 kỹ năng lõi cho AI coding agent (`diminn-workflow`, `agentix-knowledge` với 187 mục kiến thức / 405 nguồn, `agentix-flowmap` phân tích Python AST & lệch kiến trúc), Integration Engine (`FAST`/`STANDARD`/`DEEP`/`RECOVERY`), Context Recovery checkpoints và trình cài đặt theo vết manifest cho 4 nền tảng agent.
4. **Minh Harness (`VNPT-T2`)** — *Autonomous AI Agent Harness (Submitted — VNPT AI Hackathon 2026, Track 2: The Builder)*: AI Agent Harness tương thích Harbor `0.27.0` (`dmins06/Minh-Harness`) thực thi tự chủ đa phương thức (file, XLSX, PDF, ảnh, Web ERP nội bộ, X11, Desktop API) với điều phối đa mô hình (`v-swift` → `v-pro`), giới hạn 20 RPM / 200K TPM, `OutputVerifier`, ghi quỹ đạo `ATIF-v1.8`, `SecretRedactor` và đóng gói Docker `uid 65534` read-only.
5. **Resuvo (`P04`)** — *Full-stack Development & AI Integration (Completed)*: Nền tảng đánh giá & tối ưu CV chuẩn ATS với React 19 + FastAPI modular monolith, 5 cấp bậc chấm điểm thích ứng, chuẩn hóa kỹ năng ESCO, gợi ý Gemini ẩn danh PII và CI 5 cổng kiểm định.

## Chạy dự án

Cần Node.js và npm tương thích với Vite 6.

```sh
npm ci
npm run dev
```

Build và kiểm tra bản production:

```sh
npm run build
npm run preview
```

Vite hiển thị địa chỉ local trong terminal. Dùng bản production để đánh giá hiệu năng; chế độ development có thêm chi phí kiểm tra và cập nhật nóng.

## Công nghệ và cấu trúc

- React 18, TypeScript, Vite 6.
- Tailwind CSS; Web Animations API và CSS cho scene chính; Framer Motion cho drawer/modal.
- `src/components/ValmonteStage.tsx`: điều phối hero, laptop, chuyển đổi linh hoạt theo số lượng dự án (`01/05` → `05/05`), wheel/touch/bàn phím và resize.
- `src/components/LaptopProjectScreen.tsx`: màn hình dự án đang được xem (PetroTwin V2, Drone Analytics, Agentix 3-skill framework, Minh Harness Harbor 0.27.0, Resuvo).
- `src/components/StudioDrawer.tsx`: hồ sơ, 8 nhóm kỹ năng (ưu tiên Data Engineering + nhóm `08 / AI Agent & Harness Engineering`), chứng chỉ & GitHub, cuộc thi & hackathon (liên kết trực tiếp sang case study Minh Harness), liên hệ & CV.
- `src/components/CompetitionCard.tsx`: thẻ cuộc thi/hackathon tái sử dụng hỗ trợ `track`, `stage`, `project`, benchmark phát triển và nút **View Project / Xem dự án** mở case study **Minh Harness (`VNPT-T2`)**.
- `src/components/ProjectCaseStudyModal.tsx`: nội dung chi tiết dự án kèm sơ đồ kiến trúc SVG riêng cho từng dự án, khối benchmark phân loại rõ phạm vi kiểm định và ghi chú thử nghiệm lịch sử.
- `src/components/DeferredOverlay.tsx`: trạng thái tải/lỗi khi mở nội dung được tải riêng.
- `src/data/portfolioData.ts`, `portfolioDataVi.ts`: nội dung song ngữ Anh/Việt đồng bộ (hồ sơ, 5 dự án, 8 nhóm kỹ năng, 5 mốc kinh nghiệm dự án, chứng chỉ, cuộc thi).
- `src/i18n/`: ngôn ngữ và nhãn giao diện.
- `src/index.css`: bố cục desktop/mobile và hiệu ứng.
- `public/`: ảnh hero, video laptop, avatar, bộ favicon **dm Signature** (`favicon.svg`, `favicon.png`, `apple-touch-icon.png`) và CV (`Le_Hoang_Duy_Minh_CV.pdf`). Logo chữ thường nối nét, vàng mai `#F5C542` trên nền burgundy `#4A0D18`, đồng bộ theme Tết 2027. SVG là bản gốc với nét bo tròn co giãn theo `viewBox`, không phụ thuộc font; PNG 64×64 và Apple Touch Icon 180×180 xuất từ cùng SVG. Khi thay icon, tăng phiên bản `?v=` trong `index.html` để tránh cache cũ.

## Điều khiển

- Cuộn xuống hoặc vuốt lên: vào laptop/chuyển sang dự án tiếp theo (`01/05` → `05/05` rồi quay vòng).
- Cuộn lên hoặc vuốt xuống: về dự án trước; từ dự án đầu tiên sẽ trở về hero.
- Trong cảnh laptop, vuốt ngang cũng chuyển dự án.
- `ArrowDown`, `PageDown`, `Space`: tiến; `ArrowUp`, `PageUp`: lùi.
- `ArrowLeft`/`ArrowRight`: chuyển dự án trong cảnh laptop.
- Các nút điều hướng và màn hình laptop cũng có thể dùng để chuyển cảnh.
- `Escape` đóng drawer hoặc chi tiết dự án đã mở.
- Nút VI/EN đổi ngôn ngữ trực tiếp (bao gồm cả modal chi tiết đang mở); lựa chọn được lưu ở trình duyệt.

## Tối ưu animation mobile và desktop

### Giảm công việc render mỗi khung hình

Gradient mask của ảnh hero/laptop được giữ cố định theo lớp ảnh và breakpoint. Không nội suy các custom property kế thừa (`--m0`, `--mt`, `--mb`, `--ms`) trong lúc chuyển cảnh: cách cũ khiến trình duyệt phải tính lại style và vẽ lại các lớp ảnh lớn liên tục. Chuyển động chính vẫn dùng transform/opacity, giữ bố cục và hình ảnh đích.

Chỉ màn hình dự án đang xem được dựng trong DOM. Các dự án còn lại không còn nằm ẩn bên dưới. `will-change` của các lớp ảnh lớn chỉ được bật khi chuyển cảnh; sự kiện resize được gom vào một lần xử lý mỗi animation frame.

Hiệu ứng đung đưa thẻ được tạm dừng khi tab bị ẩn hoặc người xem mở drawer/modal. Gợi ý cuộn dừng animation khi bị ẩn. Các bản hero desktop/mobile hủy animation cũ trước khi chạy lại để tránh tích lũy animation trên bản đang ẩn.

### Tải nội dung theo nhu cầu

Drawer hồ sơ và modal chi tiết được tách thành các chunk tải khi người xem mở chúng. Sau khi tải, component vẫn được giữ để animation đóng hoạt động bình thường. Nếu tải chậm hoặc lỗi, giao diện có trạng thái thông báo và nút đóng; lỗi tải không làm mất toàn bộ portfolio.

### Chuyển cảnh có đường dự phòng

Video dùng preload của trình duyệt. Scene chờ phát video và khung hình giải mã trước khi chuyển; giữ khung hình cuối trong đoạn hòa sang ảnh laptop tĩnh. Nếu video chưa sẵn sàng, phát bị từ chối hoặc bị kẹt, scene dùng đường hòa ảnh dự phòng. Chế độ `prefers-reduced-motion` bỏ chuyển động không cần thiết. Resize sử dụng cảnh đích kể cả khi scene chưa hoàn tất.

## Kết quả đo tối ưu scene (28/12/2026)

So sánh bản production trước tối ưu (`3aa9021`) với bản tối ưu ngày 28/12/2026, trên cùng máy bằng headless Chrome, viewport mobile 390×844 và desktop 1440×900, CPU throttling 4×. Trace ghi từ thao tác vào laptop đến khi scene mở khóa. Đây là phép đo mô phỏng một lượt cho mỗi cấu hình, không phải benchmark trên thiết bị thật hay cam kết 60 FPS.

| Chỉ số | Trước | Sau |
| --- | ---: | ---: |
| JavaScript tải ban đầu, chưa gzip | 442,08 KB | 276,39 KB |
| JavaScript tải ban đầu, gzip theo build | 134,07 KB | 87,39 KB |
| Số phần tử DOM lúc vào trang | 385 | 231 |
| Số màn hình dự án được dựng | 3 | 1 |
| Mobile: thời gian tính lại style | 1.613 ms | 482 ms |
| Mobile: số sự kiện layout trong trace | 106 | 8 |
| Mobile: khoảng cách rAF p95 | 83 ms | 17 ms |
| Desktop: thời gian tính lại style | 1.126 ms | 155 ms |
| Desktop: số sự kiện layout trong trace | 76 | 5 |
| Desktop: khoảng cách rAF p95 | 100 ms | 67 ms |

p95 là khoảng cách mà 95% mẫu khung hình không vượt quá. Kết quả phụ thuộc tải máy, decoder video, GPU, trình duyệt và mạng. Các chunk drawer/modal vẫn được tải khi mở; số giảm tải ban đầu không có nghĩa là toàn bộ mã ứng dụng biến mất.

## Kiểm tra trước khi phát hành

1. Chạy `npx tsc --noEmit && npm run build`; mở `npm run preview`.
2. Kiểm tra desktop (`1440×900`) và mobile (`390×844`).
3. Đi hero → `01/05` (PetroTwin V2) → `02/05` (Drone Analytics) → `03/05` (Agentix) → `04/05` (Minh Harness) → `05/05` (Resuvo) → vòng về `01/05` → quay lại hero; kiểm tra chuyển tới/lui, bàn phím và vuốt mobile.
4. Mở `Profile & Stack` → kiểm tra About Me, 5 mốc dự án trong timeline, nhóm kỹ năng `01` (featured) tới `08 / AI Agent & Harness Engineering`, và tab `04 / Competitions & Hackathons` → nhấn **View Project** mở thẳng case study **Minh Harness (`VNPT-T2`)**.
5. Đổi ngôn ngữ VI/EN (`dự án (05)` / `portfolio`), kiểm tra case study PetroTwin V2, Agentix (`P07`, ghi rõ benchmark thăm dò chưa đạt ý nghĩa thống kê) và Minh Harness (`VNPT-T2`, phân biệt rõ bài mẫu verifier, bài public tự kiểm và trạng thái nộp bài Vòng 2).
6. Kiểm tra favicon burgundy mới (`/favicon.svg?v=2`, `/favicon.png?v=2`) và tải xuống CV mới (`/Le_Hoang_Duy_Minh_CV.pdf`) từ cả tab Profile lẫn Contact drawer.

## Nội dung và triển khai

Cập nhật cả `src/data/portfolioData.ts`, `src/data/portfolioDataVi.ts` và `src/i18n/translations.ts` khi thay đổi nội dung. Thay CV/ảnh trong `public/` và kiểm tra đường dẫn tương ứng.

Triển khai lên static hosting bằng lệnh build `npm run build`, thư mục xuất bản `dist/`. Các asset hiện dùng đường dẫn bắt đầu từ `/`, nên cấu hình hiện tại dành cho website ở gốc domain; triển khai dưới một subpath cần chỉnh cả Vite base và đường dẫn asset.

Repo hiện có các file `dist/` và `node_modules/` được theo dõi từ trước. Luôn cài theo lockfile và build lại khi triển khai; không dựa vào bundle `dist/` cũ. Các commit chỉ cập nhật mã nguồn và tài liệu (`src/`, `index.html`, `README.md`), không đưa cache hay dependency cục bộ vào bản vá.
