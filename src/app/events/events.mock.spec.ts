import { HttpClient, HttpClientModule, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DelonMockModule } from '@delon/mock';
import { ALAIN_CONFIG } from '@delon/util/config';

import { SIMULATE_SERVER_ERROR_KEYWORD, createEventsMock } from '../../../_mock';
import { EVENTS_API_URL, EventService } from './event.service';
import { TicketEvent } from './ticket-event.model';

/** Mock API sự kiện phải trả lời giống ticket-api, để frontend chạy được khi backend tắt. */
describe('Mock API sự kiện (_mock/_events.ts)', () => {
  let service: EventService;
  let http: HttpClient;

  const newEvent = { name: 'Sự kiện thử', startsAt: '2027-06-01T10:00:00', venue: 'Huế', price: 1 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, DelonMockModule.forRoot({ data: { events: createEventsMock() } })],
      providers: [{ provide: ALAIN_CONFIG, useValue: { mock: { delay: 0, log: false } } }]
    });
    service = TestBed.inject(EventService);
    http = TestBed.inject(HttpClient);
  });

  function getEvents(search = ''): TicketEvent[] {
    let result: TicketEvent[] = [];
    service.getEvents(search).subscribe(events => (result = events));
    tick();
    return result;
  }

  function requestStatus(method: string, url: string, body: unknown = null): number {
    let status = 0;
    http.request(method, url, { body, observe: 'response' }).subscribe({
      next: response => (status = response.status),
      error: (error: HttpErrorResponse) => (status = error.status)
    });
    tick();
    return status;
  }

  it('should return the six sample events ordered by start time', fakeAsync(() => {
    const events = getEvents();

    expect(events.length).toBe(6);
    expect(events[0].name).toBe('Đêm nhạc Trịnh Công Sơn');
  }));

  it('should match a keyword typed without Vietnamese tone marks', fakeAsync(() => {
    const events = getEvents('hoi thao');

    expect(events.map(event => event.name)).toEqual(['Hội thảo .NET Việt Nam 2027']);
  }));

  it('should match "đ" typed as plain "d" in the venue', fakeAsync(() => {
    const events = getEvents('da nang');

    expect(events.map(event => event.venue)).toEqual(['Cầu Rồng, Đà Nẵng']);
  }));

  it('should return an empty list when nothing matches', fakeAsync(() => {
    expect(getEvents('không tồn tại')).toEqual([]);
  }));

  it('should answer 500 for the error-simulation keyword', fakeAsync(() => {
    expect(requestStatus('GET', `${EVENTS_API_URL}?search=${SIMULATE_SERVER_ERROR_KEYWORD}`)).toBe(500);
  }));

  it('should answer 404 for an unknown id', fakeAsync(() => {
    expect(requestStatus('GET', `${EVENTS_API_URL}/khong-co`)).toBe(404);
  }));

  it('should answer 201 on create and then list the new event', fakeAsync(() => {
    const status = requestStatus('POST', EVENTS_API_URL, newEvent);

    expect(status).toBe(201);
    expect(getEvents('su kien thu').length).toBe(1);
  }));

  it('should answer 204 on update and keep the same id', fakeAsync(() => {
    const target = getEvents()[0];

    const status = requestStatus('PUT', `${EVENTS_API_URL}/${target.id}`, newEvent);

    expect(status).toBe(204);
    expect(getEvents('su kien thu').map(event => event.id)).toEqual([target.id]);
  }));

  it('should answer 204 on delete, then 404 when deleting again', fakeAsync(() => {
    const target = getEvents()[0];

    expect(requestStatus('DELETE', `${EVENTS_API_URL}/${target.id}`)).toBe(204);
    expect(requestStatus('DELETE', `${EVENTS_API_URL}/${target.id}`)).toBe(404);
    expect(getEvents().length).toBe(5);
  }));

  it('should return a copy so callers cannot change the stored data', fakeAsync(() => {
    let response: HttpResponse<TicketEvent[]> | undefined;
    http.get<TicketEvent[]>(EVENTS_API_URL, { observe: 'response' }).subscribe(res => (response = res));
    tick();

    response!.body![0].name = 'Bị sửa';

    expect(getEvents()[0].name).toBe('Đêm nhạc Trịnh Công Sơn');
  }));
});
