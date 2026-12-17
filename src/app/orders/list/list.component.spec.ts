import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { SharedModule } from '@shared';
import { Subject, of, throwError } from 'rxjs';

import { OrdersModule } from '../orders.module';
import { Order } from '../order.model';
import { OrderService } from '../order.service';
import { OrdersListComponent } from './list.component';

const ORDERS: Order[] = [
  {
    id: 'order-1',
    code: 'TH-1',
    customerName: 'Nguyễn Lan',
    customerEmail: 'lan@example.com',
    createdAt: '2026-12-10T09:15:00',
    status: 'paid',
    lines: [{ eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 2 }]
  },
  {
    id: 'order-2',
    code: 'TH-2',
    customerName: 'Trần Minh',
    customerEmail: 'minh@example.com',
    createdAt: '2026-12-11T14:40:00',
    status: 'pending',
    lines: [
      { eventId: 'event-2', eventName: 'Hội thảo', unitPrice: 350000, quantity: 1 },
      { eventId: 'event-3', eventName: 'Workshop', unitPrice: 200000, quantity: 1 }
    ]
  }
];

describe('OrdersListComponent', () => {
  let fixture: ComponentFixture<OrdersListComponent>;
  let element: HTMLElement;
  let orderService: jasmine.SpyObj<OrderService>;

  /** st xử lý dữ liệu bất đồng bộ (sắp xếp, phân trang), nên phải chờ ổn định rồi vẽ lại mới có dòng trong bảng. */
  async function createComponent(): Promise<void> {
    fixture = TestBed.createComponent(OrdersListComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function rowTexts(): string[] {
    return Array.from(element.querySelectorAll('st tbody tr.ant-table-row')).map(row => row.textContent ?? '');
  }

  beforeEach(async () => {
    orderService = jasmine.createSpyObj<OrderService>('OrderService', ['getOrders', 'getOrder']);
    orderService.getOrders.and.returnValue(of(ORDERS));

    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, NoopAnimationsModule, RouterTestingModule, AlainThemeModule.forRoot(), SharedModule, OrdersModule],
      providers: [{ provide: OrderService, useValue: orderService }]
    }).compileComponents();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should show the page header', async () => {
    await createComponent();

    expect(element.querySelector('page-header')).not.toBeNull();
  });

  it('should show one row per order, newest first', async () => {
    await createComponent();

    const rows = rowTexts();
    expect(rows.length).toBe(2);
    expect(rows[0]).toContain('TH-2');
    expect(rows[1]).toContain('TH-1');
  });

  it('should show customer, ticket count and total in Vietnamese format', async () => {
    await createComponent();

    const rowOfOrder1 = rowTexts().find(text => text.includes('TH-1'))!;
    expect(rowOfOrder1).toContain('Nguyễn Lan');
    expect(rowOfOrder1).toContain('10/12/2026 09:15');
    expect(rowOfOrder1).toMatch(/1[.  ]600[.  ]000 ₫/);
  });

  it('should show the status as a badge with its label', async () => {
    await createComponent();

    const labels = Array.from(element.querySelectorAll('st nz-badge')).map(badge => badge.textContent?.trim());
    expect(labels).toContain('Đã thanh toán');
    expect(labels).toContain('Chờ thanh toán');
  });

  it('should open the detail page when the order code is clicked', async () => {
    await createComponent();
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    const link = Array.from(element.querySelectorAll<HTMLAnchorElement>('st tbody a')).find(a => a.textContent?.trim() === 'TH-1')!;
    link.click();

    expect(navigate).toHaveBeenCalledWith(['/orders/detail', 'order-1']);
  });

  it('should show the empty message when there are no orders', async () => {
    orderService.getOrders.and.returnValue(of([]));

    await createComponent();

    expect(element.textContent).toContain('Chưa có đơn hàng nào.');
  });

  it('should show a loading state until the orders arrive', async () => {
    const pending = new Subject<Order[]>();
    orderService.getOrders.and.returnValue(pending);

    await createComponent();
    expect(element.querySelector('st .ant-spin-spinning')).not.toBeNull();

    pending.next(ORDERS);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(element.querySelector('st .ant-spin-spinning')).toBeNull();
  });

  it('should show an error message when the orders cannot be loaded', async () => {
    orderService.getOrders.and.returnValue(throwError(() => new Error('network')));

    await createComponent();

    expect(element.querySelector('.app-orders-list__error')?.textContent).toContain('Không tải được danh sách đơn hàng');
  });
});
