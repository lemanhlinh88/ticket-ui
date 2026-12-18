import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfectScrollbarDirective } from './perfect-scrollbar.directive';

@Component({
  template: `
    <ul id="direct" appPerfectScrollbar style="max-height: 40px; overflow: hidden; position: relative">
      <li>một</li>
      <li>hai</li>
    </ul>
    <div id="wrapper" appPerfectScrollbar psTarget=".late-target">
      <div class="late-target" *ngIf="showTarget" style="max-height: 40px; overflow: hidden; position: relative">nội dung</div>
    </div>
  `
})
class HostComponent {
  showTarget = false;
}

describe('PerfectScrollbarDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [HostComponent, PerfectScrollbarDirective] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    element = fixture.nativeElement as HTMLElement;
    document.body.appendChild(element);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    element.remove();
  });

  it('should_attach_scrollbar_to_host_element_when_no_target_selector', () => {
    expect(element.querySelector('#direct')?.classList.contains('ps')).toBeTrue();
  });

  it('should_not_attach_scrollbar_when_target_element_does_not_exist_yet', () => {
    expect(element.querySelector('.late-target')).toBeNull();
    expect(element.querySelector('#wrapper')?.classList.contains('ps')).toBeFalse();
  });

  it('should_attach_scrollbar_to_target_when_it_appears_later', async () => {
    fixture.componentInstance.showTarget = true;
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise<void>(resolve => setTimeout(resolve));

    expect(element.querySelector('.late-target')?.classList.contains('ps')).toBeTrue();
  });

  it('should_remove_scrollbar_rails_when_destroyed', () => {
    const list = element.querySelector('#direct') as HTMLElement;
    expect(list.querySelector('.ps__rail-y')).not.toBeNull();

    fixture.destroy();

    expect(list.querySelector('.ps__rail-y')).toBeNull();
  });
});