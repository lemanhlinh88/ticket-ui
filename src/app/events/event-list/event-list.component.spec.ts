import { OverlayContainer } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { Observable, Subject, of, throwError } from 'rxjs';

import { CartStore, MAX_TICKETS_PER_EVENT } from '../../cart/cart.store';
import { SharedModule } from '../../shared/shared.module';
import { EventCardComponent } from '../event-card/event-card.component';
import { EventDetailsComponent } from '../event-details/event-details.component';
import { EventFormComponent } from '../event-form/event-form.component';
import { EventService } from '../event.service';
import { EVENTS_ZORRO_MODULES } from '../events-zorro';
import { TicketEvent } from '../ticket-event.model';
import { EVENT_TABLE_PAGE_SIZE, EventListComponent, SEARCH_DEBOUNCE_MS } from './event-list.component';

const EVENTS: TicketEvent[] = [
  { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 },
  { id: 'event-2', name: 'Hội thảo thử', startsAt: '2027-02-20T08:30:00', venue: 'Trung tâm Hội nghị', price: 0 }
];

describe('EventListComponent', () => {
  let fixture: ComponentFixture<EventListComponent>;
  let element: HTMLElement;
  let eventService: jasmine.SpyObj<EventService>;
  /** nz-modal không nằm trong `element`: ng-zorro vẽ hộp thoại vào overlay ở cuối <body>. */
  let overlay: HTMLElement;

  beforeEach(async () => {
    spyOn(console, 'log');
    eventService = jasmine.createSpyObj<EventService>('EventService', ['getEvents', 'create']);
    eventService.getEvents.and.returnValue(of(EVENTS));

    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, RouterTestingModule, AlainThemeModule.forRoot(), SharedModule, ...EVENTS_ZORRO_MODULES, FormsModule, ReactiveFormsModule],
      declarations: [EventListComponent, EventCardComponent, EventDetailsComponent, EventFormComponent],
      providers: [{ provide: EventService, useValue: eventService }]
    }).compileComponents();

    fixture = TestBed.createComponent(EventListComponent);
    element = fixture.nativeElement as HTMLElement;
    overlay = TestBed.inject(OverlayContainer).getContainerElement();
  });

  afterEach(() => {
    fixture.destroy();
  });

  function click(selector: string, root: HTMLElement = element): void {
    root.querySelector<HTMLButtonElement>(selector)?.click();
    fixture.detectChanges();
  }

  function typeSearch(text: string): void {
    const input = element.querySelector<HTMLInputElement>('.event-list__search input')!;
    input.value = text;
    input.dispatchEvent(new Event('input'));
  }

  function showTable(): void {
    fixture.componentInstance.viewMode = 'table';
    fixture.detectChanges();
  }

  function modalTitle(): string {
    return overlay.querySelector('.ant-modal-title')?.textContent?.trim() ?? '';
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

    expect(element.querySelector('.event-list__loading')?.textContent).toContain('Đang tải');
  });

  it('should show an error with a retry button when the API fails', () => {
    eventService.getEvents.and.returnValue(throwError(() => new Error('offline')));

    fixture.detectChanges();

    expect(element.querySelector('.event-list__error')?.textContent).toContain('Không tải được danh sách sự kiện');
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

  // ---- Dạng bảng ----

  it('should show cards by default', () => {
    fixture.detectChanges();

    expect(element.querySelector('.event-list__grid')).not.toBeNull();
    expect(element.querySelector('.event-list__table')).toBeNull();
  });

  it('should show one table row per event in table view', async () => {
    fixture.detectChanges();

    showTable();
    // Lưới thẻ có animation gắn trên phần tử nên Angular gỡ nó khỏi DOM sau khi animation xả xong.
    await fixture.whenStable();

    const names = Array.from(element.querySelectorAll('.event-table__name')).map(name => name.textContent?.trim());
    expect(names).toEqual(EVENTS.map(event => event.name));
    expect(element.querySelector('app-event-card')).toBeNull();
  });

  it('should switch to the table when "Bảng" is chosen', () => {
    fixture.detectChanges();

    const tableOption = Array.from(element.querySelectorAll<HTMLElement>('.event-list__view label')).find(label =>
      label.textContent?.includes('Bảng')
    );
    tableOption?.querySelector('input')?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.viewMode).toBe('table');
    expect(element.querySelector('.event-list__table')).not.toBeNull();
  });

  it('should split the table into pages', () => {
    const manyEvents = Array.from({ length: EVENT_TABLE_PAGE_SIZE + 2 }, (_, index) => ({
      ...EVENTS[0],
      id: `event-${index}`,
      name: `Sự kiện ${index}`
    }));
    eventService.getEvents.and.returnValue(of(manyEvents));
    fixture.detectChanges();

    showTable();

    expect(element.querySelectorAll('.event-table__row').length).toBe(EVENT_TABLE_PAGE_SIZE);
    expect(element.querySelector('.ant-pagination')).not.toBeNull();
  });

  it('should sort events by price from the table header', () => {
    const sorted = [...EVENTS].sort(fixture.componentInstance.sortByPrice as (a: TicketEvent, b: TicketEvent) => number);

    expect(sorted.map(event => event.price)).toEqual([0, 800000]);
  });

  it('should put a ticket in the cart from a table row', () => {
    fixture.detectChanges();
    showTable();

    click('.event-table__buy');

    expect(TestBed.inject(CartStore).items.map(item => item.eventId)).toEqual([EVENTS[0].id]);
    expect(element.querySelector('.event-table__row--selected')).not.toBeNull();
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

    const notice = element.querySelector('.event-list__selected')?.textContent;
    expect(notice).toContain(EVENTS[0].name);
    expect(notice).toContain('vào giỏ');
  });

  it('should say the cart is full when the event already has the maximum tickets', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(EVENTS[0]);
    cart.setQuantity(EVENTS[0].id, MAX_TICKETS_PER_EVENT);
    fixture.detectChanges();

    click('.event-card__buy');

    expect(element.querySelector('.event-list__selected')?.textContent).toContain('không thêm được nữa');
    expect(element.querySelector('.event-list__selected .ant-alert-warning')).not.toBeNull();
    expect(cart.items[0].quantity).toBe(MAX_TICKETS_PER_EVENT);
  });

  // ---- Xem chi tiết ----

  it('should keep the details modal closed at first', () => {
    fixture.detectChanges();

    expect(overlay.querySelector('app-event-details')).toBeNull();
  });

  it('should open the details modal for the clicked event', () => {
    fixture.detectChanges();

    click('.event-card__detail');

    expect(modalTitle()).toContain(EVENTS[0].name);
    expect(overlay.querySelector('app-event-details')?.textContent).toContain(EVENTS[0].venue);
  });

  it('should close the modal when "Đóng" is clicked', () => {
    fixture.detectChanges();
    click('.event-card__detail');

    click('.event-details__close', overlay);

    expect(fixture.componentInstance.viewingEvent).toBeNull();
  });

  it('should choose the event and close the modal when "Mua vé" in the modal is clicked', () => {
    fixture.detectChanges();
    click('.event-card__detail');

    click('.event-details__buy', overlay);

    expect(fixture.componentInstance.viewingEvent).toBeNull();
    expect(element.querySelector('.event-list__selected')?.textContent).toContain(EVENTS[0].name);
  });

  // ---- Tạo sự kiện ----

  it('should open the create form in a modal', () => {
    fixture.detectChanges();

    click('.event-list__create');

    expect(modalTitle()).toContain('Tạo sự kiện');
    expect(overlay.querySelector('app-event-form')).not.toBeNull();
  });

  it('should close the modal, show a notice and reload the list after an event is created', () => {
    fixture.detectChanges();
    click('.event-list__create');
    eventService.getEvents.calls.reset();

    fixture.componentInstance.onEventCreated(EVENTS[1]);
    fixture.detectChanges();

    expect(fixture.componentInstance.creating).toBeFalse();
    expect(element.querySelector('.event-list__notice')?.textContent).toContain(EVENTS[1].name);
    expect(eventService.getEvents).toHaveBeenCalledOnceWith('');
  });

  it('should close the create modal when the form is cancelled', () => {
    fixture.detectChanges();
    click('.event-list__create');

    click('.event-form__actions button[type="button"]', overlay);

    expect(fixture.componentInstance.creating).toBeFalse();
  });
});
