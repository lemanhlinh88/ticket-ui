import { Component } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { IconComponent } from '../../icon/icon.component';
import { InputComponent } from './input.component';

@Component({
  template: `
    <app-input id="bound" label="Tên sự kiện" [(ngModel)]="name" [disabled]="locked"></app-input>
    <app-input id="invalid" label="Email" hint="Gợi ý" [error]="emailError"></app-input>
  `
})
class InputHostComponent {
  name = 'Ban đầu';
  locked = false;
  emailError = '';
}

describe('InputComponent', () => {
  let fixture: ComponentFixture<InputHostComponent>;
  let host: InputHostComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [InputComponent, IconComponent, InputHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(InputHostComponent);
    host = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
  });

  function nativeInput(id: string): HTMLInputElement {
    return element.querySelector<HTMLInputElement>(`#${id} input`)!;
  }

  it('should show the ngModel value in the box', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    expect(nativeInput('bound').value).toBe('Ban đầu');
  }));

  it('should update ngModel when the user types', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    const input = nativeInput('bound');

    input.value = 'Đêm nhạc';
    input.dispatchEvent(new Event('input'));

    expect(host.name).toBe('Đêm nhạc');
  }));

  it('should disable the box when the form disables it', fakeAsync(() => {
    host.locked = true;

    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    expect(nativeInput('bound').disabled).toBeTrue();
  }));

  it('should link the label to the input', () => {
    fixture.detectChanges();

    const label = element.querySelector<HTMLLabelElement>('#bound label')!;
    expect(label.htmlFor).toBe(nativeInput('bound').id);
  });

  it('should show the error instead of the hint when there is an error', () => {
    host.emailError = 'Email không hợp lệ';

    fixture.detectChanges();

    expect(element.querySelector('#invalid .field__error')?.textContent).toContain('Email không hợp lệ');
    expect(element.querySelector('#invalid .field__hint')).toBeNull();
    expect(nativeInput('invalid').getAttribute('aria-invalid')).toBe('true');
  });

  it('should show the hint when there is no error', () => {
    fixture.detectChanges();

    expect(element.querySelector('#invalid .field__hint')?.textContent).toContain('Gợi ý');
  });
});
