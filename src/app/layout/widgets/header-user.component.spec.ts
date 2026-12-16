import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DEMO_USER } from '../../core/startup/startup.service';
import { setUpLayoutTestBed } from '../layout-testing';
import { HeaderUserComponent } from './header-user.component';

describe('HeaderUserComponent', () => {
  let fixture: ComponentFixture<HeaderUserComponent>;
  let element: HTMLElement;
  let overlay: HTMLElement;

  beforeEach(async () => {
    overlay = await setUpLayoutTestBed();
    fixture = TestBed.createComponent(HeaderUserComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should show the user name and initials from SettingsService', () => {
    expect(element.querySelector('.header-user__name')?.textContent).toContain(DEMO_USER.name);
    expect(element.querySelector('.header-user__avatar')?.textContent).toContain('NA');
  });

  it('should open the account menu with the role and a disabled "Đăng xuất"', async () => {
    element.querySelector<HTMLElement>('.header-user')!.click();
    // nz-dropdown chờ khoảng 150 ms (chống bấm liên tục) rồi mới mở menu. Listener của nó được
    // gắn lúc tạo component (ngoài fakeAsync) nên ở đây chờ bằng thời gian thật.
    await new Promise(resolve => setTimeout(resolve, 300));
    fixture.detectChanges();

    const items = Array.from(overlay.querySelectorAll<HTMLElement>('.header-user__menu [nz-menu-item]'));
    expect(items.map(item => item.textContent?.trim())).toEqual([DEMO_USER.role, 'Đăng xuất']);
    expect(items.every(item => item.classList.contains('ant-dropdown-menu-item-disabled'))).toBeTrue();
  });
});
