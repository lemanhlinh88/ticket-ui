import { Component, inject } from '@angular/core';
import { SettingsService } from '@delon/theme';
import { LayoutDefaultOptions } from '@delon/theme/layout-default';

import { getInitials } from '../../shared/user-avatar/user-avatar.component';

/**
 * Khung chung của mọi trang quản trị, dựng bằng `layout-default` của @delon/theme
 * (giống LayoutBasicComponent của ng-alain). layout-default tự lo:
 * - sidebar vẽ từ MenuService (menu.ts), tự mở mục cha của trang đang mở,
 * - nút thu gọn menu, nhớ trạng thái thu gọn qua SettingsService (lưu localStorage),
 * - tự ẩn menu trên điện thoại, thanh tiến trình khi đang tải module lazy.
 * Ở đây chỉ khai báo logo, các mục trên header và khối người dùng đầu sidebar.
 */
@Component({
  selector: 'app-layout-basic',
  templateUrl: './layout-basic.component.html',
  styleUrls: ['./layout-basic.component.less']
})
export class LayoutBasicComponent {
  private readonly settings = inject(SettingsService);

  readonly options: LayoutDefaultOptions = {
    logoExpanded: './assets/logo-full.svg',
    logoCollapsed: './assets/logo.svg',
    logoLink: '/events'
  };

  get user(): { name: string; role?: string } {
    return this.settings.user as { name: string; role?: string };
  }

  get initials(): string {
    return getInitials(this.user.name ?? '');
  }
}
