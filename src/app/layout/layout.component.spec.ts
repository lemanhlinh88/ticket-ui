import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { CartModule } from '../cart/cart.module';
import { SharedModule } from '../shared/shared.module';
import { HeaderComponent } from './header/header.component';
import { LayoutComponent } from './layout.component';
import { SidebarComponent } from './sidebar/sidebar.component';

describe('LayoutComponent', () => {
  let fixture: ComponentFixture<LayoutComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedModule, CartModule, RouterTestingModule],
      declarations: [LayoutComponent, SidebarComponent, HeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  function clickMenuButton(): void {
    element.querySelector<HTMLButtonElement>('[aria-label="Ẩn hoặc hiện menu"]')?.click();
    fixture.detectChanges();
  }

  it('should collapse the sidebar when the header menu button is clicked', () => {
    fixture.componentInstance.sidebarOpen = true;
    fixture.detectChanges();

    clickMenuButton();

    expect(element.querySelector('.sidebar')?.classList).toContain('sidebar--collapsed');
  });

  it('should expand the sidebar again on a second click', () => {
    fixture.componentInstance.sidebarOpen = true;
    fixture.detectChanges();

    clickMenuButton();
    clickMenuButton();

    expect(element.querySelector('.sidebar')?.classList).not.toContain('sidebar--collapsed');
  });
});
