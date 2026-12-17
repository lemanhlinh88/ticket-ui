import dayjs from 'dayjs';
import 'dayjs/locale/vi';

/** Ngày giờ ngắn gọn: 15/01/2027 19:30. */
export const DATE_TIME_PATTERN = 'DD/MM/YYYY HH:mm';

/** Có thứ trong tuần: thứ sáu, 15/01/2027 19:30. */
export const WEEKDAY_DATE_TIME_PATTERN = 'dddd, DD/MM/YYYY HH:mm';

const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

/** Hiện tiền kiểu Việt Nam: 1.600.000 ₫. */
export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} ₫`;
}

/**
 * Hiện ngày giờ theo tiếng Việt bằng dayjs. Nhận chuỗi ISO 8601 (như API trả về), Date hoặc số mili giây.
 * Giá trị không đọc được thì trả chuỗi rỗng, để template không hiện chữ "Invalid Date".
 */
export function formatDateTime(value: string | number | Date, pattern: string = DATE_TIME_PATTERN): string {
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.locale('vi').format(pattern) : '';
}

/**
 * Còn bao lâu nữa tới `target`, viết cho người đọc: "còn 3 ngày", "còn 5 giờ", "còn 20 phút".
 * Làm tròn xuống theo đơn vị lớn nhất (3 ngày 5 giờ → "còn 3 ngày"); dưới một phút hiện "còn 1 phút".
 * Đã qua giờ bắt đầu thì trả "Đã bắt đầu". Giá trị không đọc được thì trả chuỗi rỗng.
 * `now` mặc định là lúc gọi; truyền vào để test không phụ thuộc đồng hồ máy.
 */
export function countdownText(target: string | number | Date, now: string | number | Date = new Date()): string {
  const targetTime = dayjs(target);
  if (!targetTime.isValid()) {
    return '';
  }

  const minutesLeft = Math.ceil(targetTime.diff(now) / MS_PER_MINUTE);
  if (minutesLeft <= 0) {
    return 'Đã bắt đầu';
  }

  const hoursLeft = Math.floor(minutesLeft / MINUTES_PER_HOUR);
  const daysLeft = Math.floor(hoursLeft / HOURS_PER_DAY);
  if (daysLeft >= 1) {
    return `còn ${daysLeft} ngày`;
  }
  if (hoursLeft >= 1) {
    return `còn ${hoursLeft} giờ`;
  }
  return `còn ${minutesLeft} phút`;
}
