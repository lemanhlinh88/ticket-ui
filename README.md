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
- Theme ghi đè biến LESS nằm ở `src/styles/theme.less` (từ F8), nạp sau cùng trong `src/styles.less`.

## ng-alain + @delon/theme (F8)

- Khung trang là `layout-default` của @delon/theme (`src/app/layout/basic/`): sidebar có nút thu gọn, header có ô tìm kiếm, giỏ vé (`header-cart`) và menu tài khoản (`header-user`). Khung tự viết ở F1 đã bỏ.
- Menu khai báo một chỗ ở `src/app/layout/menu.ts`. Sidebar, breadcrumb (`page-header`) và tiêu đề tab (`Đơn hàng · TicketHub`) đều đọc từ đây.
- `StartupService` (`src/app/core/startup/`) chạy lúc khởi động (APP_INITIALIZER): nạp tên app, người dùng, quyền (ACL, tạm cho phép hết) và menu. Người dùng tạm viết cứng, tới F13 lấy từ đăng nhập.
- `EventService` dùng `_HttpClient` của delon: truyền tham số bằng object và có cờ `loading`. Request được gửi sau `delay(0)`, nên test phải dùng `fakeAsync` + `tick()`.
- Style: `src/styles/delon-theme.less` chỉ nạp phần delon đang dùng (không nạp `@delon/form`, `reuse-tab`… vì chưa cài). Biến theme ghi đè ở `src/styles/theme.less`.
- Sinh code bằng schematic của ng-alain: `npm run g -- ng-alain:module <tên>` và `npm run g -- ng-alain:tpl page <tên> -m=<module> --modal=false` với mẫu riêng trong `_cli-tpl/` (xem `_cli-tpl/README.md`, có giải thích vì sao không dùng thẳng `ng g`). Module `orders` (`/orders/list`) được sinh theo cách này, chờ F9 làm bảng đơn hàng.
- Alias `@shared` (`tsconfig.json`) trỏ tới `src/app/shared/index.ts`, theo cấu trúc ng-alain.

## Bước tiếp theo

F9: @delon/abc (`st`, `se`, `sv`) — bảng đơn hàng bằng `st` trong module `orders`, trang chi tiết bằng `sv`.

## Kế hoạch học

Xem [docs/KE-HOACH.md](docs/KE-HOACH.md).
