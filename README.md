# ticket-ui – Frontend TicketHub (Angular 15)

Dự án học theo kế hoạch "Kế hoạch học TicketHub". Phiên bản giống qa-ui: Angular 15, RxJS ~7.5, TypeScript ~4.8, style LESS.

## Chạy

```bash
npm install
npm start
```

Mở http://localhost:8125. Mọi request `/api/...` được chuyển sang backend `http://localhost:5180` (xem `proxy.conf.js`), nên cần chạy ticket-api cùng lúc khi tới bước F3.

Chưa chạy được backend thì dùng API giả lập (F4):

```bash
npm run start:mock
```

Lúc này API nào có trong thư mục `_mock/` (hiện là `/api/v1/events`) do mock trả lời ngay trong trình duyệt, với độ trễ giả 600 ms; API chưa mock thì đi tiếp qua proxy sang ticket-api như `npm start`, nên chỉ cần bật backend khi dùng tới API đó (xem `src/environments/environment.mock.ts`). Dữ liệu nằm trong trình duyệt, tải lại trang là về bộ mẫu. Gõ `loi-500` vào ô tìm kiếm để thử màn hình báo lỗi. Bản build production không chứa mock.

Build và test:

```bash
npm run build
npm test
```

## Ghi chú cấu hình

- `overrides` trong `package.json` khóa `@types/node` ở bản 18. Bản mới dùng cú pháp TypeScript 4.8 không hiểu và làm build lỗi.
- `skipLibCheck: true` trong `tsconfig.json` để bỏ qua kiểm tra kiểu của thư viện, giống các dự án ng-alain.

## ng-zorro-antd (F7)

- Trang sự kiện, form tạo sự kiện, modal chi tiết và giỏ vé dùng ng-zorro-antd 15. Trang sự kiện có hai kiểu xem: Thẻ (`nz-card`) và Bảng (`nz-table`, phân trang và sắp xếp ngay trên trình duyệt).
- Theme nằm ở `src/styles/ng-zorro-theme.less`: chỉ nạp style của component đang dùng, rồi ghi đè biến LESS (`@primary-color`…) cho khớp `src/styles/tokens.less`. Đổi màu chính thì sửa cả hai file. Dùng component ng-zorro mới thì thêm `@import` style của nó vào file này.
- Module nhẹ, dùng cả ở khung layout (button, icon, modal, empty), được export từ `SharedModule` (`src/app/shared/ng-zorro/shared-zorro.ts`). Module nặng chỉ trang sự kiện dùng nằm ở `src/app/events/events-zorro.ts`, để chúng vào chunk lazy-load chứ không vào bundle chính.
- Icon nạp sẵn vào bundle (`src/app/shared/ng-zorro/ng-zorro-icons.ts`). Dùng icon mới thì thêm vào danh sách, nếu không trình duyệt sẽ báo lỗi 404 khi tải icon.
- Ngân sách bundle ban đầu trong `angular.json` được nâng lên 1.5mb (cảnh báo) và 2mb (lỗi), vì CSS của ng-zorro và phần lõi modal/animation làm bundle tăng từ ~380 KB lên ~1,1 MB (khi tải về đã nén còn ~220 KB). Phân tích kỹ bundle để dành cho F33.
- Khung layout (sidebar, header) và các component tự viết (`app-button`, `app-card`…) giữ nguyên. Tới F8 sẽ thay bằng ng-alain.

## Bước tiếp theo

F8: thay khung layout (sidebar, header, menu, breadcrumb) bằng ng-alain + @delon/theme (`ng add ng-alain@15`).

## Kế hoạch học

Xem [docs/KE-HOACH.md](docs/KE-HOACH.md).
