import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedModule } from '../../shared/shared.module';
import { EventCardComponent } from '../event-card/event-card.component';
import { EventDetailsComponent } from '../event-details/event-details.component';
import { SAMPLE_EVENTS } from '../sample-events';
import { EventListComponent } from './event-list.component';

describe('EventListComponent', () => {
  let fixture: ComponentFixture<EventListComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    spyOn(console, 'log');
    await TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [EventListComponent, EventCardComponent, EventDetailsComponent]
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

  function findModalButton(label: string): HTMLButtonElement {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('app-modal button'));
    const match = buttons.find(button => button.textContent?.trim() === label);
    if (!match) {
      throw new Error(`Không thấy nút "${label}" trong modal`);
    }
    return match;
  }

  it('should render one card per sample event', () => {
    fixture.detectChanges();

    expect(element.querySelectorAll('app-event-card').length).toBe(SAMPLE_EVENTS.length);
  });

  it('should show the chosen event after "Mua vé" is clicked', () => {
    fixture.detectChanges();

    click('.event-card__buy');

    expect(element.querySelector('.event-list__selected')?.textContent).toContain(SAMPLE_EVENTS[0].name);
  });

  it('should show the empty message when there are no events', () => {
    fixture.componentInstance.events = [];

    fixture.detectChanges();

    expect(element.querySelector('.event-list__empty')).not.toBeNull();
    expect(element.querySelectorAll('app-event-card').length).toBe(0);
  });

  it('should keep the details modal closed at first', () => {
    fixture.detectChanges();

    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should open the details modal for the clicked event', () => {
    fixture.detectChanges();

    click('.event-card__detail');

    expect(element.querySelector('.modal__heading')?.textContent).toContain(SAMPLE_EVENTS[0].name);
    expect(element.querySelector('app-event-details')?.textContent).toContain(SAMPLE_EVENTS[0].venue);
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
    expect(element.querySelector('.event-list__selected')?.textContent).toContain(SAMPLE_EVENTS[0].name);
  });
});
