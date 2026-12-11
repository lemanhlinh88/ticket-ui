import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';

@Component({
  template: `
    <button id="default" app-button class="extra-class">Lưu</button>
    <button id="danger-small" app-button variant="danger" size="sm">Xóa</button>
    <button id="icon-only" app-button variant="ghost" iconOnly aria-label="Thông báo">!</button>
  `
})
class ButtonHostComponent { }

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<ButtonHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ButtonComponent, ButtonHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.detectChanges();
  });

  function classesOf(id: string): DOMTokenList {
    return (fixture.nativeElement as HTMLElement).querySelector(`#${id}`)!.classList;
  }

  it('should be a medium primary button by default', () => {
    expect(classesOf('default')).toContain('button--primary');
    expect(classesOf('default')).toContain('button--md');
  });

  it('should keep classes written on the button by the caller', () => {
    expect(classesOf('default')).toContain('extra-class');
  });

  it('should apply the requested variant and size', () => {
    expect(classesOf('danger-small')).toContain('button--danger');
    expect(classesOf('danger-small')).toContain('button--sm');
  });

  it('should treat a bare iconOnly attribute as true', () => {
    expect(classesOf('icon-only')).toContain('button--icon-only');
  });
});
