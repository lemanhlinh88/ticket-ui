import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedModule } from '../../shared/shared.module';
import { EventCardComponent } from '../event-card/event-card.component';
import { SAMPLE_EVENTS } from '../sample-events';
import { EventListComponent } from './event-list.component';

describe('EventListComponent', () => {
  let fixture: ComponentFixture<EventListComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    spyOn(console, 'log');
    await TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [EventListComponent, EventCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EventListComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render one card per sample event', () => {
    fixture.detectChanges();

    expect(element.querySelectorAll('app-event-card').length).toBe(SAMPLE_EVENTS.length);
  });

  it('should show the chosen event after "Mua vé" is clicked', () => {
    fixture.detectChanges();

    element.querySelector<HTMLButtonElement>('.event-card__buy')?.click();
    fixture.detectChanges();

    expect(element.querySelector('.event-list__selected')?.textContent).toContain(SAMPLE_EVENTS[0].name);
  });

  it('should show the empty message when there are no events', () => {
    fixture.componentInstance.events = [];

    fixture.detectChanges();

    expect(element.querySelector('.event-list__empty')).not.toBeNull();
    expect(element.querySelectorAll('app-event-card').length).toBe(0);
  });
});
