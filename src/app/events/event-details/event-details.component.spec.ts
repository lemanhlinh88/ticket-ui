import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketEvent } from '../ticket-event.model';
import { EventDetailsComponent } from './event-details.component';

const PAID_EVENT: TicketEvent = {
  id: 'event-1',
  name: 'Đêm nhạc thử nghiệm',
  startsAt: '2027-01-15T19:30:00',
  venue: 'Nhà hát Lớn',
  price: 800000
};

describe('EventDetailsComponent', () => {
  let fixture: ComponentFixture<EventDetailsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EventDetailsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetailsComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  function render(event: TicketEvent): void {
    fixture.componentRef.setInput('event', event);
    fixture.detectChanges();
  }

  it('should show the venue and the event id', () => {
    render(PAID_EVENT);

    expect(element.textContent).toContain('Nhà hát Lớn');
    expect(element.textContent).toContain('event-1');
  });

  it('should show "Miễn phí" when the price is zero', () => {
    render({ ...PAID_EVENT, price: 0 });

    expect(element.querySelector('.event-details__price')?.textContent).toContain('Miễn phí');
  });
});
