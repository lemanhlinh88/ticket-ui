import { Pipe, PipeTransform } from '@angular/core';

import { formatVnd } from './format';

/**
 * `{{ price | vnd }}` → "800.000 ₫".
 * `{{ price | vnd: 'Miễn phí' }}` → giá bằng 0 thì hiện chữ đó thay cho "0 ₫".
 * Giá trị rỗng (null, undefined) hiện chuỗi rỗng.
 */
@Pipe({ name: 'vnd' })
export class VndPipe implements PipeTransform {
  transform(amount: number | null | undefined, freeLabel?: string): string {
    if (amount === null || amount === undefined) {
      return '';
    }
    return amount === 0 && freeLabel !== undefined ? freeLabel : formatVnd(amount);
  }
}
