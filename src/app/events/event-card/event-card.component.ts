import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

import { TicketEvent } from '../ticket-event.model';

/** Thẻ hiển thị một sự kiện. Chỉ nhận dữ liệu và báo ra ngoài, không tự giữ state. */
@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.component.html',
  styleUrls: ['./event-card.component.less']
})
export class EventCardComponent implements OnChanges, OnInit {
  /** Dữ liệu cha truyền vào: `[event]="..."`. */
  @Input() event!: TicketEvent;

  /** Cha đánh dấu thẻ đang được chọn: `[selected]="..."`. */
  @Input() selected = false;

  /** Báo cho cha biết người dùng bấm "Mua vé": `(buy)="..."`. */
  @Output() buy = new EventEmitter<TicketEvent>();

  /** Báo cho cha biết người dùng muốn xem chi tiết: `(viewDetails)="..."`. */
  @Output() viewDetails = new EventEmitter<TicketEvent>();

  // Vòng đời: mở DevTools (F12) → Console để xem thứ tự chạy.
  // ngOnChanges chạy trước ngOnInit, và chạy lại mỗi khi một @Input đổi giá trị.
  ngOnChanges(changes: SimpleChanges): void {
    console.log(`[EventCard] ngOnChanges: ${Object.keys(changes).join(', ')}`, this.event?.name);
  }

  // ngOnInit chạy đúng một lần, sau lần ngOnChanges đầu tiên: lúc này @Input đã có giá trị.
  ngOnInit(): void {
    console.log('[EventCard] ngOnInit', this.event.name);
  }

  onBuyClick(): void {
    this.buy.emit(this.event);
  }

  onViewDetailsClick(): void {
    this.viewDetails.emit(this.event);
  }
}
