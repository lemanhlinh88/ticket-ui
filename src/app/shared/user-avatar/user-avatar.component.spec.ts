import { getInitials } from './user-avatar.component';

describe('getInitials', () => {
  it('should take the first letters of the first and last words', () => {
    expect(getInitials('Nguyễn Văn An')).toBe('NA');
  });

  it('should return one letter for a single-word name', () => {
    expect(getInitials('admin')).toBe('A');
  });

  it('should ignore extra spaces', () => {
    expect(getInitials('  Trần   Bình  ')).toBe('TB');
  });

  it('should return "?" for an empty name', () => {
    expect(getInitials('   ')).toBe('?');
  });
});
