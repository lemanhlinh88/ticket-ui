import { CountdownPipe } from './countdown.pipe';
import { DateTimePipe } from './date-time.pipe';
import { VndPipe } from './vnd.pipe';

describe('VndPipe', () => {
  const pipe = new VndPipe();

  it('should format an amount in dong', () => {
    expect(pipe.transform(800000)).toMatch(/^800[.\u00a0 ]000 ₫$/);
  });

  it('should show the free label instead of 0 ₫ when one is given', () => {
    expect(pipe.transform(0, 'Miễn phí')).toBe('Miễn phí');
  });

  it('should show 0 ₫ when there is no free label', () => {
    expect(pipe.transform(0)).toBe('0 ₫');
  });

  it('should ignore the free label for a price above zero', () => {
    expect(pipe.transform(200000, 'Miễn phí')).toMatch(/200[.\u00a0 ]000 ₫/);
  });

  it('should return an empty string for null and undefined', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});

describe('DateTimePipe', () => {
  const pipe = new DateTimePipe();

  it('should use the short date-time pattern by default', () => {
    expect(pipe.transform('2027-01-15T19:30:00')).toBe('15/01/2027 19:30');
  });

  it('should use the pattern passed in', () => {
    expect(pipe.transform('2027-01-15T19:30:00', 'DD/MM')).toBe('15/01');
  });

  it('should return an empty string for null and undefined', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});

describe('CountdownPipe', () => {
  const pipe = new CountdownPipe();

  it('should count down to the target from the reference time', () => {
    expect(pipe.transform('2027-01-15T15:00:00', '2027-01-12T10:00:00')).toBe('còn 3 ngày');
  });

  it('should return an empty string for null and undefined', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});