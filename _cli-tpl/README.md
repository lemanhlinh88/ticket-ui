# _cli-tpl — mẫu trang riêng cho schematic của ng-alain

ng-alain có sẵn lệnh sinh code: `ng-alain:module`, `ng-alain:list`, `edit`, `view`, `empty`.
Các mẫu trang có sẵn dùng `st` và `sf` (@delon/form), dự án chưa cài. Thư mục này chứa mẫu riêng
viết theo quy ước của TicketHub: `page-header`, `_HttpClient`, `inject()`, OnPush, spec có sẵn provider.

## Lệnh

```powershell
# Tạo module mới có routing: src/app/<tên>/<tên>.module.ts và <tên>-routing.module.ts
npm run g -- ng-alain:module orders
```

```powershell
# Tạo trang từ mẫu _cli-tpl/page: src/app/orders/list/list.component.*,
# tự thêm OrdersListComponent vào COMPONENTS và route 'list' vào orders-routing.module.ts
npm run g -- ng-alain:tpl page list -m=orders --modal=false
```

Thêm `--dry-run` để xem trước file sẽ tạo mà không ghi gì.

## Vì sao dùng `npm run g` thay cho `ng g`

`ng g ng-alain:tpl ...` báo lỗi `Could not find any [COMPONENTS] variable`. ng-alain 15 đọc file bằng
gói `typescript` của dự án (4.8), nhưng tìm biến bằng hàm của `@schematics/angular`, hàm đó duyệt
cây cú pháp bằng TypeScript 4.9 đóng gói kèm. Hai bản đánh số loại node khác nhau nên không tìm thấy.
Script `g` nạp `use-schematics-typescript.js` trước Angular CLI để ng-alain dùng chung bản 4.9.
`ng-alain:module` không sửa file có sẵn nên `ng g` thường cũng chạy được.

`--modal=false` là bắt buộc: schema của lệnh `tpl` đòi tham số `modal` mà không có giá trị mặc định.

## Cấu trúc mẫu

- `page/`: tên mẫu, là tham số đầu tiên sau `tpl`.
- `__path__`, `__name@dasherize@if-flat__`, `__name@dasherize__`: biến trong tên file của Angular schematics.
- File `.template` dùng cú pháp EJS: `<%= componentName %>`, `<%= selector %>`, `<%= dasherize(name) %>`, `<%= module %>`.
- Thư mục gốc chứa các module lấy từ `routesRoot` trong `ng-alain.json` (`src/app`).
- Module sinh ra import `SharedModule` từ `@shared` (alias trong `tsconfig.json`).
