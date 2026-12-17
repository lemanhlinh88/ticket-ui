import { PageHeaderModule } from '@delon/abc/page-header';

/**
 * Module @delon/abc dùng ở nhiều trang, giống `SHARED_DELON_MODULES` của ng-alain.
 * SharedModule export danh sách này. Chỉ để module nhẹ ở đây: st (bảng) và sv nặng hơn nên
 * được import thẳng vào OrdersModule (lazy-load), không đưa vào bundle chính.
 */
export const SHARED_DELON_MODULES = [PageHeaderModule];
