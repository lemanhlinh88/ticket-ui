import { OverlayContainer } from '@angular/cdk/overlay';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { CartModule } from '../../cart/cart.module';
import { CartStore } from '../../cart/cart.store';
import { TicketEvent } from '../../events/ticket-event.model';
import { SharedModule } from '../../shared/shared.module';
import { HeaderComponent } from './header.component';

const CONCERT: TicketEvent = { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 };

@Component({ template: '' })
class BlankPageComponent { }

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        SharedModule,
        CartModule,
        RouterTestingModule.withRoutes([
          { path: 'orders', title: 'Đơn hàng', component: BlankPageComponent },
          { path: 'users', title: 'Người dùng', component: BlankPageComponent }
        ])
      ],
      declarations: [HeaderComponent, BlankPageComponent]
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the title of the current route', async () => {
    fixture.detectChanges();

    await router.navigateByUrl('/orders');
    fixture.detectChanges();

    expect(element.querySelector('.header__title')?.textContent).toContain('Đơn hàng');
  });

  it('should update the title after navigating to another page', async () => {
    fixture.detectChanges();
    await router.navigateByUrl('/orders');

    await router.navigateByUrl('/users');
    fixture.detectChanges();

    expect(element.querySelector('.header__title')?.textContent).toContain('Người dùng');
  });

  it('should ask to toggle the sidebar when the menu button is clicked', () => {
    fixture.detectChanges();
    let toggleCount = 0;
    fixture.componentInstance.toggleSidebar.subscribe(() => toggleCount++);

    element.querySelector<HTMLButtonElement>('[aria-label="Ẩn hoặc hiện menu"]')?.click();

    expect(toggleCount).toBe(1);
  });

  // ---- Giỏ vé ----

  it('should hide the cart badge while the cart is empty', () => {
    fixture.detectChanges();

    expect(element.querySelector('.header__cart-badge')).toBeNull();
    expect(element.querySelector('.header__cart')?.getAttribute('aria-label')).toBe('Giỏ vé, 0 vé');
  });

  it('should show how many tickets are in the cart', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(CONCERT);
    cart.add(CONCERT);

    fixture.detectChanges();

    expect(element.querySelector('.header__cart-badge')?.textContent?.trim()).toBe('2');
  });

  it('should update the badge when a ticket is added after the header is shown', () => {
    fixture.detectChanges();

    TestBed.inject(CartStore).add(CONCERT);
    fixture.detectChanges();

    expect(element.querySelector('.header__cart-badge')?.textContent?.trim()).toBe('1');
  });

  it('should open the cart in a modal when the cart button is clicked', () => {
    fixture.detectChanges();

    element.querySelector<HTMLButtonElement>('.header__cart')?.click();
    fixture.detectChanges();

    // nz-modal vẽ hộp thoại vào overlay ở cuối <body>, không nằm trong element của header.
    const overlay = TestBed.inject(OverlayContainer).getContainerElement();
    expect(overlay.querySelector('.ant-modal-title')?.textContent).toContain('Giỏ vé');
    expect(overlay.querySelector('app-cart-summary')).not.toBeNull();
  });
});
