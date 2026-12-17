import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, catchError, map, of, startWith, switchMap } from 'rxjs';

import {
  ORDER_STATUS_LABELS,
  Order,
  formatVnd,
  totalAmount,
  totalQuantity
} from '../order.model';
import { OrderService } from '../order.service';

/** Trạng thái màn hình: đang tải, có đơn, không có đơn (404), hoặc lỗi khác. */
export interface OrderDetailState {
  status: 'loading' | 'loaded' | 'not-found' | 'error';
  order?: Order;
}

const HTTP_NOT_FOUND = 404;

/**
 * Chi tiết một đơn hàng. Thông tin chung hiện bằng `sv-container` / `sv` của @delon/abc:
 * sv tự chia cột theo bề rộng màn hình và canh nhãn, không cần tự viết lưới.
 * Đọc id từ URL (`/orders/detail/:id`) qua paramMap, nên đổi id trên cùng trang vẫn tải lại đúng đơn.
 */
@Component({
  selector: 'app-orders-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);

  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly formatVnd = formatVnd;
  readonly totalQuantity = totalQuantity;
  readonly totalAmount = totalAmount;

  readonly state$: Observable<OrderDetailState> = this.route.paramMap.pipe(
    map(params => params.get('id') ?? ''),
    switchMap(id =>
      this.orderService.getOrder(id).pipe(
        map(order => ({ status: 'loaded', order } as OrderDetailState)),
        catchError((error: unknown) =>
          of<OrderDetailState>({
            status: error instanceof HttpErrorResponse && error.status === HTTP_NOT_FOUND ? 'not-found' : 'error'
          })
        ),
        startWith<OrderDetailState>({ status: 'loading' })
      )
    )
  );
}
