import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { SharedModule } from '../../shared/shared.module';
import { HeaderComponent } from './header.component';

@Component({ template: '' })
class BlankPageComponent { }

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SharedModule,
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
});
