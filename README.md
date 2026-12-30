# Diminn — Portfolio

Portfolio tương tác của **Lê Hoàng Duy Minh**, giới thiệu định hướng Data Engineering & AI, các dự án, hồ sơ, kỹ năng, chứng chỉ và thông tin liên hệ. Giao diện hỗ trợ tiếng Việt/Anh và chuyển từ ảnh hero sang màn hình laptop bằng animation.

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
- `src/components/ValmonteStage.tsx`: điều phối hero, laptop, chuyển dự án, wheel/touch/bàn phím và resize.
- `src/components/LaptopProjectScreen.tsx`: màn hình dự án đang được xem.
- `src/components/StudioDrawer.tsx`: hồ sơ, kỹ năng, chứng chỉ, cuộc thi & hackathon, liên hệ.
- `src/components/CompetitionCard.tsx`: thẻ cuộc thi/hackathon tái sử dụng (ẩn các trường tùy chọn chưa có dữ liệu xác minh).
- `src/components/ProjectCaseStudyModal.tsx`: nội dung chi tiết dự án.
- `src/components/DeferredOverlay.tsx`: trạng thái tải/lỗi khi mở nội dung được tải riêng.
- `src/data/portfolioData.ts`, `portfolioDataVi.ts`: nội dung tiếng Anh/Việt (bao gồm danh sách cuộc thi).
- `src/i18n/`: ngôn ngữ và nhãn giao diện.
- `src/index.css`: bố cục desktop/mobile và hiệu ứng.
- `public/`: ảnh hero, video laptop, avatar, favicon và CV.

## Điều khiển

- Cuộn xuống hoặc vuốt lên: vào laptop/chuyển sang dự án tiếp theo.
- Cuộn lên hoặc vuốt xuống: về dự án trước; từ dự án đầu tiên sẽ trở về hero.
- Trong cảnh laptop, vuốt ngang cũng chuyển dự án.
- `ArrowDown`, `PageDown`, `Space`: tiến; `ArrowUp`, `PageUp`: lùi.
- `ArrowLeft`/`ArrowRight`: chuyển dự án trong cảnh laptop.
- Các nút điều hướng và màn hình laptop cũng có thể dùng để chuyển cảnh.
- `Escape` đóng drawer hoặc chi tiết dự án đã mở.
- Nút VI/EN đổi ngôn ngữ; lựa chọn được lưu ở trình duyệt.

## Tối ưu animation mobile và desktop

### Giảm công việc render mỗi khung hình

Gradient mask của ảnh hero/laptop được giữ cố định theo lớp ảnh và breakpoint. Không nội suy các custom property kế thừa (`--m0`, `--mt`, `--mb`, `--ms`) trong lúc chuyển cảnh: cách cũ khiến trình duyệt phải tính lại style và vẽ lại các lớp ảnh lớn liên tục. Chuyển động chính vẫn dùng transform/opacity, giữ bố cục và hình ảnh đích.

Chỉ màn hình dự án đang xem được dựng trong DOM. Hai dự án còn lại không còn nằm ẩn bên dưới. `will-change` của các lớp ảnh lớn chỉ được bật khi chuyển cảnh; sự kiện resize được gom vào một lần xử lý mỗi animation frame.

Hiệu ứng đung đưa thẻ được tạm dừng khi tab bị ẩn hoặc người xem mở drawer/modal. Gợi ý cuộn dừng animation khi bị ẩn. Các bản hero desktop/mobile hủy animation cũ trước khi chạy lại để tránh tích lũy animation trên bản đang ẩn.

### Tải nội dung theo nhu cầu

Drawer hồ sơ và modal chi tiết được tách thành các chunk tải khi người xem mở chúng. Sau khi tải, component vẫn được giữ để animation đóng hoạt động bình thường. Nếu tải chậm hoặc lỗi, giao diện có trạng thái thông báo và nút đóng; lỗi tải không làm mất toàn bộ portfolio.

### Chuyển cảnh có đường dự phòng

Video dùng preload của trình duyệt. Scene chờ phát video và khung hình giải mã trước khi chuyển; giữ khung hình cuối trong đoạn hòa sang ảnh laptop tĩnh. Nếu video chưa sẵn sàng, phát bị từ chối hoặc bị kẹt, scene dùng đường hòa ảnh dự phòng. Chế độ `prefers-reduced-motion` bỏ chuyển động không cần thiết. Resize sử dụng cảnh đích kể cả khi scene chưa hoàn tất.

## Kết quả đo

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

1. Chạy `npm run build`; mở `npm run preview`.
2. Kiểm tra 1440×900, 1280×720, 820×1180, 390×844, 375×667 và 844×390.
3. Đi hero → dự án 1 → dự án 2 → dự án 1 → hero, rồi lặp lại; thử cuộn liên tiếp trong khi scene đang bận.
4. Vuốt mobile, dùng bàn phím và đổi kích thước khi đang chuyển cảnh. Kiểm tra không có chữ hero chồng lên laptop khi qua breakpoint 820 px.
5. Mở/đóng hồ sơ, liên hệ, chi tiết dự án; đổi VI/EN. Kiểm tra animation đóng và tương tác sau khi đóng.
6. Bật Reduced Motion trong công cụ mô phỏng; chặn request `laptop-spin.mp4` hoặc thử mạng chậm để kiểm tra đường dự phòng.
7. Trong DevTools Performance, bật CPU throttling 4×, ghi một lượt chuyển hero → laptop và so sánh Paint/Layout/Recalculate Style. Trong Network, kiểm tra drawer/modal không tải trước khi mở.

Build TypeScript/Vite và 12 kịch bản scene/responsive đã qua kiểm tra, cùng với vuốt mobile, bàn phím, mở/đóng overlay, đổi ngôn ngữ và khả năng phục hồi khi chunk overlay tải lỗi. Các luồng được kiểm tra bằng công cụ trình duyệt có sẵn ngoài repository; không thêm dependency kiểm thử vào dự án. Safari/Firefox và hiệu năng trên điện thoại vật lý vẫn cần xác nhận riêng trước khi đưa ra cam kết về tốc độ trên các thiết bị đó.

## Nội dung và triển khai

Cập nhật cả `portfolioData.ts` và `portfolioDataVi.ts` khi thay nội dung dự án. Thay CV/ảnh trong `public/` và kiểm tra đường dẫn tương ứng.

Triển khai lên static hosting bằng lệnh build `npm run build`, thư mục xuất bản `dist/`. Các asset hiện dùng đường dẫn bắt đầu từ `/`, nên cấu hình hiện tại dành cho website ở gốc domain; triển khai dưới một subpath cần chỉnh cả Vite base và đường dẫn asset.

Repo hiện có các file `dist/` và `node_modules/` được theo dõi từ trước. Luôn cài theo lockfile và build lại khi triển khai; không dựa vào bundle `dist/` cũ. Commit tối ưu chỉ cập nhật mã nguồn và README, không đưa cache hay dependency cục bộ vào bản vá.
