import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule } from '@delon/theme';
import { Observable, of, throwError } from 'rxjs';

import { waitUntil } from '../../shared/ag-grid/ag-grid-testing';
import { EventPage, EventPageQuery } from '../event-page.model';
import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';
import { EVENT_GRID_PAGE_SIZE, EventManageComponent } from './event-manage.component';
import { EventManageModule } from './event-manage.module';

const EVENTS: TicketEvent[] = [
  { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2099-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 },
  { id: 'event-2', name: 'Triển lãm thử', startsAt: '2099-02-20T08:30:00', venue: 'Bảo tàng', price: 0 }
];

describe('EventManageComponent', () => {
  let fixture: ComponentFixture<EventManageComponent>;
  let element: HTMLElement;
  let eventService: jasmine.SpyObj<EventService>;

  async function createComponent(result: Observable<EventPage> = of({ items: EVENTS, total: 2 })): Promise<void> {
    eventService.getPage.and.returnValue(result);
    fixture = TestBed.createComponent(EventManageComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await waitUntil(() => eventService.getPage.calls.count() > 0);
    await waitUntil(() => element.querySelectorAll('.ag-center-cols-container .ag-row').length > 0 || fixture.componentInstance.loadError);
    fixture.detectChanges();
  }

  function cellTexts(): string[] {
    return Array.from(element.querySelectorAll('.ag-center-cols-container .ag-cell')).map(cell => cell.textContent?.trim() ?? '');
  }

  beforeEach(async () => {
    eventService = jasmine.createSpyObj<EventService>('EventService', ['getPage']);

    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, RouterTestingModule, AlainThemeModule.forRoot(), EventManageModule],
      providers: [{ provide: EventService, useValue: eventService }]
    }).compileComponents();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should ask the server for the first page when it opens', async () => {
    await createComponent();

    const query: EventPageQuery = eventService.getPage.calls.first().args[0];
    expect(query.skip).toBe(0);
    expect(query.take).toBe(EVENT_GRID_PAGE_SIZE);
  });

  it('should show the events the server returned', async () => {
    await createComponent();

    const texts = cellTexts();
    expect(texts.some(text => text.includes('Đêm nhạc thử'))).toBeTrue();
    expect(texts.some(text => text.includes('Nhà hát Lớn'))).toBeTrue();
  });

  it('should show the price in dong and "Miễn phí" for a free event', async () => {
    await createComponent();

    const texts = cellTexts();
    expect(texts.some(text => /800[.\u00a0 ]000 ₫/.test(text))).toBeTrue();
    expect(texts).toContain('Miễn phí');
  });

  it('should show the start time with a countdown in the cell renderer', async () => {
    await createComponent();

    const starts = element.querySelector('app-event-starts-cell');
    expect(starts?.textContent).toContain('15/01/2099 19:30');
    expect(starts?.querySelector('.event-starts__countdown')?.textContent).toMatch(/còn \d+ ngày/);
  });

  it('should not show an error when the page loads', async () => {
    await createComponent();

    expect(element.querySelector('.event-manage__error')).toBeNull();
  });

  it('should show an error with a retry button when the server fails', async () => {
    await createComponent(throwError(() => new Error('network')));

    expect(element.querySelector('.event-manage__error')?.textContent).toContain('Không tải được danh sách sự kiện');
    expect(element.querySelector('.event-manage__retry')).not.toBeNull();
  });

  it('should ask the server again when "Thử lại" is clicked', async () => {
    await createComponent(throwError(() => new Error('network')));
    const callsBefore = eventService.getPage.calls.count();
    eventService.getPage.and.returnValue(of({ items: EVENTS, total: 2 }));

    element.querySelector<HTMLButtonElement>('.event-manage__retry')!.click();
    await waitUntil(() => eventService.getPage.calls.count() > callsBefore);
    fixture.detectChanges();

    expect(eventService.getPage.calls.count()).toBeGreaterThan(callsBefore);
  });
});