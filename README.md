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

## Bước tiếp theo

F1: thay `src/app/app.component.html` bằng trang danh sách sự kiện với dữ liệu cứng.
F7–F8 mới thêm ng-zorro-antd và ng-alain (`ng add ng-alain@15`).

## Kế hoạch học

Xem [docs/KE-HOACH.md](docs/KE-HOACH.md).
