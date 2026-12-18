import { Menu } from '@delon/theme';

/**
 * Menu bên trái, theo định dạng `Menu` của @delon/theme.
 * StartupService nạp mảng này vào MenuService lúc app khởi động. Từ đó:
 * - sidebar (layout-default-nav) vẽ menu,
 * - page-header dựng breadcrumb và tiêu đề trang,
 * - TitleService lấy tên trang cho tab trình duyệt,
 * đều đọc từ một chỗ này.
 *
 * Quy ước của delon:
 * - Mục cấp 1 có `group: true` là tiêu đề nhóm ("Quản lý"), không bấm được.
 * - `icon: 'anticon-xxx'` là icon ng-zorro tên xxx; icon phải có trong ng-zorro-icons.ts.
 * - `link` phải khớp route trong app-routing.module.ts.
 * Từ F14, thêm `acl` để ẩn mục theo vai trò người dùng.
 */
export const MAIN_MENU: Menu[] = [
  {
    text: 'Tổng quan',
    group: true,
    children: [{ text: 'Bảng điều khiển', icon: 'anticon-dashboard', link: '/dashboard' }]
  },
  {
    text: 'Quản lý',
    group: true,
    children: [
      {
        text: 'Sự kiện',
        icon: 'anticon-schedule',
        children: [
          { text: 'Danh sách', link: '/events' },
          { text: 'Quản lý', link: '/events/manage' },
          { text: 'Lịch sự kiện', link: '/events/calendar' },
          { text: 'Bản đồ địa điểm', link: '/events/map' }
        ]
      },
      { text: 'Đơn hàng', icon: 'anticon-shopping', link: '/orders/list' },
      { text: 'Doanh thu', icon: 'anticon-bar-chart', link: '/reports/revenue' },
      { text: 'Khảo sát', icon: 'anticon-form', link: '/surveys' },
      { text: 'Duyệt sự kiện', icon: 'anticon-audit', link: '/approvals' }
    ]
  },
  {
    text: 'Hệ thống',
    group: true,
    children: [
      { text: 'Người dùng', icon: 'anticon-team', link: '/users' },
      { text: 'Bộ giao diện', icon: 'anticon-bg-colors', link: '/ui-kit' }
    ]
  }
];
