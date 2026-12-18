import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NZ_I18N, vi_VN } from 'ng-zorro-antd/i18n';
import { NZ_ICONS } from 'ng-zorro-antd/icon';

import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { SHARED_DELON_MODULES } from './delon/shared-delon';
import { CountdownPipe } from './format/countdown.pipe';
import { DateTimePipe } from './format/date-time.pipe';
import { VndPipe } from './format/vnd.pipe';
import { IconComponent } from './icon/icon.component';
import { PerfectScrollbarDirective } from './scrollbar/perfect-scrollbar.directive';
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

/** Pipe định dạng dùng chung: `vnd` (tiền), `dateTime` (ngày giờ, dayjs), `countdown` (còn bao lâu). */
const SHARED_PIPES = [VndPipe, DateTimePipe, CountdownPipe];

/** Directive dùng chung: `appPerfectScrollbar` (thanh cuộn mượt, perfect-scrollbar). */
const SHARED_DIRECTIVES = [PerfectScrollbarDirective];

/**
 * Bộ component giao diện dùng chung. Module nào cần thì import SharedModule.
 * - Component tự viết (app-button, app-card…) đọc giao diện từ src/styles/tokens.less.
 *   Từ F8 chỉ còn trang Bộ giao diện và vài trang tạm dùng chúng.
 * - Component ng-zorro nhẹ (nz-button, nz-icon, nz-modal, nz-empty) được export qua SHARED_ZORRO_MODULES.
 *   Theme của mọi component ng-zorro nằm ở src/styles/ng-zorro-theme.less.
 * - Component @delon/abc dùng chung (page-header) được export qua SHARED_DELON_MODULES.
 */
@NgModule({
  declarations: [...SHARED_COMPONENTS, ...SHARED_PIPES, ...SHARED_DIRECTIVES],
  imports: [CommonModule, ...SHARED_ZORRO_MODULES, ...SHARED_DELON_MODULES],
  // Export cả CommonModule (*ngIf, async…) để module do schematic sinh ra chỉ cần import SharedModule.
  exports: [CommonModule, ...SHARED_COMPONENTS, ...SHARED_PIPES, ...SHARED_DIRECTIVES, ...SHARED_ZORRO_MODULES, ...SHARED_DELON_MODULES],
  providers: [
    // Chữ có sẵn của ng-zorro (nút "Hôm nay" trong lịch, "Không có dữ liệu"…) bằng tiếng Việt.
    { provide: NZ_I18N, useValue: vi_VN },
    // Nạp sẵn icon vào bundle thay vì tải lười từ assets/.
    { provide: NZ_ICONS, useValue: APP_ICONS }
  ]
})
export class SharedModule { }
