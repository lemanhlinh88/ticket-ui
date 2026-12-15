import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzModalModule } from 'ng-zorro-antd/modal';

/**
 * Module ng-zorro nhẹ, dùng ở nhiều nơi kể cả khung layout (nạp ngay khi mở app).
 * SharedModule export danh sách này, giống `SHARED_ZORRO_MODULES` của ng-alain.
 *
 * Module nặng (table, form, date-picker…) KHÔNG để ở đây: AppModule import SharedModule nên
 * mọi thứ ở đây vào bundle chính. Module tính năng nào cần thì tự import, để code của chúng
 * nằm trong chunk lazy-load của module đó (xem EVENTS_ZORRO_MODULES).
 * Mỗi module cần style tương ứng trong src/styles/ng-zorro-theme.less.
 */
export const SHARED_ZORRO_MODULES = [NzButtonModule, NzEmptyModule, NzIconModule, NzModalModule];
