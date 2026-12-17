import { Injectable, inject } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';

import { Order } from './order.model';

/**
 * Đường dẫn API đơn hàng. ticket-api chưa có API này (mới tới bước B1: sự kiện),
 * nên hiện chỉ chạy được với `npm run start:mock`; xem _mock/_orders.ts.
 */
export const ORDERS_API_URL = '/api/v1/orders';

/** Nơi duy nhất các component lấy dữ liệu đơn hàng. Cách dùng `_HttpClient` giống EventService. */
@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(_HttpClient);

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(ORDERS_API_URL);
  }

  /** API trả 404 nếu không có đơn này. */
  getOrder(id: string): Observable<Order> {
    return this.http.get<Order>(`${ORDERS_API_URL}/${encodeURIComponent(id)}`);
  }
}
