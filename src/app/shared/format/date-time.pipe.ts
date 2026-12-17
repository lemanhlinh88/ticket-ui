import { Pipe, PipeTransform } from '@angular/core';

import { DATE_TIME_PATTERN, formatDateTime } from './format';

/**
 * `{{ startsAt | dateTime }}` → "15/01/2027 19:30".
 * `{{ startsAt | dateTime: 'dddd, DD/MM/YYYY HH:mm' }}` → "thứ sáu, 15/01/2027 19:30".
 * Mẫu viết theo dayjs (DD, MM, YYYY, HH, mm, dddd), khác mẫu của pipe `date` của Angular (dd, yyyy).
 */
@Pipe({ name: 'dateTime' })
export class DateTimePipe implements PipeTransform {
  transform(value: string | number | Date | null | undefined, pattern: string = DATE_TIME_PATTERN): string {
    return value === null || value === undefined ? '' : formatDateTime(value, pattern);
  }
}
