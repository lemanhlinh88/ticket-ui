import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SettingsService } from '@delon/theme';

import { getInitials } from '../../shared/user-avatar/user-avatar.component';

/** Ảnh đại diện và tên người dùng trên header; bấm mở menu tài khoản (nz-dropdown). */
@Component({
  selector: 'header-user',
  template: `
    <div
      layout-default-header-item-trigger
      class="header-user"
      nz-dropdown
      nzTrigger="click"
      nzPlacement="bottomRight"
      [nzDropdownMenu]="userMenu"
    >
      <nz-avatar nzSize="small" class="header-user__avatar" [nzText]="initials"></nz-avatar>
      <span class="header-user__name hidden-mobile">{{ user.name }}</span>
    </div>
    <nz-dropdown-menu #userMenu="nzDropdownMenu">
      <ul nz-menu class="header-user__menu">
        <li nz-menu-item nzDisabled><span nz-icon nzType="user"></span> {{ user.role }}</li>
        <li nz-menu-divider></li>
        <!-- Đăng nhập, đăng xuất làm ở F13 (@delon/auth). -->
        <li nz-menu-item nzDisabled title="Làm ở bước F13"><span nz-icon nzType="logout"></span> Đăng xuất</li>
      </ul>
    </nz-dropdown-menu>
  `,
  styles: [
    `
      .header-user__avatar {
        margin-right: 8px;
        background: rgba(255, 255, 255, 0.25);
      }
      .header-user__menu {
        min-width: 180px;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderUserComponent {
  private readonly settings = inject(SettingsService);

  get user(): { name: string; role?: string } {
    return this.settings.user as { name: string; role?: string };
  }

  get initials(): string {
    return getInitials(this.user.name ?? '');
  }
}
