import { HttpErrorResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { SharedModule } from '@shared';
import { BehaviorSubject, of, throwError } from 'rxjs';

import { Order } from '../order.model';
import { OrderService } from '../order.service';
import { OrdersModule } from '../orders.module';
import { OrdersDetailComponent } from './detail.component';

const ORDER: Order = {
  id: 'order-2',
  code: 'TH-2',
  customerName: 'Trần Minh',
  customerEmail: 'minh@example.com',
  createdAt: '2026-12-11T14:40:00',
  status: 'pending',
  lines: [
    { eventId: 'event-2', eventName: 'Hội thảo', unitPrice: 350000, quantity: 1 },
    { eventId: 'event-3', eventName: 'Workshop', unitPrice: 200000, quantity: 2 }
  ]
};

describe('OrdersDetailComponent', () => {
  let fixture: ComponentFixture<OrdersDetailComponent>;
  let element: HTMLElement;
  let orderService: jasmine.SpyObj<OrderService>;
  let params: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  function createComponent(): void {
    fixture = TestBed.createComponent(OrdersDetailComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  }

  beforeEach(async () => {
    orderService = jasmine.createSpyObj<OrderService>('OrderService', ['getOrders', 'getOrder']);
    orderService.getOrder.and.returnValue(of(ORDER));
    params = new BehaviorSubject(convertToParamMap({ id: 'order-2' }));

    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, NoopAnimationsModule, RouterTestingModule, AlainThemeModule.forRoot(), SharedModule, OrdersModule],
      providers: [
        { provide: OrderService, useValue: orderService },
        // page-header (qua ReuseTabService) đọc snapshot của route, nên route giả phải có snapshot rỗng.
        { provide: ActivatedRoute, useValue: { paramMap: params, snapshot: { url: [], firstChild: null, parent: null } } }
      ]
    }).compileComponents();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should load the order whose id is in the URL', () => {
    createComponent();

    expect(orderService.getOrder).toHaveBeenCalledOnceWith('order-2');
  });

  it('should show the order information in sv labels', () => {
    createComponent();

    const labels = Array.from(element.querySelectorAll('sv')).map(item => item.textContent ?? '');
    expect(labels.some(text => text.includes('Mã đơn') && text.includes('TH-2'))).toBeTrue();
    expect(labels.some(text => text.includes('Khách hàng') && text.includes('Trần Minh'))).toBeTrue();
    expect(labels.some(text => text.includes('Trạng thái') && text.includes('Chờ thanh toán'))).toBeTrue();
    expect(labels.some(text => text.includes('Ngày đặt') && text.includes('11/12/2026 14:40'))).toBeTrue();
  });

  it('should list each ticket line with its amount and the order total', () => {
    createComponent();

    const lines = Array.from(element.querySelectorAll('nz-table tbody tr')).map(row => row.textContent ?? '');
    expect(lines.length).toBe(2);
    expect(lines[1]).toContain('Workshop');
    expect(lines[1]).toMatch(/400[.  ]000 ₫/);
    expect(element.querySelector('.order-detail__total')?.textContent).toMatch(/750[.  ]000 ₫/);
  });

  it('should show the order code in the breadcrumb', () => {
    createComponent();

    // nz-breadcrumb tự thêm dấu '/' vào cuối mỗi mục, nên chỉ so phần chữ.
    const items = Array.from(element.querySelectorAll('nz-breadcrumb-item')).map(item => item.textContent?.replace('/', '').trim());
    expect(items).toEqual(['Trang chủ', 'Đơn hàng', 'TH-2']);
  });

  it('should show a not-found message when the API answers 404', () => {
    orderService.getOrder.and.returnValue(throwError(() => new HttpErrorResponse({ status: 404 })));

    createComponent();

    expect(element.textContent).toContain('Không tìm thấy đơn hàng');
    expect(element.querySelector('sv')).toBeNull();
  });

  it('should show an error message when the API fails for another reason', () => {
    orderService.getOrder.and.returnValue(throwError(() => new HttpErrorResponse({ status: 500 })));

    createComponent();

    expect(element.textContent).toContain('Không tải được đơn hàng.');
    expect(element.textContent).not.toContain('Không tìm thấy đơn hàng');
  });

  it('should load the new order when the id in the URL changes', () => {
    createComponent();

    params.next(convertToParamMap({ id: 'order-3' }));

    expect(orderService.getOrder).toHaveBeenCalledWith('order-3');
  });
});
