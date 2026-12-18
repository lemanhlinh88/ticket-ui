import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';

import { FullscreenService } from '../../shared/fullscreen/fullscreen.service';
import { setUpLayoutTestBed } from '../layout-testing';
import { HeaderFullscreenComponent } from './header-fullscreen.component';

/** Service giả: test không cần trình duyệt thật cho phép vào toàn màn hình. */
class FakeFullscreenService {
  isEnabled = true;
  readonly state$ = new BehaviorSubject(false);
  readonly isFullscreen$ = this.state$.asObservable();
  readonly toggle = jasmine.createSpy('toggle').and.callFake(() => {
    this.state$.next(!this.state$.value);
    return Promise.resolve();
  });
}

describe('HeaderFullscreenComponent', () => {
  let fixture: ComponentFixture<HeaderFullscreenComponent>;
  let element: HTMLElement;
  let fake: FakeFullscreenService;

  async function createComponent(isEnabled = true): Promise<void> {
    fake = new FakeFullscreenService();
    fake.isEnabled = isEnabled;
    TestBed.overrideProvider(FullscreenService, { useValue: fake });
    await setUpLayoutTestBed();
    fixture = TestBed.createComponent(HeaderFullscreenComponent);
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  }

  function button(): HTMLElement | null {
    return element.querySelector<HTMLElement>('.header-fullscreen');
  }

  it('should_show_enter_label_when_not_in_fullscreen', async () => {
    await createComponent();

    expect(button()?.getAttribute('aria-label')).toBe('Toàn màn hình');
  });

  it('should_call_toggle_when_button_clicked', async () => {
    await createComponent();

    button()?.click();

    expect(fake.toggle).toHaveBeenCalledTimes(1);
  });

  it('should_show_exit_label_after_entering_fullscreen', async () => {
    await createComponent();

    button()?.click();
    fixture.detectChanges();

    expect(button()?.getAttribute('aria-label')).toBe('Thoát toàn màn hình');
  });

  it('should_hide_button_when_browser_does_not_support_fullscreen', async () => {
    await createComponent(false);

    expect(button()).toBeNull();
  });
});