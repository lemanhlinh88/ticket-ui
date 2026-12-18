import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { FullscreenService } from '../../shared/fullscreen/fullscreen.service';

/** Nút toàn màn hình trên header. Icon đổi theo trạng thái; ẩn nếu trình duyệt không hỗ trợ. */
@Component({
  selector: 'header-fullscreen',
  template: `
    <div
      *ngIf="fullscreen.isEnabled"
      layout-default-header-item-trigger
      class="header-fullscreen"
      role="button"
      tabindex="0"
      [attr.aria-label]="(isFullscreen$ | async) ? 'Thoát toàn màn hình' : 'Toàn màn hình'"
      [title]="(isFullscreen$ | async) ? 'Thoát toàn màn hình' : 'Toàn màn hình'"
      (click)="toggle()"
      (keydown.enter)="toggle()"
    >
      <span
        nz-icon
        [nzType]="(isFullscreen$ | async) ? 'fullscreen-exit' : 'fullscreen'"
        class="alain-default__nav-item-icon"
      ></span>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderFullscreenComponent {
  protected readonly fullscreen = inject(FullscreenService);
  readonly isFullscreen$ = this.fullscreen.isFullscreen$;

  toggle(): void {
    void this.fullscreen.toggle();
  }
}