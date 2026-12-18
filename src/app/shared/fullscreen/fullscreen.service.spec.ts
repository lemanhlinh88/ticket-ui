import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { FullscreenService } from './fullscreen.service';

describe('FullscreenService', () => {
  let service: FullscreenService;

  beforeEach(() => {
    service = TestBed.inject(FullscreenService);
  });

  it('should_emit_false_on_subscribe_when_page_is_not_fullscreen', async () => {
    expect(await firstValueFrom(service.isFullscreen$)).toBeFalse();
  });

  it('should_report_support_as_boolean', () => {
    expect(typeof service.isEnabled).toBe('boolean');
  });
});