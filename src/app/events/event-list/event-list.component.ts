import { Component } from '@angular/core';

import { SAMPLE_EVENTS } from '../sample-events';
import { TicketEvent } from '../ticket-event.model';

/** Trang danh sách sự kiện: giữ dữ liệu và sự kiện đang chọn, truyền xuống từng EventCard. */
@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.less']
})
export class EventListComponent {
  events: readonly TicketEvent[] = SAMPLE_EVENTS;
  selectedEvent: TicketEvent | null = null;

  onBuy(event: TicketEvent): void {
    this.selectedEvent = event;
  }

  /** Giúp *ngFor nhận ra thẻ nào là thẻ cũ, không vẽ lại cả danh sách khi mảng đổi. */
  trackById(_index: number, event: TicketEvent): string {
    return event.id;
  }
}
