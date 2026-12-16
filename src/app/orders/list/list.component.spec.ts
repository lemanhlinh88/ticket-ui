import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { SharedModule } from '@shared';

import { OrdersListComponent } from './list.component';

describe('OrdersListComponent', () => {
  let fixture: ComponentFixture<OrdersListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule, AlainThemeModule.forRoot(), SharedModule],
      declarations: [OrdersListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersListComponent);
    fixture.detectChanges();
  });

  it('should show the page header', () => {
    expect((fixture.nativeElement as HTMLElement).querySelector('page-header')).not.toBeNull();
  });
});
