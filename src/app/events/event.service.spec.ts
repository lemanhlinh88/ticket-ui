import { TestBed } from '@angular/core/testing';

import { EventService } from './event.service';
import { SAMPLE_EVENTS } from './sample-events';

describe('EventService', () => {
  it('should return every sample event', () => {
    const service = TestBed.inject(EventService);

    expect(service.getAll()).toEqual(SAMPLE_EVENTS);
  });
});
