import { Order } from '../../orders/order.model';
import { toRevenueRows } from './revenue-rows';

function order(overrides: Partial<Order>): Order {
  return {
    id: 'order-1',
    code: 'TH-1',
    customerName: 'Lan',
    customerEmail: 'lan@example.com',
    createdAt: '2026-12-10T09:15:00',
    status: 'paid',
    lines: [{ eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 2 }],
    ...overrides
  };
}

describe('toRevenueRows', () => {
  it('should make one row per ticket line with the line amount', () => {
    const rows = toRevenueRows([
      order({
        lines: [
          { eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 2 },
          { eventId: 'event-2', eventName: 'Hội thảo', unitPrice: 350000, quantity: 1 }
        ]
      })
    ]);

    expect(rows.map(row => [row.eventName, row.quantity, row.revenue])).toEqual([
      ['Đêm nhạc', 2, 1600000],
      ['Hội thảo', 1, 350000]
    ]);
  });

  it('should copy the order code and customer to every row', () => {
    const [row] = toRevenueRows([order({})]);

    expect(row.orderCode).toBe('TH-1');
    expect(row.customerName).toBe('Lan');
  });

  it('should write the status in Vietnamese so it can be used as a pivot column name', () => {
    const rows = toRevenueRows([order({ status: 'paid' }), order({ id: 'order-2', status: 'pending' })]);

    expect(rows.map(row => row.status)).toEqual(['Đã thanh toán', 'Chờ thanh toán']);
  });

  it('should leave out cancelled orders', () => {
    const rows = toRevenueRows([order({ status: 'cancelled' })]);

    expect(rows).toEqual([]);
  });

  it('should return no rows for no orders', () => {
    expect(toRevenueRows([])).toEqual([]);
  });

  it('should give a free ticket line zero revenue but keep its tickets', () => {
    const [row] = toRevenueRows([order({ lines: [{ eventId: 'event-3', eventName: 'Triển lãm', unitPrice: 0, quantity: 4 }] })]);

    expect(row.revenue).toBe(0);
    expect(row.quantity).toBe(4);
  });
});