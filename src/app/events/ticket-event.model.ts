/**
 * Một sự kiện bán vé. Khớp với EventDto của ticket-api để F3 gọi API thật không phải đổi gì.
 * Không đặt tên là `Event` vì trùng với kiểu Event có sẵn của trình duyệt.
 */
export interface TicketEvent {
  id: string;
  name: string;
  /** Thời điểm bắt đầu, dạng ISO 8601 như API trả về. */
  startsAt: string;
  venue: string;
  price: number;
}
