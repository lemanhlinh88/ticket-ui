import { MockRequest, MockStatusError } from '@delon/mock';

import { Order } from '../src/app/orders/order.model';

/**
 * Giả lập API đơn hàng (/api/v1/orders). ticket-api chưa có API này, nên đây là nguồn dữ liệu duy nhất.
 * Chỉ được nạp khi chạy `npm run start:mock`; bản build production không chứa file này.
 */

const NIGHT_OF_MUSIC = { eventId: 'sample-event-1', eventName: 'Đêm nhạc Trịnh Công Sơn', unitPrice: 800000 };
const DOTNET_CONFERENCE = { eventId: 'sample-event-2', eventName: 'Hội thảo .NET Việt Nam 2027', unitPrice: 350000 };
const MARATHON = { eventId: 'sample-event-3', eventName: 'Giải chạy Marathon Đà Nẵng', unitPrice: 500000 };
const ANGULAR_WORKSHOP = { eventId: 'sample-event-5', eventName: 'Workshop Angular cho người mới', unitPrice: 200000 };
const PHOTO_EXHIBITION = { eventId: 'sample-event-4', eventName: 'Triển lãm Ảnh Sài Gòn xưa', unitPrice: 0 };

const SAMPLE_ORDERS: Order[] = [
  {
    id: 'order-1001',
    code: 'TH-1001',
    customerName: 'Nguyễn Thị Lan',
    customerEmail: 'lan.nguyen@example.com',
    createdAt: '2026-12-10T09:15:00',
    status: 'paid',
    lines: [{ ...NIGHT_OF_MUSIC, quantity: 2 }]
  },
  {
    id: 'order-1002',
    code: 'TH-1002',
    customerName: 'Trần Văn Minh',
    customerEmail: 'minh.tran@example.com',
    createdAt: '2026-12-11T14:40:00',
    status: 'pending',
    lines: [
      { ...DOTNET_CONFERENCE, quantity: 1 },
      { ...ANGULAR_WORKSHOP, quantity: 1 }
    ]
  },
  {
    id: 'order-1003',
    code: 'TH-1003',
    customerName: 'Lê Hoàng Nam',
    customerEmail: 'nam.le@example.com',
    createdAt: '2026-12-12T07:05:00',
    status: 'paid',
    lines: [{ ...MARATHON, quantity: 3 }]
  },
  {
    id: 'order-1004',
    code: 'TH-1004',
    customerName: 'Phạm Thu Hà',
    customerEmail: 'ha.pham@example.com',
    createdAt: '2026-12-13T20:30:00',
    status: 'cancelled',
    lines: [{ ...NIGHT_OF_MUSIC, quantity: 4 }]
  },
  {
    id: 'order-1005',
    code: 'TH-1005',
    customerName: 'Võ Quốc Bảo',
    customerEmail: 'bao.vo@example.com',
    createdAt: '2026-12-14T11:00:00',
    status: 'paid',
    lines: [
      { ...PHOTO_EXHIBITION, quantity: 2 },
      { ...ANGULAR_WORKSHOP, quantity: 2 }
    ]
  },
  {
    id: 'order-1006',
    code: 'TH-1006',
    customerName: 'Đặng Mỹ Linh',
    customerEmail: 'linh.dang@example.com',
    createdAt: '2026-12-15T16:20:00',
    status: 'pending',
    lines: [{ ...DOTNET_CONFERENCE, quantity: 2 }]
  },
  {
    id: 'order-1007',
    code: 'TH-1007',
    customerName: 'Bùi Anh Tuấn',
    customerEmail: 'tuan.bui@example.com',
    createdAt: '2026-12-16T08:45:00',
    status: 'paid',
    lines: [
      { ...MARATHON, quantity: 1 },
      { ...NIGHT_OF_MUSIC, quantity: 1 }
    ]
  },
  {
    id: 'order-1008',
    code: 'TH-1008',
    customerName: 'Hoàng Khánh Vy',
    customerEmail: 'vy.hoang@example.com',
    createdAt: '2026-12-17T19:10:00',
    status: 'pending',
    lines: [{ ...ANGULAR_WORKSHOP, quantity: 3 }]
  }
];

/** Đơn mới nhất lên đầu, như một trang quản lý đơn hàng thường làm. */
function byNewestFirst(first: Order, second: Order): number {
  return second.createdAt.localeCompare(first.createdAt);
}

/** Tạo bộ quy tắc mock. Test gọi hàm này để mỗi test có một bản dữ liệu riêng. */
export function createOrdersMock(): Record<string, unknown> {
  const orders: Order[] = SAMPLE_ORDERS.map(order => ({ ...order, lines: order.lines.map(line => ({ ...line })) }));

  return {
    'GET /api/v1/orders': (): Order[] => [...orders].sort(byNewestFirst),

    'GET /api/v1/orders/:id': (req: MockRequest): Order => {
      const found = orders.find(order => order.id === req.params.id);
      if (!found) {
        throw new MockStatusError(404);
      }
      return found;
    }
  };
}
