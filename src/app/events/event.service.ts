import { Injectable, inject } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';

import { CreateEventRequest } from './create-event-request.model';
import { EventPage, EventPageQuery } from './event-page.model';
import { TicketEvent } from './ticket-event.model';

/** Đường dẫn API sự kiện. Khi chạy `npm start`, proxy.conf.js chuyển /api sang ticket-api (cổng 5180). */
export const EVENTS_API_URL = '/api/v1/events';

/**
 * Nơi duy nhất các component lấy dữ liệu sự kiện. Component không tự gọi HTTP.
 *
 * Dùng `_HttpClient` của @delon/theme thay cho `HttpClient` (như ng-alain). Khác biệt:
 * - Truyền tham số bằng object thường: `get(url, { search })`, không phải tự dựng HttpParams.
 *   Không có từ khoá thì không truyền tham số: `_HttpClient` mặc định gửi null thành chữ "null"
 *   (trừ khi cấu hình `themeHttp.nullValueHandling: 'ignore'`), nên service không dựa vào cấu hình đó.
 * - Request được gửi sau `delay(0)`, nên test phải dùng `fakeAsync` + `tick()`.
 * - Có `loading` cho biết đang có request chưa xong, dùng để hiện thanh tải chung.
 * Bên dưới vẫn là HttpClient của Angular, nên interceptor và HttpTestingController vẫn dùng như cũ.
 */
@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly http = inject(_HttpClient);

  /**
   * Lấy danh sách sự kiện, có thể lọc theo tên hoặc địa điểm.
   * Trả về Observable "lạnh": request chỉ được gửi khi có người subscribe (ví dụ async pipe).
   */
  getEvents(search = ''): Observable<TicketEvent[]> {
    const keyword = search.trim();
    return this.http.get<TicketEvent[]>(EVENTS_API_URL, keyword ? { search: keyword } : undefined);
  }

  /**
   * Lấy một trang sự kiện, lọc và sắp xếp ở server (trang quản lý dùng ag-grid, xem manage/).
   * Chỉ gửi những trường có giá trị, để không phụ thuộc cấu hình `nullValueHandling` của _HttpClient.
   */
  getPage(query: EventPageQuery): Observable<EventPage> {
    const params = Object.fromEntries(Object.entries(query).filter(([, value]) => value !== undefined && value !== null));
    return this.http.get<EventPage>(`${EVENTS_API_URL}/paged`, params);
  }

  /** Tạo sự kiện mới. API trả 201 kèm sự kiện vừa tạo (có id do server sinh). */
  create(request: CreateEventRequest): Observable<TicketEvent> {
    return this.http.post<TicketEvent>(EVENTS_API_URL, request);
  }
}
