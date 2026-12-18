import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { Observable, catchError, map, of, startWith } from 'rxjs';

import { OrderService } from '../../orders/order.service';
import { AG_GRID_LOCALE_VI } from '../../shared/ag-grid/ag-grid-locale-vi';
import { formatVnd } from '../../shared/format/format';
import { RevenueRow, toRevenueRows } from './revenue-rows';

/** Hai cách xem: nhóm theo sự kiện (mở ra thấy từng đơn), hoặc pivot (trạng thái thành cột). */
export type RevenueViewMode = 'group' | 'pivot';

export interface RevenueState {
  status: 'loading' | 'loaded' | 'error';
  rows: RevenueRow[];
}

/**
 * Báo cáo doanh thu bằng tính năng enterprise của ag-grid: nhóm dòng (row grouping), tính tổng (aggregation) và pivot.
 * Khác trang quản lý sự kiện, dữ liệu ở đây tải một lần rồi để ag-grid xử lý trong trình duyệt (client-side row model);
 * nhóm và pivot chạy trên dữ liệu đã có sẵn nên không cần server tính.
 */
@Component({
  selector: 'app-revenue',
  templateUrl: './revenue.component.html',
  styleUrls: ['./revenue.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RevenueComponent {
  private readonly orderService = inject(OrderService);

  readonly localeText = AG_GRID_LOCALE_VI;
  mode: RevenueViewMode = 'group';

  readonly columnDefs: ColDef<RevenueRow>[] = [
    // rowGroup: nhóm theo cột này; hide: nhóm đã có cột riêng (autoGroupColumnDef) nên ẩn cột gốc.
    { field: 'eventName', headerName: 'Sự kiện', rowGroup: true, hide: true },
    { field: 'orderCode', headerName: 'Mã đơn' },
    { field: 'customerName', headerName: 'Khách hàng' },
    // pivot: khi bật chế độ pivot, mỗi giá trị khác nhau của cột này thành một cột.
    { field: 'status', headerName: 'Trạng thái', pivot: true },
    { field: 'quantity', headerName: 'Số vé', aggFunc: 'sum', type: 'rightAligned' },
    {
      field: 'revenue',
      headerName: 'Doanh thu',
      aggFunc: 'sum',
      type: 'rightAligned',
      valueFormatter: params => formatVnd(params.value ?? 0)
    }
  ];

  readonly defaultColDef: ColDef<RevenueRow> = {
    sortable: true,
    resizable: true,
    flex: 1,
    minWidth: 120,
    // Cho phép kéo cột vào khung "Nhóm theo", "Giá trị", "Cột pivot" ở thanh bên.
    enableRowGroup: true,
    enablePivot: true,
    enableValue: true
  };

  /** Thanh bên chỉ có khung chọn cột; không đặt defaultToolPanel nên mặc định đóng, bấm nút "Cột" để mở. */
  readonly sideBar = { toolPanels: ['columns'] };

  readonly autoGroupColumnDef: ColDef<RevenueRow> = { headerName: 'Sự kiện', minWidth: 280 };

  readonly state$: Observable<RevenueState> = this.orderService.getOrders().pipe(
    map(orders => ({ status: 'loaded', rows: toRevenueRows(orders) } as RevenueState)),
    catchError(() => of<RevenueState>({ status: 'error', rows: [] })),
    startWith<RevenueState>({ status: 'loading', rows: [] })
  );

  get isPivot(): boolean {
    return this.mode === 'pivot';
  }
}