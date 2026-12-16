import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DEMO_USER } from '../../core/startup/startup.service';
import { setUpLayoutTestBed } from '../layout-testing';
import { LayoutBasicComponent } from './layout-basic.component';

describe('LayoutBasicComponent', () => {
  let fixture: ComponentFixture<LayoutBasicComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await setUpLayoutTestBed();
    fixture = TestBed.createComponent(LayoutBasicComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should put the cart and the user menu in the header', () => {
    expect(element.querySelector('.alain-default__header header-cart')).not.toBeNull();
    expect(element.querySelector('.alain-default__header header-user')).not.toBeNull();
  });

  it('should show the menu groups and items from MAIN_MENU in the sidebar', () => {
    const text = element.querySelector('.alain-default__aside')?.textContent ?? '';

    for (const label of ['Tổng quan', 'Quản lý', 'Hệ thống', 'Sự kiện', 'Danh sách', 'Đơn hàng', 'Bộ giao diện']) {
      expect(text).toContain(label);
    }
  });

  it('should show the signed-in user at the top of the sidebar', () => {
    expect(element.querySelector('.alain-default__aside')?.textContent).toContain(DEMO_USER.role);
  });
});
