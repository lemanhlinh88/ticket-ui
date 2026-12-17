import { Order, formatVnd, totalAmount, totalQuantity } from './order.model';

const ORDER: Order = {
  id: 'order-1',
  code: 'TH-1',
  customerName: 'Lan',
  customerEmail: 'lan@example.com',
  createdAt: '2026-12-10T09:15:00',
  status: 'paid',
  lines: [
    { eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 2 },
    { eventId: 'event-2', eventName: 'Hội thảo', unitPrice: 350000, quantity: 1 }
  ]
};

describe('order model helpers', () => {
  it('should add up the tickets of every line', () => {
    expect(totalQuantity(ORDER)).toBe(3);
  });

  it('should add up unit price times quantity of every line', () => {
    expect(totalAmount(ORDER)).toBe(1950000);
  });

  it('should return zero for an order without lines', () => {
    const empty: Order = { ...ORDER, lines: [] };

    expect(totalQuantity(empty)).toBe(0);
    expect(totalAmount(empty)).toBe(0);
  });

  it('should count free tickets without adding money', () => {
    const free: Order = { ...ORDER, lines: [{ eventId: 'event-3', eventName: 'Triển lãm', unitPrice: 0, quantity: 4 }] };

    expect(totalQuantity(free)).toBe(4);
    expect(totalAmount(free)).toBe(0);
  });

  it('should format money in Vietnamese style with the dong sign', () => {
    expect(formatVnd(1600000)).toMatch(/^1[.  ]600[.  ]000 ₫$/);
  });
});
