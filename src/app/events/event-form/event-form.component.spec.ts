import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Subject, of, throwError } from 'rxjs';

import { SharedModule } from '../../shared/shared.module';
import { EventService } from '../event.service';
import { EVENTS_ZORRO_MODULES } from '../events-zorro';
import { TicketEvent } from '../ticket-event.model';
import { EventFormComponent, MAX_TICKET_TYPES } from './event-form.component';

const CREATED: TicketEvent = { id: 'new-id', name: 'Đêm nhạc', startsAt: '2099-06-01T19:30:00', venue: 'Huế', price: 0 };

describe('EventFormComponent', () => {
  let fixture: ComponentFixture<EventFormComponent>;
  let component: EventFormComponent;
  let element: HTMLElement;
  let eventService: jasmine.SpyObj<EventService>;

  beforeEach(async () => {
    eventService = jasmine.createSpyObj<EventService>('EventService', ['create']);
    eventService.create.and.returnValue(of(CREATED));

    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, SharedModule, ...EVENTS_ZORRO_MODULES, ReactiveFormsModule],
      declarations: [EventFormComponent],
      providers: [{ provide: EventService, useValue: eventService }]
    }).compileComponents();

    fixture = TestBed.createComponent(EventFormComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  function fillValidForm(): void {
    component.form.patchValue({ name: '  Đêm nhạc  ', startsAt: new Date(2099, 5, 1, 19, 30, 45), venue: 'Huế' });
    component.ticketTypes.at(0).patchValue({ name: 'Vé thường', price: 300000, quantity: 100 });
  }

  function clickSave(): void {
    element.querySelector<HTMLButtonElement>('.event-form__submit')!.click();
    fixture.detectChanges();
  }

  function errorTexts(): string[] {
    return Array.from(element.querySelectorAll('.ant-form-item-explain-error, .event-form__error')).map(node => node.textContent!.trim());
  }

  it('should start with one empty ticket type row', () => {
    expect(element.querySelectorAll('.event-form__ticket-type').length).toBe(1);
  });

  it('should not show errors before the user touches anything', () => {
    expect(errorTexts()).toEqual([]);
  });

  it('should show errors and not call the API when saving an empty form', () => {
    clickSave();

    expect(errorTexts()).toContain('Không được để trống.');
    expect(eventService.create).not.toHaveBeenCalled();
  });

  it('should treat a name of only spaces as empty', () => {
    fillValidForm();
    component.form.controls.name.setValue('   ');

    clickSave();

    expect(eventService.create).not.toHaveBeenCalled();
  });

  it('should reject a start time in the past', () => {
    fillValidForm();
    component.form.controls.startsAt.setValue(new Date(2000, 0, 1, 8, 0));

    clickSave();

    expect(errorTexts()).toContain('Phải là thời điểm trong tương lai.');
  });

  it('should reject a negative price and a decimal quantity', () => {
    fillValidForm();
    component.ticketTypes.at(0).patchValue({ price: -1, quantity: 1.5 });

    clickSave();

    expect(errorTexts()).toContain('Phải từ 0 trở lên.');
    expect(errorTexts()).toContain('Phải là số nguyên.');
  });

  it('should mark only the invalid fields red after saving', () => {
    fillValidForm();
    component.form.controls.venue.setValue('');

    clickSave();

    expect(element.querySelectorAll('.ant-form-item-has-error').length).toBe(1);
  });

  it('should grey out days in the past on the calendar', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    expect(component.isPastDay(yesterday)).toBeTrue();
    expect(component.isPastDay(new Date())).toBeFalse();
  });

  it('should show prices with thousands separators and read them back as numbers', () => {
    expect(component.formatThousands(1500000)).toBe('1.500.000');
    expect(component.parseThousands('1.500.000')).toBe('1500000');
  });

  it('should add a ticket type row', () => {
    element.querySelector<HTMLButtonElement>('.event-form__add')!.click();
    fixture.detectChanges();

    expect(element.querySelectorAll('.event-form__ticket-type').length).toBe(2);
  });

  it('should not allow removing the last ticket type', () => {
    expect(element.querySelector<HTMLButtonElement>('.event-form__remove')!.disabled).toBeTrue();
  });

  it('should remove the chosen ticket type row', () => {
    component.addTicketType();
    component.ticketTypes.at(1).patchValue({ name: 'VIP' });
    fixture.detectChanges();

    element.querySelectorAll<HTMLButtonElement>('.event-form__remove')[0].click();

    expect(component.ticketTypes.getRawValue().map(row => row.name)).toEqual(['VIP']);
  });

  it('should stop adding rows at the limit', () => {
    for (let count = 1; count < MAX_TICKET_TYPES + 2; count++) {
      component.addTicketType();
    }

    expect(component.ticketTypes.length).toBe(MAX_TICKET_TYPES);
  });

  it('should reject two ticket types with the same name', () => {
    fillValidForm();
    component.addTicketType();
    component.ticketTypes.at(1).patchValue({ name: ' vé THƯỜNG ', price: 1, quantity: 1 });

    clickSave();

    expect(errorTexts()).toContain('Tên loại vé bị trùng.');
    expect(eventService.create).not.toHaveBeenCalled();
  });

  it('should send trimmed values, the start time with zero seconds and the lowest price', () => {
    fillValidForm();
    component.addTicketType();
    component.ticketTypes.at(1).patchValue({ name: 'VIP', price: 900000, quantity: 20 });

    clickSave();

    expect(eventService.create).toHaveBeenCalledOnceWith({
      name: 'Đêm nhạc',
      startsAt: '2099-06-01T19:30:00',
      venue: 'Huế',
      price: 300000,
      ticketTypes: [
        { name: 'Vé thường', price: 300000, quantity: 100 },
        { name: 'VIP', price: 900000, quantity: 20 }
      ]
    });
  });

  it('should emit the created event after a successful save', () => {
    const created = jasmine.createSpy('created');
    component.created.subscribe(created);
    fillValidForm();

    clickSave();

    expect(created).toHaveBeenCalledOnceWith(CREATED);
  });

  it('should disable the save button while saving', () => {
    eventService.create.and.returnValue(new Subject<TicketEvent>());
    fillValidForm();

    clickSave();

    const saveButton = element.querySelector<HTMLButtonElement>('.event-form__submit')!;
    expect(saveButton.disabled).toBeTrue();
    expect(saveButton.textContent).toContain('Đang lưu');
  });

  it('should show an error and allow saving again when the API fails', () => {
    eventService.create.and.returnValue(throwError(() => new Error('500')));
    fillValidForm();

    clickSave();

    expect(errorTexts()).toContain('Không lưu được sự kiện. Vui lòng thử lại.');
    expect(element.querySelector<HTMLButtonElement>('.event-form__submit')!.disabled).toBeFalse();
  });

  it('should emit cancelled when "Hủy" is clicked', () => {
    const cancelled = jasmine.createSpy('cancelled');
    component.cancelled.subscribe(cancelled);

    element.querySelector<HTMLButtonElement>('.event-form__actions button[type="button"]')!.click();

    expect(cancelled).toHaveBeenCalled();
  });
});
