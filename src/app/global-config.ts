import { AlainConfig } from '@delon/util/config';

/**
 * Cấu hình chung cho mọi thư viện @delon (giống global-config.module.ts của ng-alain).
 * Mỗi môi trường có thể thêm cấu hình riêng qua `environment.alain` (ví dụ `mock` khi chạy start:mock);
 * AppModule gộp hai phần thành một ALAIN_CONFIG.
 */
export const GLOBAL_ALAIN_CONFIG: AlainConfig = {
  // Breadcrumb của page-header: mục đầu tiên là "Trang chủ" trỏ về danh sách sự kiện.
  pageHeader: { home: 'Trang chủ', homeLink: '/events', recursiveBreadcrumb: true },
  // _HttpClient bỏ tham số có giá trị null/undefined khỏi URL: get(url, { search: null }) gửi `url` trơn.
  themeHttp: { nullValueHandling: 'ignore' }
};
