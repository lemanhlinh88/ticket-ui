import { HttpResponse } from '@angular/common/http';
import { MockRequest, MockStatusError } from '@delon/mock';

import { TicketEvent } from '../src/app/events/ticket-event.model';

/**
 * Giả lập API sự kiện của ticket-api (/api/v1/events), trả đúng hình dạng JSON và mã lỗi như backend thật.
 * Chỉ được nạp khi chạy `npm run start:mock`; bản build production không chứa file này.
 */

/** Gõ từ khóa này vào ô tìm kiếm để thử giao diện báo lỗi (API trả 500). */
export const SIMULATE_SERVER_ERROR_KEYWORD = 'loi-500';

type EventInput = Omit<TicketEvent, 'id'>;

const SAMPLE_EVENTS: EventInput[] = [
  { name: 'Đêm nhạc Trịnh Công Sơn', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn Hà Nội', price: 800000 },
  { name: 'Hội thảo .NET Việt Nam 2027', startsAt: '2027-02-20T08:30:00', venue: 'Trung tâm Hội nghị Quốc gia', price: 350000 },
  { name: 'Giải chạy Marathon Đà Nẵng', startsAt: '2027-03-08T05:00:00', venue: 'Cầu Rồng, Đà Nẵng', price: 500000 },
  { name: 'Triển lãm Ảnh Sài Gòn xưa', startsAt: '2027-04-01T09:00:00', venue: 'Bảo tàng TP. Hồ Chí Minh', price: 0 },
  { name: 'Workshop Angular cho người mới', startsAt: '2027-04-12T14:00:00', venue: 'Toong Coworking, Hà Nội', price: 200000 },
  { name: 'Lễ hội Ẩm thực Huế', startsAt: '2027-05-03T17:00:00', venue: 'Kinh thành Huế', price: 0 }
];

/** Bỏ dấu và hoa thường để "hoi thao" khớp "Hội thảo", giống cách backend so khớp. */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function matchesKeyword(event: TicketEvent, keyword: string): boolean {
  const normalizedKeyword = normalize(keyword);
  return normalize(event.name).includes(normalizedKeyword) || normalize(event.venue).includes(normalizedKeyword);
}

function byStartTime(first: TicketEvent, second: TicketEvent): number {
  return first.startsAt.localeCompare(second.startsAt);
}

/**
 * Tạo bộ quy tắc mock với một kho dữ liệu riêng (trong RAM của trình duyệt).
 * Tải lại trang là dữ liệu về bộ mẫu ban đầu, giống backend B1 khi chạy lại.
 * Test gọi hàm này để mỗi test có kho dữ liệu sạch.
 */
export function createEventsMock(): Record<string, unknown> {
  let events: TicketEvent[] = SAMPLE_EVENTS.map(sample => ({ id: crypto.randomUUID(), ...sample }));

  function findEvent(id: string): TicketEvent {
    const found = events.find(event => event.id === id);
    if (!found) {
      throw new MockStatusError(404);
    }
    return found;
  }

  return {
    'GET /api/v1/events': (req: MockRequest): TicketEvent[] => {
      const keyword = String(req.queryString?.search ?? '').trim();

      if (keyword === SIMULATE_SERVER_ERROR_KEYWORD) {
        throw new MockStatusError(500);
      }

      if (keyword === '') {
        return [...events].sort(byStartTime);
      } else {
        return events.filter(event => matchesKeyword(event, keyword)).sort(byStartTime);
      }
    },

    'GET /api/v1/events/:id': (req: MockRequest): TicketEvent => findEvent(req.params.id),

    'POST /api/v1/events': (req: MockRequest): HttpResponse<TicketEvent> => {
      const created: TicketEvent = { id: crypto.randomUUID(), ...(req.body as EventInput) };
      events = [...events, created];
      return new HttpResponse({ status: 201, body: created });
    },

    'PUT /api/v1/events/:id': (req: MockRequest): HttpResponse<null> => {
      const existing = findEvent(req.params.id);
      events = events.map(event => (event === existing ? { ...(req.body as EventInput), id: existing.id } : event));
      return new HttpResponse({ status: 204, body: null });
    },

    'DELETE /api/v1/events/:id': (req: MockRequest): HttpResponse<null> => {
      const existing = findEvent(req.params.id);
      events = events.filter(event => event !== existing);
      return new HttpResponse({ status: 204, body: null });
    }
  };
}
