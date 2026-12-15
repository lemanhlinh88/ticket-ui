import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { TicketEvent } from '../../events/ticket-event.model';
import { SharedModule } from '../../shared/shared.module';
import { CartStore, MAX_TICKETS_PER_EVENT } from '../cart.store';
import { CartSummaryComponent } from './cart-summary.component';

registerLocaleData(localeVi);

const CONCERT: TicketEvent = { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 };
const WORKSHOP: TicketEvent = { id: 'event-2', name: 'Hội thảo thử', startsAt: '2027-02-20T08:30:00', venue: 'Trung tâm Hội nghị', price: 350000 };

describe('CartSummaryComponent', () => {
  let fixture: ComponentFixture<CartSummaryComponent>;
  let element: HTMLElement;
  let store: CartStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, SharedModule],
      declarations: [CartSummaryComponent],
      providers: [{ provide: LOCALE_ID, useValue: 'vi' }]
    }).compileComponents();

    store = TestBed.inject(CartStore);
    fixture = TestBed.createComponent(CartSummaryComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  function click(selector: string): void {
    element.querySelector<HTMLButtonElement>(selector)?.click();
    fixture.detectChanges();
  }

  function text(selector: string): string {
    return element.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }

  it('should say the cart is empty when nothing was added', () => {
    fixture.detectChanges();

    expect(text('.cart-summary__empty')).toContain('Giỏ vé đang trống');
  });

  it('should list one line per event in the cart', () => {
    store.add(CONCERT);
    store.add(WORKSHOP);

    fixture.detectChanges();

    const names = Array.from(element.querySelectorAll('.cart-summary__name')).map(name => name.textContent?.trim());
    expect(names).toEqual([CONCERT.name, WORKSHOP.name]);
  });

  it('should show the total quantity and total price', () => {
    store.add(CONCERT);
    store.add(CONCERT);
    store.add(WORKSHOP);

    fixture.detectChanges();

    expect(text('.cart-summary__total')).toContain('3 vé');
    expect(text('.cart-summary__total')).toContain('1.950.000');
  });

  it('should add one ticket when "+" is clicked', () => {
    store.add(CONCERT);
    fixture.detectChanges();

    click('.cart-summary__increase');

    expect(store.items[0].quantity).toBe(2);
    expect(text('.cart-summary__count')).toBe('2');
  });

  it('should remove the line when "−" is clicked on the last ticket', () => {
    store.add(CONCERT);
    fixture.detectChanges();

    click('.cart-summary__decrease');

    expect(store.items).toEqual([]);
    expect(element.querySelector('.cart-summary__empty')).not.toBeNull();
  });

  it('should disable "+" once the event reaches the ticket limit', () => {
    store.add(CONCERT);
    store.setQuantity(CONCERT.id, MAX_TICKETS_PER_EVENT);

    fixture.detectChanges();

    expect(element.querySelector<HTMLButtonElement>('.cart-summary__increase')?.disabled).toBeTrue();
  });

  it('should remove an event when its trash button is clicked', () => {
    store.add(CONCERT);
    store.add(WORKSHOP);
    fixture.detectChanges();

    click('.cart-summary__remove');

    expect(store.items.map(item => item.eventId)).toEqual([WORKSHOP.id]);
  });

  it('should empty the cart when "Xóa hết" is clicked', () => {
    store.add(CONCERT);
    store.add(WORKSHOP);
    fixture.detectChanges();

    click('.cart-summary__clear');

    expect(store.items).toEqual([]);
  });

  it('should update when another part of the app adds a ticket', () => {
    fixture.detectChanges();

    store.add(CONCERT);
    fixture.detectChanges();

    expect(text('.cart-summary__name')).toBe(CONCERT.name);
  });
});
