import { APP_INITIALIZER, Injectable, Provider, inject } from '@angular/core';
import { ACLService } from '@delon/acl';
import { MenuService, SettingsService, TitleService } from '@delon/theme';
import { Observable, of } from 'rxjs';

import { MAIN_MENU } from '../../layout/menu';

/** Tên app: hiện cạnh logo và cuối tiêu đề tab trình duyệt ("Danh sách · TicketHub"). */
export const APP_NAME = 'TicketHub';

/** Người dùng đang đăng nhập. Tạm viết cứng; tới F13 sẽ lấy từ token đăng nhập. */
export const DEMO_USER = {
  name: 'Nguyễn Văn An',
  email: 'an.nguyen@tickethub.vn',
  role: 'Ban tổ chức'
};

/**
 * Chạy một lần trước khi app hiện ra (APP_INITIALIZER), giống StartupService của ng-alain:
 * nạp thông tin app, người dùng, quyền và menu vào các service của @delon/theme.
 * Hiện dữ liệu viết cứng; khi có backend (B7) sẽ gọi API lấy người dùng và menu theo quyền.
 */
@Injectable({ providedIn: 'root' })
export class StartupService {
  private readonly settings = inject(SettingsService);
  private readonly menuService = inject(MenuService);
  private readonly titleService = inject(TitleService);
  private readonly aclService = inject(ACLService);

  load(): Observable<void> {
    this.settings.setApp({ name: APP_NAME, description: 'Tổ chức sự kiện và bán vé' });
    this.settings.setUser(DEMO_USER);
    // Chưa có phân quyền (F14): cho phép mọi thứ để menu không bị ẩn mục nào.
    this.aclService.setFull(true);
    this.menuService.add(MAIN_MENU);
    this.titleService.suffix = APP_NAME;
    this.titleService.separator = ' · ';
    return of(undefined);
  }
}

/** Đăng ký StartupService.load() chạy lúc khởi động. Angular chờ Observable xong mới vẽ app. */
export function provideStartup(): Provider {
  return {
    provide: APP_INITIALIZER,
    useFactory: (startup: StartupService) => () => startup.load(),
    deps: [StartupService],
    multi: true
  };
}
