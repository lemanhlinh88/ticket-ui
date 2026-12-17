/** Trạng thái đơn hàng. Khớp với giá trị API trả về. */
export type OrderStatus = 'pending' | 'paid' | 'cancelled';

/** Một dòng trong đơn: vé của một sự kiện. Chép sẵn tên và giá lúc đặt để đơn không đổi khi sự kiện đổi giá. */
export interface OrderLine {
  eventId: string;
  eventName: string;
  unitPrice: number;
  quantity: number;
}

/** Một đơn đặt vé. */
export interface Order {
  id: string;
  /** Mã hiển thị cho người dùng, ví dụ "TH-1001". */
  code: string;
  customerName: string;
  customerEmail: string;
  /** Thời điểm đặt, dạng ISO 8601 như API trả về. */
  createdAt: string;
  status: OrderStatus;
  lines: OrderLine[];
}

/** Chữ hiện trên giao diện cho từng trạng thái, và màu badge/tag tương ứng. */
export const ORDER_STATUS_LABELS: Record<OrderStatus, { text: string; color: 'warning' | 'success' | 'default' }> = {
  pending: { text: 'Chờ thanh toán', color: 'warning' },
  paid: { text: 'Đã thanh toán', color: 'success' },
  cancelled: { text: 'Đã hủy', color: 'default' }
};

/** Tổng số vé trong đơn. */
export function totalQuantity(order: Order): number {
  return order.lines.reduce((sum, line) => sum + line.quantity, 0);
}

/** Tổng tiền của đơn (đồng). */
export function totalAmount(order: Order): number {
  return order.lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

/** Hiện tiền kiểu Việt Nam: 1.600.000 ₫. F10 sẽ thay bằng pipe dùng chung. */
export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} ₫`;
}
