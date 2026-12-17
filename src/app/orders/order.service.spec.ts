import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AlainThemeModule } from '@delon/theme';

import { Order } from './order.model';
import { ORDERS_API_URL, OrderService } from './order.service';

const ORDER: Order = {
  id: 'order-1',
  code: 'TH-1',
  customerName: 'Lan',
  customerEmail: 'lan@example.com',
  createdAt: '2026-12-10T09:15:00',
  status: 'paid',
  lines: []
};

/** OrderService dùng `_HttpClient` nên test chạy trong `fakeAsync` và gọi `tick()` (xem event.service.spec.ts). */
describe('OrderService', () => {
  let service: OrderService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule, AlainThemeModule.forRoot()] });
    service = TestBed.inject(OrderService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all orders', fakeAsync(() => {
    let received: Order[] | undefined;

    service.getOrders().subscribe(orders => (received = orders));
    tick();
    const request = httpMock.expectOne(ORDERS_API_URL);
    request.flush([ORDER]);

    expect(request.request.method).toBe('GET');
    expect(received).toEqual([ORDER]);
  }));

  it('should get one order by id', fakeAsync(() => {
    let received: Order | undefined;

    service.getOrder('order-1').subscribe(order => (received = order));
    tick();
    const request = httpMock.expectOne(`${ORDERS_API_URL}/order-1`);
    request.flush(ORDER);

    expect(received).toEqual(ORDER);
  }));

  it('should encode the id so it cannot change the request path', fakeAsync(() => {
    service.getOrder('a/b?c').subscribe();
    tick();

    httpMock.expectOne(`${ORDERS_API_URL}/a%2Fb%3Fc`).flush(ORDER);
  }));
});
