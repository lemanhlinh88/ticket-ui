import { TicketEvent } from './ticket-event.model';

/** Cột mà API cho phép sắp xếp. Tên khớp với thuộc tính của TicketEvent. */
export type EventSortField = 'name' | 'startsAt' | 'venue' | 'price';

/**
 * Câu hỏi gửi lên GET /api/v1/events/paged: lấy một trang sự kiện đã lọc và sắp xếp ở server.
 * Trường nào không có nghĩa là "không lọc" hoặc "dùng mặc định" (sắp theo giờ bắt đầu tăng dần).
 */
export interface EventPageQuery {
  /** Bỏ qua bao nhiêu dòng đầu (bắt đầu từ 0). */
  skip: number;
  /** Lấy tối đa bao nhiêu dòng. */
  take: number;
  sortBy?: EventSortField;
  descending?: boolean;
  /** Tên chứa chữ này, không phân biệt hoa thường và dấu. */
  name?: string;
  /** Địa điểm chứa chữ này, không phân biệt hoa thường và dấu. */
  venue?: string;
  /** Giá từ mức này trở lên (gồm cả mức này). */
  priceFrom?: number;
  /** Giá từ mức này trở xuống (gồm cả mức này). */
  priceTo?: number;
  /** Bắt đầu từ thời điểm này trở đi (gồm cả), dạng ISO 8601 không múi giờ. */
  startsFrom?: string;
  /** Bắt đầu trước thời điểm này (không gồm), dạng ISO 8601 không múi giờ. */
  startsBefore?: string;
}

/** Một trang kết quả kèm tổng số dòng khớp bộ lọc (không tính phân trang), để vẽ thanh phân trang. */
export interface EventPage {
  items: TicketEvent[];
  total: number;
}