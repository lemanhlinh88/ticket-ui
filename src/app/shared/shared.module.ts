import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NZ_I18N, vi_VN } from 'ng-zorro-antd/i18n';
import { NZ_ICONS } from 'ng-zorro-antd/icon';

import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { IconComponent } from './icon/icon.component';
import { APP_ICONS } from './ng-zorro/ng-zorro-icons';
import { SHARED_ZORRO_MODULES } from './ng-zorro/shared-zorro';
import { ButtonComponent } from './ui/button/button.component';
import { CardComponent } from './ui/card/card.component';
import { InputComponent } from './ui/input/input.component';
import { ModalComponent } from './ui/modal/modal.component';
import { UserAvatarComponent } from './user-avatar/user-avatar.component';

const SHARED_COMPONENTS = [
  IconComponent,
  UserAvatarComponent,
  ButtonComponent,
  InputComponent,
  CardComponent,
  ModalComponent,
  ComingSoonComponent
];

/**
 * Bộ component giao diện dùng chung. Module nào cần thì import SharedModule.
 * - Component tự viết (app-button, app-card…) đọc giao diện từ src/styles/tokens.less.
 *   Từ F7 chỉ còn khung layout và trang Bộ giao diện dùng chúng; F8 thay khung layout bằng ng-alain.
 * - Component ng-zorro nhẹ (nz-button, nz-icon, nz-modal, nz-empty) được export qua SHARED_ZORRO_MODULES.
 *   Theme của mọi component ng-zorro nằm ở src/styles/ng-zorro-theme.less.
 */
@NgModule({
  declarations: SHARED_COMPONENTS,
  imports: [CommonModule, ...SHARED_ZORRO_MODULES],
  exports: [...SHARED_COMPONENTS, ...SHARED_ZORRO_MODULES],
  providers: [
    // Chữ có sẵn của ng-zorro (nút "Hôm nay" trong lịch, "Không có dữ liệu"…) bằng tiếng Việt.
    { provide: NZ_I18N, useValue: vi_VN },
    // Nạp sẵn icon vào bundle thay vì tải lười từ assets/.
    { provide: NZ_ICONS, useValue: APP_ICONS }
  ]
})
export class SharedModule { }
