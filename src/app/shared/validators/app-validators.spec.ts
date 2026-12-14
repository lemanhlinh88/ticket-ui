import { FormArray, FormControl, FormGroup } from '@angular/forms';

import { futureDateTime, integer, minItems, notBlank, uniqueValues } from './app-validators';

const NOW = new Date('2027-01-01T12:00:00');
const fixedNow = () => NOW;

function nameRows(...names: string[]): FormArray {
  return new FormArray(names.map(name => new FormGroup({ name: new FormControl(name) })));
}

describe('app-validators', () => {
  describe('notBlank', () => {
    it('should reject text made only of spaces', () => {
      expect(notBlank(new FormControl('   '))).toEqual({ notBlank: true });
    });

    it('should accept text with letters', () => {
      expect(notBlank(new FormControl(' Hà Nội '))).toBeNull();
    });

    it('should ignore non-text values', () => {
      expect(notBlank(new FormControl(0))).toBeNull();
    });
  });

  describe('integer', () => {
    it('should reject a decimal number', () => {
      expect(integer(new FormControl(1.5))).toEqual({ integer: true });
    });

    it('should accept a whole number', () => {
      expect(integer(new FormControl(3))).toBeNull();
    });

    it('should leave an empty value to Validators.required', () => {
      expect(integer(new FormControl(null))).toBeNull();
    });
  });

  describe('futureDateTime', () => {
    it('should reject a time before now', () => {
      expect(futureDateTime(fixedNow)(new FormControl('2026-12-31T23:59'))).toEqual({ futureDateTime: true });
    });

    it('should reject exactly now', () => {
      expect(futureDateTime(fixedNow)(new FormControl('2027-01-01T12:00'))).toEqual({ futureDateTime: true });
    });

    it('should accept a time after now', () => {
      expect(futureDateTime(fixedNow)(new FormControl('2027-01-01T12:01'))).toBeNull();
    });

    it('should report text that is not a date', () => {
      expect(futureDateTime(fixedNow)(new FormControl('không phải ngày'))).toEqual({ invalidDate: true });
    });

    it('should leave an empty value to Validators.required', () => {
      expect(futureDateTime(fixedNow)(new FormControl(''))).toBeNull();
    });
  });

  describe('minItems', () => {
    it('should reject an array shorter than the minimum', () => {
      expect(minItems(1)(new FormArray<FormControl>([]))).toEqual({ minItems: { min: 1, actual: 0 } });
    });

    it('should accept an array that reaches the minimum', () => {
      expect(minItems(1)(nameRows('Vé thường'))).toBeNull();
    });
  });

  describe('uniqueValues', () => {
    it('should report every row whose name is repeated, ignoring case and spaces', () => {
      const result = uniqueValues('name')(nameRows('VIP', 'Vé thường', ' vip '));

      expect(result).toEqual({ duplicateValues: { field: 'name', indexes: [0, 2] } });
    });

    it('should accept different names', () => {
      expect(uniqueValues('name')(nameRows('VIP', 'Vé thường'))).toBeNull();
    });

    it('should not count empty names as duplicates', () => {
      expect(uniqueValues('name')(nameRows('', '  '))).toBeNull();
    });
  });
});
