import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** Ảnh đại diện tròn hiện chữ cái đầu của tên, ví dụ "Nguyễn Văn An" → "NA". */
@Component({
  selector: 'app-user-avatar',
  template: `<span class="avatar" [title]="name">{{ initials }}</span>`,
  styles: [`
    .avatar {
      display: inline-flex; align-items: center; justify-content: center;
      width: 34px; height: 34px; border-radius: var(--radius-full);
      background: var(--color-primary); color: var(--color-text-on-primary);
      font-size: var(--font-size-sm); font-weight: var(--font-weight-bold);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserAvatarComponent {
  @Input() name = '';

  get initials(): string {
    return getInitials(this.name);
  }
}

/** Lấy chữ đầu của từ đầu và từ cuối. Tên rỗng thì trả về "?". */
export function getInitials(fullName: string): string {
  const words = fullName.trim().split(/\s+/).filter(word => word.length > 0);
  if (words.length === 0) {
    return '?';
  }
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}
