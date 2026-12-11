import { Component, inject } from '@angular/core';

import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';

/** Trang danh sách sự kiện: giữ dữ liệu, sự kiện đang chọn và sự kiện đang xem trong modal. */
@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.less']
})
export class EventListComponent {
  events: readonly TicketEvent[] = inject(EventService).getAll();
  selectedEvent: TicketEvent | null = null;
  /** Sự kiện đang mở trong modal chi tiết; null là modal đóng. */
  viewingEvent: TicketEvent | null = null;

  onBuy(event: TicketEvent): void {
    this.selectedEvent = event;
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
}
