import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { EventCardComponent } from './event-card/event-card.component';
import { EventDetailsComponent } from './event-details/event-details.component';
import { EventListComponent } from './event-list/event-list.component';
import { EventsRoutingModule } from './events-routing.module';

/**
 * Tính năng sự kiện. Được nạp lười (lazy-load): code của module này nằm trong một file JS riêng,
 * trình duyệt chỉ tải khi người dùng mở /events lần đầu. Xem tab Network của DevTools để thấy.
 */
@NgModule({
  declarations: [EventListComponent, EventCardComponent, EventDetailsComponent],
  imports: [CommonModule, FormsModule, SharedModule, EventsRoutingModule]
})
export class EventsModule { }
