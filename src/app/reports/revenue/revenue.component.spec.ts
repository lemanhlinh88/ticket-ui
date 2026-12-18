import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { of, throwError } from 'rxjs';

import { Order } from '../../orders/order.model';
import { OrderService } from '../../orders/order.service';
import { waitUntil } from '../../shared/ag-grid/ag-grid-testing';
import { ReportsModule } from '../reports.module';
import { RevenueComponent } from './revenue.component';

const ORDERS: Order[] = [
  {
    id: 'order-1',
    code: 'TH-1',
    customerName: 'Lan',
    customerEmail: 'lan@example.com',
    createdAt: '2026-12-10T09:15:00',
    status: 'paid',
    lines: [{ eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 2 }]
  },
  {
    id: 'order-2',
    code: 'TH-2',
    customerName: 'Minh',
    customerEmail: 'minh@example.com',
    createdAt: '2026-12-11T14:40:00',
    status: 'pending',
    lines: [{ eventId: 'event-1', eventName: 'Đêm nhạc', unitPrice: 800000, quantity: 1 }]
  }
];

describe('RevenueComponent', () => {
  let fixture: ComponentFixture<RevenueComponent>;
  let element: HTMLElement;
  let orderService: jasmine.SpyObj<OrderService>;

  function groupRowTexts(): string[] {
    // Một dòng nhóm có thể nằm ở nhiều vùng của bảng (cột ghim và cột giữa), nên lấy mọi vùng.
    return Array.from(element.querySelectorAll('.ag-row-group')).map(row => row.textContent ?? '');
  }

  function headerTexts(): string[] {
    return Array.from(element.querySelectorAll('.ag-header-cell-text, .ag-header-group-text')).map(header => header.textContent?.trim() ?? '');
  }

  async function createComponent(): Promise<void> {
    fixture = TestBed.createComponent(RevenueComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await waitUntil(() => groupRowTexts().join('').includes('Đêm nhạc') || element.querySelector('.revenue__error') !== null);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    orderService = jasmine.createSpyObj<OrderService>('OrderService', ['getOrders', 'getOrder']);
    orderService.getOrders.and.returnValue(of(ORDERS));

    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, RouterTestingModule, AlainThemeModule.forRoot(), ReportsModule],
      providers: [{ provide: OrderService, useValue: orderService }]
    }).compileComponents();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should group the rows of the same event into one group', async () => {
    await createComponent();

    const groups = groupRowTexts().join(' ');
    expect(groups).toContain('Đêm nhạc');
    // Hai dòng vé (đơn TH-1 và TH-2) của cùng một sự kiện gộp vào một nhóm; ag-grid ghi số dòng trong ngoặc.
    expect(groups).toContain('(2)');
  });

  it('should start in group mode, not pivot mode', async () => {
    await createComponent();

    expect(fixture.componentInstance.isPivot).toBeFalse();
  });

  it('should turn the statuses into columns when pivot mode is chosen', async () => {
    await createComponent();

    fixture.componentInstance.mode = 'pivot';
    // Component dùng OnPush: đổi trường từ bên ngoài thì phải báo cần kiểm tra lại.
    fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
    fixture.detectChanges();
    await waitUntil(() => headerTexts().includes('Đã thanh toán'));

    expect(headerTexts()).toContain('Đã thanh toán');
    expect(headerTexts()).toContain('Chờ thanh toán');
  });
  it('should show an error when the orders cannot be loaded', async () => {
    orderService.getOrders.and.returnValue(throwError(() => new Error('network')));

    await createComponent();

    expect(element.querySelector('.revenue__error')?.textContent).toContain('Không tải được dữ liệu doanh thu');
  });
});
