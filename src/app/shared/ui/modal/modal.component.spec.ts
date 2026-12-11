import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconComponent } from '../../icon/icon.component';
import { ButtonComponent } from '../button/button.component';
import { ModalComponent } from './modal.component';

@Component({
  template: `
    <button id="opener" type="button" (click)="open = true">Mở</button>
    <app-modal [open]="open" heading="Tiêu đề thử" (closed)="onClosed()">
      <p id="body-text">Nội dung thử</p>
      <button modal-footer id="footer-button" type="button">Lưu</button>
    </app-modal>
  `
})
class ModalHostComponent {
  open = false;
  closeRequests = 0;

  onClosed(): void {
    this.closeRequests++;
    this.open = false;
  }
}

describe('ModalComponent', () => {
  let fixture: ComponentFixture<ModalHostComponent>;
  let host: ModalHostComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModalComponent, ButtonComponent, IconComponent, ModalHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ModalHostComponent);
    host = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    document.body.appendChild(element);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    element.remove();
  });

  function openModal(): void {
    const opener = element.querySelector<HTMLButtonElement>('#opener')!;
    opener.focus();
    opener.click();
    fixture.detectChanges();
  }

  function dialog(): HTMLElement | null {
    return element.querySelector('[role="dialog"]');
  }

  it('should render nothing while closed', () => {
    expect(dialog()).toBeNull();
  });

  it('should show the heading, body and footer when open', () => {
    openModal();

    expect(element.querySelector('.modal__heading')?.textContent).toContain('Tiêu đề thử');
    expect(element.querySelector('.modal__body #body-text')).not.toBeNull();
    expect(element.querySelector('.modal__footer #footer-button')).not.toBeNull();
  });

  it('should label the dialog with its heading for screen readers', () => {
    openModal();

    const headingId = element.querySelector('.modal__heading')!.id;
    expect(dialog()?.getAttribute('aria-labelledby')).toBe(headingId);
  });

  it('should move focus into the dialog when opened', () => {
    openModal();

    expect(document.activeElement).toBe(dialog());
  });

  it('should ask to close when the close button is clicked', () => {
    openModal();

    element.querySelector<HTMLButtonElement>('[aria-label="Đóng"]')!.click();

    expect(host.closeRequests).toBe(1);
  });

  it('should ask to close when the backdrop is clicked', () => {
    openModal();

    element.querySelector<HTMLElement>('.modal__backdrop')!.click();

    expect(host.closeRequests).toBe(1);
  });

  it('should ask to close when Escape is pressed', () => {
    openModal();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(host.closeRequests).toBe(1);
  });

  it('should ignore Escape while closed', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(host.closeRequests).toBe(0);
  });

  it('should lock page scrolling while open', () => {
    openModal();

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('should unlock scrolling and return focus to the opener after closing', () => {
    openModal();

    element.querySelector<HTMLButtonElement>('[aria-label="Đóng"]')!.click();
    fixture.detectChanges();

    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(element.querySelector('#opener'));
  });
});
