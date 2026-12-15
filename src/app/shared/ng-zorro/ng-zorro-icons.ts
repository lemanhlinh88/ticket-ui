import { IconDefinition } from '@ant-design/icons-angular';
import {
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
} from '@ant-design/icons-angular/icons';

/**
 * Icon ng-zorro mà app dùng (`<span nz-icon nzType="search"></span>`), nạp sẵn vào bundle.
 * Icon không có trong danh sách sẽ bị tải lười từ assets/ lúc chạy và báo lỗi 404, nên dùng icon mới
 * thì thêm vào đây. Icon nội bộ của ng-zorro (nút đóng modal, mũi tên phân trang…) đã được ng-zorro tự nạp.
 */
export const APP_ICONS: IconDefinition[] = [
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
