import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md';

/**
 * Nút dùng chung. Gắn vào thẻ <button> hoặc <a> có sẵn, nên vẫn dùng được
 * type, disabled, (click), routerLink như bình thường:
 *
 *   <button app-button>Lưu</button>
 *   <button app-button variant="secondary" size="sm">Hủy</button>
 *   <button app-button variant="ghost" iconOnly aria-label="Thông báo"><app-icon name="bell"></app-icon></button>
 *   <a app-button routerLink="/events">Về danh sách</a>
 */
@Component({
  selector: 'button[app-button], a[app-button]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./button.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';

  /** Nút vuông chỉ chứa icon. Nhớ thêm aria-label để trình đọc màn hình biết nút làm gì. */
  @Input() set iconOnly(value: boolean | '') {
    this.isIconOnly = value === '' || value;
  }

  private isIconOnly = false;

  @HostBinding('class')
  get hostClasses(): string {
    const classes = ['button', `button--${this.variant}`, `button--${this.size}`];
    if (this.isIconOnly) {
      classes.push('button--icon-only');
    }
    return classes.join(' ');
  }
}
