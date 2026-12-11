import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { SharedModule } from '../../shared/shared.module';
import { SidebarComponent } from './sidebar.component';

@Component({ template: '' })
class BlankPageComponent { }

describe('SidebarComponent', () => {
  let fixture: ComponentFixture<SidebarComponent>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SharedModule,
        RouterTestingModule.withRoutes([{ path: '**', component: BlankPageComponent }])
      ],
      declarations: [SidebarComponent, BlankPageComponent]
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  async function renderAt(url: string, collapsed = false): Promise<void> {
    await router.navigateByUrl(url);
    fixture = TestBed.createComponent(SidebarComponent);
    fixture.componentRef.setInput('collapsed', collapsed);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  }

  function findParentButton(label: string): HTMLButtonElement {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('button.sidebar__item'));
    const match = buttons.find(button => button.textContent?.includes(label));
    if (!match) {
      throw new Error(`Không thấy mục cha "${label}"`);
    }
    return match;
  }

  it('should show every menu group title', async () => {
    await renderAt('/dashboard');

    const titles = Array.from(element.querySelectorAll('.sidebar__group-title')).map(title => title.textContent?.trim());
    expect(titles).toEqual(['Tổng quan', 'Quản lý', 'Hệ thống']);
  });

  it('should highlight the link of the current page', async () => {
    await renderAt('/orders');

    expect(element.querySelector('.sidebar__item--active')?.textContent).toContain('Đơn hàng');
  });

  it('should open the parent item that contains the current page', async () => {
    await renderAt('/events/calendar');

    expect(element.querySelector('.sidebar__child--active')?.textContent).toContain('Lịch sự kiện');
  });

  it('should highlight the parent item when one of its pages is open', async () => {
    await renderAt('/events/map');

    expect(findParentButton('Sự kiện').classList).toContain('sidebar__item--active');
  });

  it('should show children after clicking a closed parent item', async () => {
    await renderAt('/dashboard');

    findParentButton('Sự kiện').click();
    fixture.detectChanges();

    expect(element.querySelectorAll('.sidebar__child').length).toBe(3);
  });

  it('should go to the first child when a parent is clicked while collapsed', async () => {
    await renderAt('/dashboard', true);

    findParentButton('Sự kiện').click();
    await fixture.whenStable();

    expect(router.url).toBe('/events');
  });
});
