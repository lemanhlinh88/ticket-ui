import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { TicketEvent } from '../ticket-event.model';

/** Thông tin đầy đủ của một sự kiện. Chỉ hiển thị, không biết mình nằm trong modal hay trang nào. */
@Component({
  selector: 'app-event-details',
  templateUrl: './event-details.component.html',
  styleUrls: ['./event-details.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventDetailsComponent {
  @Input() event!: TicketEvent;
}
