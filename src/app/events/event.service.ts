import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateEventRequest } from './create-event-request.model';
import { TicketEvent } from './ticket-event.model';

/** Đường dẫn API sự kiện. Khi chạy `npm start`, proxy.conf.js chuyển /api sang ticket-api (cổng 5180). */
export const EVENTS_API_URL = '/api/v1/events';

/** Nơi duy nhất các component lấy dữ liệu sự kiện. Component không tự gọi HttpClient. */
@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly http = inject(HttpClient);

  /**
   * Lấy danh sách sự kiện, có thể lọc theo tên hoặc địa điểm.
   * Trả về Observable "lạnh": request chỉ được gửi khi có người subscribe (ví dụ async pipe).
   */
  getEvents(search = ''): Observable<TicketEvent[]> {
    const keyword = search.trim();
    const params = keyword ? new HttpParams().set('search', keyword) : undefined;
    return this.http.get<TicketEvent[]>(EVENTS_API_URL, { params });
  }

  /** Tạo sự kiện mới. API trả 201 kèm sự kiện vừa tạo (có id do server sinh). */
  create(request: CreateEventRequest): Observable<TicketEvent> {
    return this.http.post<TicketEvent>(EVENTS_API_URL, request);
  }
}
