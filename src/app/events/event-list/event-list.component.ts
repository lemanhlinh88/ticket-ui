import { Component, inject } from '@angular/core';
import { NzTableSortFn } from 'ng-zorro-antd/table';
import {
  Observable,
  Subject,
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap
} from 'rxjs';

import { CartStore, MAX_TICKETS_PER_EVENT } from '../../cart/cart.store';
import { cardsStagger } from '../../shared/animations/animations';
import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';

/** Chờ người dùng ngừng gõ bao lâu (ms) mới gọi API. */
export const SEARCH_DEBOUNCE_MS = 300;

/** Số dòng mỗi trang khi xem dạng bảng. */
export const EVENT_TABLE_PAGE_SIZE = 10;

/** Xem dạng thẻ (lưới nz-card) hoặc dạng bảng (nz-table). */
export type EventViewMode = 'cards' | 'table';

/** Mọi thứ template cần để vẽ danh sách, gom vào một object để dùng một async pipe duy nhất. */
export interface EventListState {
  status: 'loading' | 'loaded' | 'error';
  events: TicketEvent[];
  /** Từ khóa của lần tải này, để câu "không tìm thấy" nhắc lại đúng từ người dùng gõ. */
  keyword: string;
}

/** Trang danh sách sự kiện: tìm kiếm qua API, xem dạng thẻ hoặc bảng, chọn sự kiện, xem chi tiết trong modal. */
@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.less'],
  animations: [cardsStagger]
})
export class EventListComponent {
  private readonly eventService = inject(EventService);
  private readonly cartStore = inject(CartStore);

  readonly maxTicketsPerEvent = MAX_TICKETS_PER_EVENT;
  readonly pageSize = EVENT_TABLE_PAGE_SIZE;

  /** Hàm so sánh cho cột của bảng: nz-table gọi khi người dùng bấm tiêu đề cột để sắp xếp. */
  readonly sortByStartsAt: NzTableSortFn<TicketEvent> = (a, b) => a.startsAt.localeCompare(b.startsAt);
  readonly sortByPrice: NzTableSortFn<TicketEvent> = (a, b) => a.price - b.price;

  /** Mỗi lần gõ phím đẩy chữ mới vào đây. */
  private readonly searchTerms = new Subject<string>();
  /** Bấm "Thử lại" đẩy một tín hiệu vào đây để gọi lại API với từ khóa hiện tại. */
  private readonly reloadRequests = new Subject<void>();

  private readonly keyword$ = this.searchTerms.pipe(
    debounceTime(SEARCH_DEBOUNCE_MS), // gõ liên tục thì chưa gọi, ngừng gõ 300ms mới gọi
    map(text => text.trim()),
    startWith(''), // lần đầu mở trang: tải toàn bộ, không phải chờ debounce
    distinctUntilChanged() // gõ rồi xóa về đúng chữ cũ thì không gọi lại
  );

  /**
   * switchMap: khi có từ khóa mới mà request cũ chưa xong, hủy request cũ và chỉ giữ request mới.
   * Nhờ vậy kết quả của "ho" không bao giờ đè lên kết quả của "hoi" dù về sau.
   * Template đọc qua async pipe, nên Angular tự subscribe và tự hủy khi rời trang: không rò rỉ.
   */
  readonly state$: Observable<EventListState> = combineLatest([
    this.keyword$,
    this.reloadRequests.pipe(startWith(undefined))
  ]).pipe(switchMap(([keyword]) => this.loadEvents(keyword)));

  viewMode: EventViewMode = 'cards';

  selectedEvent: TicketEvent | null = null;
  /** Lần bấm "Mua vé" gần nhất có thêm được vé không; false là sự kiện đã đủ số vé tối đa trong giỏ. */
  lastAddSucceeded = true;
  /** Sự kiện đang mở trong modal chi tiết; null là modal đóng. */
  viewingEvent: TicketEvent | null = null;
  /** Modal tạo sự kiện đang mở. */
  creating = false;
  /** Sự kiện vừa tạo xong, để hiện thông báo. */
  lastCreatedEvent: TicketEvent | null = null;

  onSearchChange(text: string): void {
    this.searchTerms.next(text);
  }

  retry(): void {
    this.reloadRequests.next();
  }

  openCreateForm(): void {
    this.lastCreatedEvent = null;
    this.creating = true;
  }

  closeCreateForm(): void {
    this.creating = false;
  }

  /** Tạo xong: đóng modal, báo cho người dùng và tải lại danh sách để thấy sự kiện mới. */
  onEventCreated(event: TicketEvent): void {
    this.creating = false;
    this.lastCreatedEvent = event;
    this.reloadRequests.next();
  }

  /** "Mua vé": thêm một vé vào giỏ dùng chung (CartStore), số trên header tự tăng theo. */
  onBuy(event: TicketEvent): void {
    this.selectedEvent = event;
    this.lastAddSucceeded = this.cartStore.add(event);
  }

  openDetails(event: TicketEvent): void {
    this.viewingEvent = event;
  }

  closeDetails(): void {
    this.viewingEvent = null;
  }

  buyFromDetails(event: TicketEvent): void {
    this.onBuy(event);
    this.closeDetails();
  }

  /** Giúp *ngFor nhận ra thẻ nào là thẻ cũ, không vẽ lại cả danh sách khi mảng đổi. */
  trackById(_index: number, event: TicketEvent): string {
    return event.id;
  }

  /** Một lần tải: phát "loading" ngay, rồi "loaded" hoặc "error". */
  private loadEvents(keyword: string): Observable<EventListState> {
    return this.eventService.getEvents(keyword).pipe(
      map((events): EventListState => ({ status: 'loaded', events, keyword })),
      // Bắt lỗi ngay trong request con: luồng tìm kiếm bên ngoài vẫn sống, gõ tiếp vẫn tìm được.
      catchError(() => of<EventListState>({ status: 'error', events: [], keyword })),
      startWith<EventListState>({ status: 'loading', events: [], keyword })
    );
  }
}
