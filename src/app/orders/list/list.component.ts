import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { _HttpClient } from '@delon/theme';

/** Sinh bởi `ng g ng-alain:tpl page list -m=orders` (mẫu _cli-tpl/page). */
@Component({
  selector: 'app-orders-list',
  templateUrl: './list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersListComponent {
  /** Gọi API qua `_HttpClient` (giống EventService). Hiện chưa dùng tới. */
  protected readonly http = inject(_HttpClient);
}
