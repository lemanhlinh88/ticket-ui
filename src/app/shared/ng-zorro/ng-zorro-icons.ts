import { IconDefinition } from '@ant-design/icons-angular';
import {
  AppstoreOutline,
  AuditOutline,
  BarChartOutline,
  BellOutline,
  BgColorsOutline,
  CalendarOutline,
  DashboardOutline,
  DeleteOutline,
  EnvironmentOutline,
  EyeOutline,
  FormOutline,
  FullscreenExitOutline,
  FullscreenOutline,
  LogoutOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  MinusOutline,
  PlusOutline,
  ReloadOutline,
  ScheduleOutline,
  SearchOutline,
  ShoppingCartOutline,
  ShoppingOutline,
  TableOutline,
  TeamOutline,
  UserOutline
} from '@ant-design/icons-angular/icons';

/**
 * Icon ng-zorro mà app dùng (`<span nz-icon nzType="search"></span>`, `icon: 'anticon-team'` trong menu.ts),
 * nạp sẵn vào bundle. Icon không có trong danh sách sẽ bị tải lười từ assets/ lúc chạy và báo lỗi 404,
 * nên dùng icon mới thì thêm vào đây. Icon nội bộ của ng-zorro (nút đóng modal, mũi tên phân trang…)
 * và của @delon/theme (nút thu gọn menu…) đã được hai thư viện tự nạp.
 */
export const APP_ICONS: IconDefinition[] = [
  // Menu bên trái
  DashboardOutline,
  ScheduleOutline,
  ShoppingOutline,
  BarChartOutline,
  FormOutline,
  AuditOutline,
  TeamOutline,
  BgColorsOutline,
  // Header (menu-fold / menu-unfold: nút thu gọn menu của layout-default)
  MenuFoldOutline,
  MenuUnfoldOutline,
  BellOutline,
  FullscreenOutline,
  FullscreenExitOutline,
  UserOutline,
  LogoutOutline,
  // Trang sự kiện, giỏ vé
  AppstoreOutline,
  CalendarOutline,
  DeleteOutline,
  EnvironmentOutline,
  EyeOutline,
  MinusOutline,
  PlusOutline,
  ReloadOutline,
  SearchOutline,
  ShoppingCartOutline,
  TableOutline
];
