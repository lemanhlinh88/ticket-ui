/**
 * Sửa lỗi "Could not find any [COMPONENTS] variable" khi chạy `ng g ng-alain:...`.
 *
 * ng-alain 15 đọc file .ts bằng gói `typescript` của dự án (4.8), nhưng tìm biến COMPONENTS/routes
 * bằng hàm của @schematics/angular, hàm này duyệt cây cú pháp bằng TypeScript 4.9 đóng gói kèm.
 * Hai bản đánh số loại node khác nhau nên không tìm thấy gì.
 *
 * File này được nạp trước Angular CLI (`node -r`, xem script "g" trong package.json) và cho
 * code của ng-alain dùng cùng bản TypeScript với @schematics/angular. Không ảnh hưởng tới lúc build.
 */
const Module = require('module');
const path = require('path');

const bundledTypescript = require.resolve(
  '@schematics/angular/third_party/github.com/Microsoft/TypeScript/lib/typescript'
);
const ngAlainDir = path.dirname(require.resolve('ng-alain/package.json')) + path.sep;
const originalResolve = Module._resolveFilename;

Module._resolveFilename = function (request, parent, ...rest) {
  if (request === 'typescript' && parent && parent.filename && parent.filename.startsWith(ngAlainDir)) {
    return bundledTypescript;
  }
  return originalResolve.call(this, request, parent, ...rest);
};
