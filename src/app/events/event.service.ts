import { Injectable } from '@angular/core';

import { SAMPLE_EVENTS } from './sample-events';
import { TicketEvent } from './ticket-event.model';

/**
 * Nơi duy nhất các component lấy dữ liệu sự kiện. Component không tự đọc SAMPLE_EVENTS.
 * Tới F3 chỉ cần sửa service này để gọi API (trả về Observable), component gần như giữ nguyên.
 */
@Injectable({ providedIn: 'root' })
export class EventService {
  getAll(): readonly TicketEvent[] {
    return SAMPLE_EVENTS;
  }
}
