/** Một loại vé của sự kiện, ví dụ "Vé thường", "VIP". */
export interface TicketTypeInput {
  name: string;
  price: number;
  /** Số vé mở bán của loại này. */
  quantity: number;
}

/**
 * Dữ liệu gửi lên POST /api/v1/events.
 * ticket-api hiện chỉ lưu name, startsAt, venue, price (giá thấp nhất); ticketTypes sẽ được lưu từ B2–B4.
 * Trường thừa không làm API lỗi: ASP.NET Core bỏ qua thuộc tính nó không biết.
 */
export interface CreateEventRequest {
  name: string;
  /** Giờ địa phương dạng "2027-06-01T10:00:00", giống cách API trả về. */
  startsAt: string;
  venue: string;
  /** Giá thấp nhất trong các loại vé, để thẻ sự kiện hiện "từ … ₫". */
  price: number;
  ticketTypes: TicketTypeInput[];
}
