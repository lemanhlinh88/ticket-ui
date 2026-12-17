import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { STColumn, STPage } from '@delon/abc/st';
import { Observable, catchError, map, of, startWith } from 'rxjs';

import { formatDateTime, formatVnd } from '../../shared/format/format';
import { ORDER_STATUS_LABELS, Order, OrderStatus, totalAmount, totalQuantity } from '../order.model';
import { OrderService } from '../order.service';

/** Số dòng mỗi trang của bảng đơn hàng. */
export const ORDER_TABLE_PAGE_SIZE = 5;

/** Một dòng của bảng: đơn hàng kèm hai số tính sẵn để cột chỉ việc hiện. */
export interface OrderRow {
  id: string;
  code: string;
  customerName: string;
  createdAt: string;
  status: OrderStatus;
  quantity: number;
  amount: number;
}

/** Mọi thứ template cần để vẽ bảng, gom vào một object để dùng một async pipe duy nhất. */
export interface OrderListState {
  status: 'loading' | 'loaded' | 'error';
  rows: OrderRow[];
}

function toRow(order: Order): OrderRow {
  return {
    id: order.id,
    code: order.code,
    customerName: order.customerName,
    createdAt: order.createdAt,
    status: order.status,
    quantity: totalQuantity(order),
    amount: totalAmount(order)
  };
}

/** Badge của cột trạng thái, lấy từ ORDER_STATUS_LABELS để danh sách và trang chi tiết dùng chung chữ và màu. */
const STATUS_BADGE = Object.fromEntries(
  Object.entries(ORDER_STATUS_LABELS).map(([status, label]) => [status, { text: label.text, color: label.color }])
);

/**
 * Danh sách đơn hàng, vẽ bằng `st` của @delon/abc.
 * Chỉ cần khai báo cột (`columns`) và đưa dữ liệu vào `[data]`; st lo phân trang, sắp xếp,
 * định dạng ngày, badge và nút thao tác, thay cho việc tự viết <table> như trang sự kiện.
 */
@Component({
  selector: 'app-orders-list',
  templateUrl: './list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersListComponent {
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  readonly page: STPage = { front: true, show: true, showSize: false, placement: 'right' };
  readonly pageSize = ORDER_TABLE_PAGE_SIZE;

  readonly columns: STColumn[] = [
    {
      title: 'Mã đơn',
      index: 'code',
      type: 'link',
      sort: { compare: (a, b) => a['code'].localeCompare(b['code']) },
      click: row => this.openDetail(row['id'])
    },
    { title: 'Khách hàng', index: 'customerName' },
    {
      title: 'Ngày đặt',
      index: 'createdAt',
      format: row => formatDateTime(row['createdAt']),
      sort: { compare: (a, b) => a['createdAt'].localeCompare(b['createdAt']), default: 'descend' }
    },
    { title: 'Số vé', index: 'quantity', className: 'text-right', width: 90 },
    {
      title: 'Tổng tiền',
      index: 'amount',
      className: 'text-right',
      format: row => formatVnd(row['amount']),
      sort: { compare: (a, b) => a['amount'] - b['amount'] }
    },
    {
      title: 'Trạng thái',
      index: 'status',
      type: 'badge',
      badge: STATUS_BADGE,
      filter: {
        menus: Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => ({ text: label.text, value })),
        fn: (filter, row) => row['status'] === filter['value']
      }
    },
    { title: 'Thao tác', buttons: [{ text: 'Xem', click: row => this.openDetail(row['id']) }] }
  ];

  readonly state$: Observable<OrderListState> = this.orderService.getOrders().pipe(
    map(orders => ({ status: 'loaded', rows: orders.map(toRow) } as OrderListState)),
    catchError(() => of<OrderListState>({ status: 'error', rows: [] })),
    startWith<OrderListState>({ status: 'loading', rows: [] })
  );

  private openDetail(id: string): void {
    void this.router.navigate(['/orders/detail', id]);
  }
}
