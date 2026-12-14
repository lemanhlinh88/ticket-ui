import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { EVENTS_API_URL, EventService } from './event.service';
import { TicketEvent } from './ticket-event.model';

const EVENTS: TicketEvent[] = [
  { id: 'event-1', name: 'Đêm nhạc', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 }
];

describe('EventService', () => {
  let service: EventService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(EventService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all events without a search parameter', () => {
    let received: TicketEvent[] | undefined;

    service.getEvents().subscribe(events => (received = events));
    const request = httpMock.expectOne(EVENTS_API_URL);
    request.flush(EVENTS);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.has('search')).toBeFalse();
    expect(received).toEqual(EVENTS);
  });

  it('should send the trimmed keyword as the search parameter', () => {
    service.getEvents('  hội thảo  ').subscribe();

    const request = httpMock.expectOne(req => req.url === EVENTS_API_URL);

    expect(request.request.params.get('search')).toBe('hội thảo');
    request.flush([]);
  });

  it('should not send a search parameter for a blank keyword', () => {
    service.getEvents('   ').subscribe();

    const request = httpMock.expectOne(EVENTS_API_URL);

    expect(request.request.params.has('search')).toBeFalse();
    request.flush([]);
  });

  it('should not call the API until someone subscribes', () => {
    service.getEvents('đêm nhạc');

    httpMock.expectNone(() => true);
  });

  it('should POST the new event and return the created one', () => {
    const request = { name: 'Đêm nhạc', startsAt: '2027-06-01T19:30:00', venue: 'Huế', price: 0, ticketTypes: [] };
    let created: TicketEvent | undefined;

    service.create(request).subscribe(event => (created = event));
    const call = httpMock.expectOne(EVENTS_API_URL);
    call.flush(EVENTS[0]);

    expect(call.request.method).toBe('POST');
    expect(call.request.body).toEqual(request);
    expect(created).toEqual(EVENTS[0]);
  });
});
