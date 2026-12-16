import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartStore } from '../../cart/cart.store';
import { TicketEvent } from '../../events/ticket-event.model';
import { setUpLayoutTestBed } from '../layout-testing';
import { HeaderCartComponent } from './header-cart.component';

const EVENT: TicketEvent = {
  id: 'event-1',
  name: 'Đêm nhạc thử',
  startsAt: '2027-01-15T19:30:00',
  venue: 'Nhà hát Lớn',
  price: 800000
};

describe('HeaderCartComponent', () => {
  let fixture: ComponentFixture<HeaderCartComponent>;
  let element: HTMLElement;
  /** nz-modal vẽ vào overlay ở cuối <body>, không nằm trong `element`. */
  let overlay: HTMLElement;

  beforeEach(async () => {
    overlay = await setUpLayoutTestBed();
    fixture = TestBed.createComponent(HeaderCartComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  function trigger(): HTMLElement {
    return element.querySelector<HTMLElement>('.header-cart')!;
  }

  it('should show the trigger with no count when the cart is empty', () => {
    expect(trigger().getAttribute('aria-label')).toBe('Giỏ vé, 0 vé');
    expect(element.querySelector('.ant-badge-count')).toBeNull();
  });

  it('should show the number of tickets in a badge', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(EVENT);
    cart.add(EVENT);
    fixture.detectChanges();

    expect(trigger().getAttribute('aria-label')).toBe('Giỏ vé, 2 vé');
    expect(element.querySelector('.ant-badge-count')?.getAttribute('title')).toBe('2');
  });

  it('should open the cart in a modal and close it with "Đóng"', () => {
    trigger().click();
    fixture.detectChanges();

    expect(overlay.querySelector('.ant-modal-title')?.textContent).toContain('Giỏ vé');
    expect(overlay.querySelector('app-cart-summary')).not.toBeNull();

    overlay.querySelector<HTMLButtonElement>('.header-cart__close')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.opened).toBeFalse();
  });

  it('should open the cart with the Enter key', () => {
    trigger().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();

    expect(fixture.componentInstance.opened).toBeTrue();
  });
});
