import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedModule } from '../../shared/shared.module';
import { EVENTS_ZORRO_MODULES } from '../events-zorro';
import { TicketEvent } from '../ticket-event.model';
import { EventCardComponent } from './event-card.component';

const PAID_EVENT: TicketEvent = {
  id: 'event-1',
  name: 'Đêm nhạc thử nghiệm',
  startsAt: '2027-01-15T19:30:00',
  venue: 'Nhà hát Lớn',
  price: 800000
};

describe('EventCardComponent', () => {
  let fixture: ComponentFixture<EventCardComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    spyOn(console, 'log');
    await TestBed.configureTestingModule({
      imports: [SharedModule, ...EVENTS_ZORRO_MODULES],
      declarations: [EventCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EventCardComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  function renderCard(event: TicketEvent, selected = false): void {
    fixture.componentRef.setInput('event', event);
    fixture.componentRef.setInput('selected', selected);
    fixture.detectChanges();
  }

  it('should show the event name and venue', () => {
    renderCard(PAID_EVENT);

    expect(element.querySelector('.event-card__name')?.textContent).toContain('Đêm nhạc thử nghiệm');
    expect(element.textContent).toContain('Nhà hát Lớn');
  });

  it('should show how long is left until the event starts', () => {
    const inThreeDays = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString();

    renderCard({ ...PAID_EVENT, startsAt: inThreeDays });

    expect(element.querySelector('.event-card__countdown')?.textContent).toContain('còn 3 ngày');
  });

  it('should show the price in dong', () => {
    renderCard(PAID_EVENT);

    expect(element.querySelector('.event-card__price')?.textContent).toMatch(/800[.\u00a0 ]000 ₫/);
  });

  it('should show "Miễn phí" when the price is zero', () => {
    renderCard({ ...PAID_EVENT, price: 0 });

    expect(element.querySelector('.event-card__price')?.textContent).toContain('Miễn phí');
  });

  it('should emit the event when "Mua vé" is clicked', () => {
    renderCard(PAID_EVENT);
    let emitted: TicketEvent | undefined;
    fixture.componentInstance.buy.subscribe((event: TicketEvent) => (emitted = event));

    element.querySelector<HTMLButtonElement>('.event-card__buy')?.click();

    expect(emitted).toEqual(PAID_EVENT);
  });

  it('should ask to view details when "Xem chi tiết" is clicked', () => {
    renderCard(PAID_EVENT);
    let emitted: TicketEvent | undefined;
    fixture.componentInstance.viewDetails.subscribe((event: TicketEvent) => (emitted = event));

    element.querySelector<HTMLButtonElement>('.event-card__detail')?.click();

    expect(emitted).toEqual(PAID_EVENT);
  });

  it('should ask to view details when the event name is clicked', () => {
    renderCard(PAID_EVENT);
    let emitted: TicketEvent | undefined;
    fixture.componentInstance.viewDetails.subscribe((event: TicketEvent) => (emitted = event));

    element.querySelector<HTMLButtonElement>('.event-card__name-button')?.click();

    expect(emitted).toEqual(PAID_EVENT);
  });

  it('should highlight the card when selected', () => {
    renderCard(PAID_EVENT, true);

    expect(element.querySelector('.event-card')?.classList).toContain('event-card--selected');
  });
});
