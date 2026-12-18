import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AlainThemeModule } from '@delon/theme';

import { EventPage } from './event-page.model';
import { EVENTS_API_URL, EventService } from './event.service';
import { TicketEvent } from './ticket-event.model';

const EVENTS: TicketEvent[] = [
  { id: 'event-1', name: 'Đêm nhạc', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 }
];

/**
 * EventService dùng `_HttpClient` của @delon/theme. Nó gửi request sau `delay(0)`
 * (để cập nhật cờ `loading`), nên mỗi test chạy trong `fakeAsync` và gọi `tick()`
 * trước khi tìm request trong HttpTestingController.
 */
describe('EventService', () => {
  let service: EventService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule, AlainThemeModule.forRoot()] });
    service = TestBed.inject(EventService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all events without a search parameter', fakeAsync(() => {
    let received: TicketEvent[] | undefined;

    service.getEvents().subscribe(events => (received = events));
    tick();
    const request = httpMock.expectOne(EVENTS_API_URL);
    request.flush(EVENTS);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.has('search')).toBeFalse();
    expect(received).toEqual(EVENTS);
  }));

  it('should send the trimmed keyword as the search parameter', fakeAsync(() => {
    service.getEvents('  hội thảo  ').subscribe();
    tick();

    const request = httpMock.expectOne(req => req.url === EVENTS_API_URL);

    expect(request.request.params.get('search')).toBe('hội thảo');
    request.flush([]);
  }));

  it('should not send a search parameter for a blank keyword', fakeAsync(() => {
    service.getEvents('   ').subscribe();
    tick();

    const request = httpMock.expectOne(EVENTS_API_URL);

    expect(request.request.params.has('search')).toBeFalse();
    request.flush([]);
  }));

  it('should not call the API until someone subscribes', fakeAsync(() => {
    service.getEvents('đêm nhạc');
    tick();

    httpMock.expectNone(() => true);
  }));

  it('should POST the new event and return the created one', fakeAsync(() => {
    const request = { name: 'Đêm nhạc', startsAt: '2027-06-01T19:30:00', venue: 'Huế', price: 0, ticketTypes: [] };
    let created: TicketEvent | undefined;

    service.create(request).subscribe(event => (created = event));
    tick();
    const call = httpMock.expectOne(EVENTS_API_URL);
    call.flush(EVENTS[0]);

    expect(call.request.method).toBe('POST');
    expect(call.request.body).toEqual(request);
    expect(created).toEqual(EVENTS[0]);
  }));

  it('should report loading while a request is in flight', fakeAsync(() => {
    const http = (service as unknown as { http: { loading: boolean } }).http;

    service.getEvents().subscribe();
    tick();
    expect(http.loading).toBeTrue();

    httpMock.expectOne(EVENTS_API_URL).flush(EVENTS);
    tick();
    expect(http.loading).toBeFalse();
  }));

  it('should get a page with only the fields that have a value', fakeAsync(() => {
    let received: EventPage | undefined;

    service.getPage({ skip: 5, take: 5, sortBy: 'price', descending: true, name: undefined, venue: 'Hà Nội' }).subscribe(page => (received = page));
    tick();
    const request = httpMock.expectOne(req => req.url === `${EVENTS_API_URL}/paged`);
    request.flush({ items: EVENTS, total: 9 });

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('skip')).toBe('5');
    expect(request.request.params.get('take')).toBe('5');
    expect(request.request.params.get('sortBy')).toBe('price');
    expect(request.request.params.get('descending')).toBe('true');
    expect(request.request.params.get('venue')).toBe('Hà Nội');
    expect(request.request.params.has('name')).toBeFalse();
    expect(received).toEqual({ items: EVENTS, total: 9 });
  }));
});
