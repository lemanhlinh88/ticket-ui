import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { cardsStagger, itemEnterLeave } from './animations';

@Component({
  template: `
    <div id="grid" [@cardsStagger]="items.length">
      <span class="card" *ngFor="let item of items">{{ item }}</span>
    </div>
    <ul>
      <li class="row" *ngFor="let item of items" @itemEnterLeave>{{ item }}</li>
    </ul>
  `,
  animations: [cardsStagger, itemEnterLeave]
})
class HostComponent {
  items = ['a', 'b'];
}

describe('animations', () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NoopAnimationsModule], declarations: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should_render_every_item_when_stagger_animation_runs', () => {
    expect(element.querySelectorAll('.card').length).toBe(2);
  });

  it('should_add_row_when_item_added_with_enter_animation', () => {
    fixture.componentInstance.items = ['a', 'b', 'c'];
    fixture.detectChanges();

    expect(element.querySelectorAll('.row').length).toBe(3);
  });

  it('should_remove_row_after_leave_animation_when_item_removed', async () => {
    fixture.componentInstance.items = ['a'];
    fixture.detectChanges();
    await fixture.whenStable();

    expect(element.querySelectorAll('.row').length).toBe(1);
  });
});