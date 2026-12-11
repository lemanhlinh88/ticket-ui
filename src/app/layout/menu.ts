import { IconName } from '../shared/icon/icon-paths';

/** Mục con, nằm trong một mục cha có thể mở ra hoặc thu lại. */
export interface MenuChild {
  label: string;
  link: string;
}

/** Mục menu: hoặc có `link` để đi thẳng tới trang, hoặc có `children` để mở danh sách con. */
export interface MenuItem {
  label: string;
  icon: IconName;
  link?: string;
  children?: MenuChild[];
}

/** Nhóm menu có tiêu đề nhỏ phía trên, ví dụ "QUẢN LÝ". */
export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

/** Menu bên trái. Đường dẫn phải khớp với route trong app-routing.module.ts. */
export const MAIN_MENU: MenuGroup[] = [
  {
    title: 'Tổng quan',
    items: [
      { label: 'Bảng điều khiển', icon: 'dashboard', link: '/dashboard' }
    ]
  },
  {
    title: 'Quản lý',
    items: [
      {
        label: 'Sự kiện',
        icon: 'ticket',
        children: [
          { label: 'Danh sách', link: '/events' },
          { label: 'Lịch sự kiện', link: '/events/calendar' },
          { label: 'Bản đồ địa điểm', link: '/events/map' }
        ]
      },
      { label: 'Đơn hàng', icon: 'cart', link: '/orders' },
      { label: 'Khảo sát', icon: 'clipboard', link: '/surveys' },
      { label: 'Duyệt sự kiện', icon: 'check-circle', link: '/approvals' }
    ]
  },
  {
    title: 'Hệ thống',
    items: [
      { label: 'Người dùng', icon: 'users', link: '/users' },
      { label: 'Bộ giao diện', icon: 'layers', link: '/ui-kit' }
    ]
  }
];
