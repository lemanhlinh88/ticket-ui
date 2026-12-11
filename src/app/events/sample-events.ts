import { TicketEvent } from './ticket-event.model';

/** Dữ liệu cứng cho F1. Từ F3 sẽ thay bằng dữ liệu gọi từ API. */
export const SAMPLE_EVENTS: readonly TicketEvent[] = [
  {
    id: 'a3f1c2d4-0001-4000-8000-000000000001',
    name: 'Đêm nhạc Trịnh Công Sơn',
    startsAt: '2027-01-15T19:30:00',
    venue: 'Nhà hát Lớn Hà Nội',
    price: 800000
  },
  {
    id: 'a3f1c2d4-0002-4000-8000-000000000002',
    name: 'Hội thảo .NET Việt Nam 2027',
    startsAt: '2027-02-20T08:30:00',
    venue: 'Trung tâm Hội nghị Quốc gia',
    price: 350000
  },
  {
    id: 'a3f1c2d4-0003-4000-8000-000000000003',
    name: 'Giải chạy Marathon Đà Nẵng',
    startsAt: '2027-03-08T05:00:00',
    venue: 'Cầu Rồng, Đà Nẵng',
    price: 500000
  },
  {
    id: 'a3f1c2d4-0004-4000-8000-000000000004',
    name: 'Triển lãm Ảnh Sài Gòn xưa',
    startsAt: '2027-04-01T09:00:00',
    venue: 'Bảo tàng TP. Hồ Chí Minh',
    price: 0
  }
];
