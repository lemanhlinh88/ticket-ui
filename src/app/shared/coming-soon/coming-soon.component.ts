import { Component, inject } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';

/** Trang tạm cho mục menu chưa làm. Đọc `title` và `data.step` của route để biết bước nào sẽ làm. */
@Component({
  selector: 'app-coming-soon',
  template: `
    <!-- Tiêu đề và breadcrumb tự lấy từ menu.ts theo URL. -->
    <page-header></page-header>
    <app-card>
      <div class="coming-soon">
        <h2>{{ title }}</h2>
        <p>Trang này sẽ làm ở bước <strong>{{ step }}</strong> trong kế hoạch.</p>
      </div>
    </app-card>
  `,
  styles: [`
    .coming-soon { padding: var(--space-md); text-align: center; color: var(--color-text-muted); }
    h2 { margin-top: 0; color: var(--color-text); }
  `]
})
export class ComingSoonComponent {
  private readonly route = inject(ActivatedRoute);

  readonly title = this.route.snapshot.title ?? '';
  readonly step: string = this.route.snapshot.data['step'] ?? '';
}

/** Tạo route cho mục menu chưa làm: hiện trang tạm, ghi bước sẽ làm trong kế hoạch. */
export function comingSoonRoute(path: string, title: string, step: string): Route {
  return { path, title, component: ComingSoonComponent, data: { step } };
}
