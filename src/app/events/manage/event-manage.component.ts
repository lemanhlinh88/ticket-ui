import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, inject } from '@angular/core';
import { ColDef, GridApi, GridReadyEvent, IDatasource, IGetRowsParams } from 'ag-grid-community';
import { Subject, takeUntil } from 'rxjs';

import { AG_GRID_LOCALE_VI } from '../../shared/ag-grid/ag-grid-locale-vi';
import { formatVnd } from '../../shared/format/format';
import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';
import { toEventPageQuery } from './event-grid-query';
import { EventStartsCellComponent } from './event-starts-cell.component';

/** Số dòng mỗi trang. Cũng là kích thước một khối ag-grid tải về mỗi lần gọi API. */
export const EVENT_GRID_PAGE_SIZE = 5;

/** Chữ hiện ở ô giá khi sự kiện miễn phí. */
const FREE_LABEL = 'Miễn phí';

/**
 * Trang quản lý sự kiện: bảng ag-grid lọc, sắp xếp và phân trang ở server (infinite row model).
 *
 * Cách hoạt động: ag-grid không giữ danh sách. Mỗi lần cần dòng mới (mở trang, đổi trang, đổi sắp xếp,
 * đổi bộ lọc) nó gọi `datasource.getRows` kèm "dòng thứ mấy tới dòng thứ mấy, sắp xếp, lọc".
 * Ta đổi yêu cầu đó thành query API (toEventPageQuery), rồi trả kết quả bằng `successCallback(dòng, tổng)`.
 * Cần "tổng" để ag-grid biết có bao nhiêu trang.
 */
@Component({
  selector: 'app-event-manage',
  templateUrl: './event-manage.component.html',
  styleUrls: ['./event-manage.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventManageComponent implements OnDestroy {
  private readonly eventService = inject(EventService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly destroyed$ = new Subject<void>();
  private gridApi?: GridApi<TicketEvent>;

  readonly pageSize = EVENT_GRID_PAGE_SIZE;
  readonly localeText = AG_GRID_LOCALE_VI;
  loadError = false;

  readonly columnDefs: ColDef<TicketEvent>[] = [
    {
      colId: 'name',
      headerName: 'Tên sự kiện',
      field: 'name',
      flex: 2,
      minWidth: 220,
      filter: 'agTextColumnFilter',
      filterParams: { filterOptions: ['contains'], maxNumConditions: 1, buttons: ['reset', 'apply'] }
    },
    {
      colId: 'startsAt',
      headerName: 'Bắt đầu',
      field: 'startsAt',
      flex: 2,
      minWidth: 240,
      cellRenderer: EventStartsCellComponent,
      filter: 'agDateColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'greaterThan', 'lessThan', 'inRange'],
        maxNumConditions: 1,
        buttons: ['reset', 'apply']
      }
    },
    {
      colId: 'venue',
      headerName: 'Địa điểm',
      field: 'venue',
      flex: 2,
      minWidth: 200,
      filter: 'agTextColumnFilter',
      filterParams: { filterOptions: ['contains'], maxNumConditions: 1, buttons: ['reset', 'apply'] }
    },
    {
      colId: 'price',
      headerName: 'Giá vé',
      field: 'price',
      flex: 1,
      minWidth: 140,
      type: 'rightAligned',
      valueFormatter: params => (params.value === 0 ? FREE_LABEL : formatVnd(params.value ?? 0)),
      filter: 'agNumberColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'greaterThanOrEqual', 'lessThanOrEqual', 'inRange'],
        maxNumConditions: 1,
        buttons: ['reset', 'apply']
      }
    }
  ];

  readonly defaultColDef: ColDef<TicketEvent> = { sortable: true, resizable: true };

  readonly datasource: IDatasource = {
    getRows: params => this.loadRows(params)
  };

  onGridReady(event: GridReadyEvent<TicketEvent>): void {
    this.gridApi = event.api;
  }

  /** Nút "Thử lại" khi tải lỗi: bỏ bộ nhớ đệm và gọi lại API cho trang đang xem. */
  reload(): void {
    this.gridApi?.refreshInfiniteCache();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  private loadRows(params: IGetRowsParams): void {
    this.eventService
      .getPage(toEventPageQuery(params))
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: page => {
          this.setLoadError(false);
          params.successCallback(page.items, page.total);
        },
        error: () => {
          this.setLoadError(true);
          params.failCallback();
        }
      });
  }

  private setLoadError(value: boolean): void {
    this.loadError = value;
    this.changeDetector.markForCheck();
  }
}