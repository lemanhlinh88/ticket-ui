import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { ICON_PATHS, IconName } from './icon-paths';

/** Icon SVG theo tên: `<app-icon name="calendar"></app-icon>`. Màu lấy theo màu chữ của chỗ đặt icon. */
@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path *ngFor="let path of paths" [attr.d]="path"></path>
    </svg>
  `,
  styles: [`
    :host { display: inline-flex; width: 18px; height: 18px; flex-shrink: 0; }
    svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent {
  @Input() name!: IconName;

  get paths(): readonly string[] {
    return ICON_PATHS[this.name];
  }
}
