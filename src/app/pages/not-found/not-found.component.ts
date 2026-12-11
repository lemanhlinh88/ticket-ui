import { Component } from '@angular/core';

/** Hiện khi đường dẫn không khớp route nào. */
@Component({
  selector: 'app-not-found',
  template: `
    <div class="not-found">
      <h2>404</h2>
      <p>Không tìm thấy trang bạn cần.</p>
      <a app-button routerLink="/events">Về danh sách sự kiện</a>
    </div>
  `,
  styles: [`
    .not-found { padding: 48px var(--space-md); text-align: center; color: var(--color-text-muted); }
    h2 { margin: 0; font-size: 56px; color: var(--color-primary); }
  `]
})
export class NotFoundComponent { }
