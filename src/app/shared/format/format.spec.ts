import { countdownText, formatDateTime, formatVnd } from './format';

/** Mốc "bây giờ" cố định để kết quả không phụ thuộc đồng hồ máy chạy test. */
const NOW = '2027-01-12T10:00:00';

describe('formatVnd', () => {
  it('should group thousands with dots and add the dong sign', () => {
    expect(formatVnd(1600000)).toMatch(/^1[.\u00a0 ]600[.\u00a0 ]000 ₫$/);
  });

  it('should show zero as 0 ₫', () => {
    expect(formatVnd(0)).toBe('0 ₫');
  });
});

describe('formatDateTime', () => {
  it('should format an ISO string as day/month/year hour:minute', () => {
    expect(formatDateTime('2027-01-15T19:30:00')).toBe('15/01/2027 19:30');
  });

  it('should keep leading zeros in the date and the time', () => {
    expect(formatDateTime('2027-03-08T05:00:00')).toBe('08/03/2027 05:00');
  });

  it('should write the weekday in Vietnamese when the pattern asks for it', () => {
    expect(formatDateTime('2027-01-15T19:30:00', 'dddd, DD/MM/YYYY HH:mm')).toBe('thứ sáu, 15/01/2027 19:30');
  });

  it('should accept a Date object', () => {
    expect(formatDateTime(new Date(2027, 0, 15, 19, 30))).toBe('15/01/2027 19:30');
  });

  it('should return an empty string for a value that is not a date', () => {
    expect(formatDateTime('khong-phai-ngay')).toBe('');
  });
});

describe('countdownText', () => {
  it('should count whole days when the event is more than a day away', () => {
    expect(countdownText('2027-01-15T15:00:00', NOW)).toBe('còn 3 ngày');
  });

  it('should show one day when the event is exactly 24 hours away', () => {
    expect(countdownText('2027-01-13T10:00:00', NOW)).toBe('còn 1 ngày');
  });

  it('should count hours when the event is less than a day away', () => {
    expect(countdownText('2027-01-12T15:30:00', NOW)).toBe('còn 5 giờ');
  });

  it('should count minutes when the event is less than an hour away', () => {
    expect(countdownText('2027-01-12T10:20:00', NOW)).toBe('còn 20 phút');
  });

  it('should round a few seconds up to one minute', () => {
    expect(countdownText('2027-01-12T10:00:10', NOW)).toBe('còn 1 phút');
  });

  it('should say the event has started when the start time is now or in the past', () => {
    expect(countdownText(NOW, NOW)).toBe('Đã bắt đầu');
    expect(countdownText('2027-01-11T10:00:00', NOW)).toBe('Đã bắt đầu');
  });

  it('should return an empty string for a value that is not a date', () => {
    expect(countdownText('khong-phai-ngay', NOW)).toBe('');
  });

  it('should use the current time when no reference time is given', () => {
    const inTwoDays = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 60 * 1000);

    expect(countdownText(inTwoDays)).toBe('còn 2 ngày');
  });
});