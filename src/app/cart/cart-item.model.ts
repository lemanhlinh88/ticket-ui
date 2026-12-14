/**
 * Một dòng trong giỏ vé: một sự kiện và số vé muốn mua.
 * Chép sẵn tên, giờ, giá lúc thêm vào giỏ để hiện giỏ mà không phải gọi lại API.
 */
export interface CartItem {
  readonly eventId: string;
  readonly eventName: string;
  /** Thời điểm bắt đầu, dạng ISO 8601 như API trả về. */
  readonly startsAt: string;
  readonly unitPrice: number;
  readonly quantity: number;
}
