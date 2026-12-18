import { HttpClientModule } from '@angular/common/http';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DelonMockModule } from '@delon/mock';
import { ALAIN_CONFIG } from '@delon/util/config';

import { createEventsMock } from '../../../_mock';
import { EventPage, EventPageQuery } from './event-page.model';
import { EventService } from './event.service';

/** Mock GET /api/v1/events/paged phải lọc, sắp xếp và cắt trang giống cách backend sẽ làm. */
describe('Mock API sự kiện: trang có lọc và sắp xếp (/paged)', () => {
  let service: EventService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, DelonMockModule.forRoot({ data: { events: createEventsMock() } })],
      providers: [{ provide: ALAIN_CONFIG, useValue: { mock: { delay: 0, log: false } } }]
    });
    service = TestBed.inject(EventService);
  });

  function getPage(query: Partial<EventPageQuery> = {}): EventPage {
    let page: EventPage = { items: [], total: -1 };
    service.getPage({ skip: 0, take: 10, ...query }).subscribe(result => (page = result));
    tick();
    return page;
  }

  it('should return the first page ordered by start time with the total of all events', fakeAsync(() => {
    const page = getPage({ take: 4 });

    expect(page.items.length).toBe(4);
    expect(page.total).toBe(6);
    expect(page.items[0].name).toBe('Đêm nhạc Trịnh Công Sơn');
  }));

  it('should return the rest on the second page', fakeAsync(() => {
    const page = getPage({ skip: 4, take: 4 });

    expect(page.items.length).toBe(2);
    expect(page.total).toBe(6);
  }));

  it('should return no items but the real total when skip is past the end', fakeAsync(() => {
    const page = getPage({ skip: 50 });

    expect(page.items).toEqual([]);
    expect(page.total).toBe(6);
  }));

  it('should sort by price from high to low', fakeAsync(() => {
    const prices = getPage({ sortBy: 'price', descending: true }).items.map(event => event.price);

    expect(prices).toEqual([800000, 500000, 350000, 200000, 0, 0]);
  }));

  it('should sort by name in Vietnamese order', fakeAsync(() => {
    const names = getPage({ sortBy: 'name' }).items.map(event => event.name);

    expect(names[0]).toBe('Đêm nhạc Trịnh Công Sơn');
    expect(names).toEqual([...names].sort((first, second) => first.localeCompare(second, 'vi')));
  }));

  it('should filter by name without tone marks', fakeAsync(() => {
    const page = getPage({ name: 'hoi thao' });

    expect(page.items.map(event => event.name)).toEqual(['Hội thảo .NET Việt Nam 2027']);
    expect(page.total).toBe(1);
  }));

  it('should filter by venue', fakeAsync(() => {
    const page = getPage({ venue: 'ha noi' });

    expect(page.items.map(event => event.venue)).toEqual(['Nhà hát Lớn Hà Nội', 'Toong Coworking, Hà Nội']);
  }));

  it('should include both ends of a price range', fakeAsync(() => {
    const page = getPage({ priceFrom: 200000, priceTo: 500000, sortBy: 'price' });

    expect(page.items.map(event => event.price)).toEqual([200000, 350000, 500000]);
  }));

  it('should find free events with price from 0 to 0', fakeAsync(() => {
    const page = getPage({ priceFrom: 0, priceTo: 0 });

    expect(page.total).toBe(2);
  }));

  it('should keep the start time from-inclusive and before-exclusive', fakeAsync(() => {
    const page = getPage({ startsFrom: '2027-02-20T08:30:00', startsBefore: '2027-04-01T09:00:00' });

    expect(page.items.map(event => event.name)).toEqual(['Hội thảo .NET Việt Nam 2027', 'Giải chạy Marathon Đà Nẵng']);
  }));

  it('should combine filters and report the total after filtering', fakeAsync(() => {
    const page = getPage({ venue: 'ha noi', priceFrom: 1, take: 1 });

    expect(page.total).toBe(2);
    expect(page.items.length).toBe(1);
  }));

  it('should answer 400 for a sort column that does not exist', fakeAsync(() => {
    let status = 0;
    service.getPage({ skip: 0, take: 5, sortBy: 'id' as never }).subscribe({ error: error => (status = error.status) });
    tick();

    expect(status).toBe(400);
  }));
});