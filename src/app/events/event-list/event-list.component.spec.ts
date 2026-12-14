import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable, Subject, of, throwError } from 'rxjs';

import { CartStore, MAX_TICKETS_PER_EVENT } from '../../cart/cart.store';
import { SharedModule } from '../../shared/shared.module';
import { EventCardComponent } from '../event-card/event-card.component';
import { EventDetailsComponent } from '../event-details/event-details.component';
import { EventFormComponent } from '../event-form/event-form.component';
import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';
import { EventListComponent, SEARCH_DEBOUNCE_MS } from './event-list.component';

const EVENTS: TicketEvent[] = [
  { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 },
  { id: 'event-2', name: 'Hội thảo thử', startsAt: '2027-02-20T08:30:00', venue: 'Trung tâm Hội nghị', price: 0 }
];

describe('EventListComponent', () => {
  let fixture: ComponentFixture<EventListComponent>;
  let element: HTMLElement;
  let eventService: jasmine.SpyObj<EventService>;

  beforeEach(async () => {
    spyOn(console, 'log');
    eventService = jasmine.createSpyObj<EventService>('EventService', ['getEvents', 'create']);
    eventService.getEvents.and.returnValue(of(EVENTS));

    await TestBed.configureTestingModule({
      imports: [SharedModule, FormsModule, ReactiveFormsModule],
      declarations: [EventListComponent, EventCardComponent, EventDetailsComponent, EventFormComponent],
      providers: [{ provide: EventService, useValue: eventService }]
    }).compileComponents();

    fixture = TestBed.createComponent(EventListComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    fixture.destroy();
  });

  function click(selector: string): void {
    element.querySelector<HTMLButtonElement>(selector)?.click();
    fixture.detectChanges();
  }

  function typeSearch(text: string): void {
    const input = element.querySelector<HTMLInputElement>('.event-list__search input')!;
    input.value = text;
    input.dispatchEvent(new Event('input'));
  }

  function findModalButton(label: string): HTMLButtonElement {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('app-modal button'));
    const match = buttons.find(button => button.textContent?.trim() === label);
    if (!match) {
      throw new Error(`Không thấy nút "${label}" trong modal`);
    }
    return match;
  }

  // ---- Tải dữ liệu ----

  it('should load every event when the page opens', () => {
    fixture.detectChanges();

    expect(eventService.getEvents).toHaveBeenCalledOnceWith('');
    expect(element.querySelectorAll('app-event-card').length).toBe(EVENTS.length);
  });

  it('should show a loading message while the request is pending', () => {
    eventService.getEvents.and.returnValue(new Subject<TicketEvent[]>());

    fixture.detectChanges();

    expect(element.querySelector('.event-list__message')?.textContent).toContain('Đang tải');
  });

  it('should show an error with a retry button when the API fails', () => {
    eventService.getEvents.and.returnValue(throwError(() => new Error('offline')));

    fixture.detectChanges();

    expect(element.textContent).toContain('Không tải được danh sách sự kiện');
    expect(element.querySelector('.event-list__retry')).not.toBeNull();
  });

  it('should call the API again when "Thử lại" is clicked', () => {
    eventService.getEvents.and.returnValue(throwError(() => new Error('offline')));
    fixture.detectChanges();
    eventService.getEvents.and.returnValue(of(EVENTS));

    click('.event-list__retry');

    expect(eventService.getEvents).toHaveBeenCalledTimes(2);
    expect(element.querySelectorAll('app-event-card').length).toBe(EVENTS.length);
  });

  it('should say "Chưa có sự kiện nào" when the API returns nothing', () => {
    eventService.getEvents.and.returnValue(of([]));

    fixture.detectChanges();

    expect(element.querySelector('.event-list__empty')?.textContent).toContain('Chưa có sự kiện nào');
  });

  // ---- Tìm kiếm ----

  it('should wait until typing stops before searching', fakeAsync(() => {
    fixture.detectChanges();
    eventService.getEvents.calls.reset();

    typeSearch('h');
    tick(100);
    typeSearch('ho');
    tick(100);
    typeSearch('hoi');
    tick(SEARCH_DEBOUNCE_MS - 1);

    expect(eventService.getEvents).not.toHaveBeenCalled();

    tick(1);

    expect(eventService.getEvents).toHaveBeenCalledOnceWith('hoi');
  }));

  it('should not search again when the trimmed keyword is unchanged', fakeAsync(() => {
    fixture.detectChanges();
    typeSearch('hoi');
    tick(SEARCH_DEBOUNCE_MS);
    eventService.getEvents.calls.reset();

    typeSearch('  hoi  ');
    tick(SEARCH_DEBOUNCE_MS);

    expect(eventService.getEvents).not.toHaveBeenCalled();
  }));

  it('should drop the result of an older search that finishes late', fakeAsync(() => {
    const slowResponse = new Subject<TicketEvent[]>();
    const responses: Record<string, Observable<TicketEvent[]>> = {
      '': of(EVENTS),
      ho: slowResponse,
      hoi: of([EVENTS[1]])
    };
    eventService.getEvents.and.callFake(keyword => responses[keyword ?? '']);
    fixture.detectChanges();

    typeSearch('ho');
    tick(SEARCH_DEBOUNCE_MS);
    typeSearch('hoi');
    tick(SEARCH_DEBOUNCE_MS);
    slowResponse.next(EVENTS);
    fixture.detectChanges();

    const names = Array.from(element.querySelectorAll('.event-card__name')).map(name => name.textContent?.trim());
    expect(names).toEqual(['Hội thảo thử']);
  }));

  it('should repeat the keyword when nothing matches', fakeAsync(() => {
    fixture.detectChanges();
    eventService.getEvents.and.returnValue(of([]));

    typeSearch('không có');
    tick(SEARCH_DEBOUNCE_MS);
    fixture.detectChanges();

    expect(element.querySelector('.event-list__empty')?.textContent).toContain('không có');
  }));

  // ---- Chọn và xem chi tiết ----

  it('should show the chosen event after "Mua vé" is clicked', () => {
    fixture.detectChanges();

    click('.event-card__buy');

    expect(element.querySelector('.event-list__selected')?.textContent).toContain(EVENTS[0].name);
  });

  // ---- Giỏ vé ----

  it('should put one ticket in the cart when "Mua vé" is clicked', () => {
    fixture.detectChanges();

    click('.event-card__buy');

    const cart = TestBed.inject(CartStore);
    expect(cart.items.map(item => [item.eventId, item.quantity])).toEqual([[EVENTS[0].id, 1]]);
  });

  it('should say the ticket was added to the cart', () => {
    fixture.detectChanges();

    click('.event-card__buy');

    expect(element.querySelector('.event-list__selected')?.textContent).toContain('vào giỏ');
  });

  it('should say the cart is full when the event already has the maximum tickets', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(EVENTS[0]);
    cart.setQuantity(EVENTS[0].id, MAX_TICKETS_PER_EVENT);
    fixture.detectChanges();

    click('.event-card__buy');

    expect(element.querySelector('.event-list__selected')?.textContent).toContain('không thêm được nữa');
    expect(cart.items[0].quantity).toBe(MAX_TICKETS_PER_EVENT);
  });

  it('should keep the details modal closed at first', () => {
    fixture.detectChanges();

    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should open the details modal for the clicked event', () => {
    fixture.detectChanges();

    click('.event-card__detail');

    expect(element.querySelector('.modal__heading')?.textContent).toContain(EVENTS[0].name);
    expect(element.querySelector('app-event-details')?.textContent).toContain(EVENTS[0].venue);
  });

  it('should close the modal when "Đóng" is clicked', () => {
    fixture.detectChanges();
    click('.event-card__detail');

    findModalButton('Đóng').click();
    fixture.detectChanges();

    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should choose the event and close the modal when "Mua vé" in the modal is clicked', () => {
    fixture.detectChanges();
    click('.event-card__detail');

    findModalButton('Mua vé').click();
    fixture.detectChanges();

    expect(element.querySelector('[role="dialog"]')).toBeNull();
    expect(element.querySelector('.event-list__selected')?.textContent).toContain(EVENTS[0].name);
  });

  // ---- Tạo sự kiện ----

  it('should open the create form in a modal', () => {
    fixture.detectChanges();

    click('.event-list__create');

    expect(element.querySelector('.modal__heading')?.textContent).toContain('Tạo sự kiện');
    expect(element.querySelector('app-event-form')).not.toBeNull();
  });

  it('should close the modal, show a notice and reload the list after an event is created', () => {
    fixture.detectChanges();
    click('.event-list__create');
    eventService.getEvents.calls.reset();

    fixture.componentInstance.onEventCreated(EVENTS[1]);
    fixture.detectChanges();

    expect(element.querySelector('app-event-form')).toBeNull();
    expect(element.querySelector('.event-list__notice')?.textContent).toContain(EVENTS[1].name);
    expect(eventService.getEvents).toHaveBeenCalledOnceWith('');
  });

  it('should close the create modal when the form is cancelled', () => {
    fixture.detectChanges();
    click('.event-list__create');

    click('.event-form__actions button[type="button"]');

    expect(element.querySelector('app-event-form')).toBeNull();
  });
});
