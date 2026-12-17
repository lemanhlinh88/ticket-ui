import { Pipe, PipeTransform } from '@angular/core';

import { countdownText } from './format';

/**
 * `{{ startsAt | countdown }}` → "còn 3 ngày", "còn 5 giờ", "còn 20 phút" hoặc "Đã bắt đầu".
 *
 * Pipe thuần (pure): Angular chỉ tính lại khi `startsAt` đổi, nên chữ không tự nhảy khi thời gian trôi.
 * Đủ dùng cho "còn mấy ngày"; muốn đếm từng giây thì cần một nguồn thời gian (timer) đẩy giá trị `now` mới vào.
 * Tham số `now` dành cho test hoặc để truyền nguồn thời gian đó.
 */
@Pipe({ name: 'countdown' })
export class CountdownPipe implements PipeTransform {
  transform(target: string | number | Date | null | undefined, now?: string | number | Date): string {
    return target === null || target === undefined ? '' : countdownText(target, now);
  }
}
