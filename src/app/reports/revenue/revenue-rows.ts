import { ORDER_STATUS_LABELS, Order } from '../../orders/order.model';

/** Một dòng phẳng của bảng doanh thu: một dòng vé trong một đơn hàng. */
export interface RevenueRow {
  eventName: string;
  orderCode: string;
  customerName: string;
  /** Chữ hiện trên giao diện ("Đã thanh toán"), vì ag-grid dùng thẳng giá trị này làm tên cột pivot. */
  status: string;
  quantity: number;
  /** Tiền của dòng này (đơn giá × số vé), đồng. */
  revenue: number;
}

/**
 * Trải phẳng đơn hàng thành các dòng cho ag-grid nhóm và pivot: mỗi dòng vé của mỗi đơn là một dòng.
 * Đơn đã hủy không phải doanh thu nên bị bỏ; còn lại "Đã thanh toán" và "Chờ thanh toán"
 * để pivot theo trạng thái cho thấy phần đã thu và phần chưa thu.
 */
export function toRevenueRows(orders: Order[]): RevenueRow[] {
  return orders
    .filter(order => order.status !== 'cancelled')
    .flatMap(order =>
      order.lines.map(line => ({
        eventName: line.eventName,
        orderCode: order.code,
        customerName: order.customerName,
        status: ORDER_STATUS_LABELS[order.status].text,
        quantity: line.quantity,
        revenue: line.unitPrice * line.quantity
      }))
    );
}