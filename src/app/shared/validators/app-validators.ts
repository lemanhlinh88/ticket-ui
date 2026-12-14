import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validator tự viết, dùng được cho mọi form. Mỗi validator trả null khi hợp lệ,
 * hoặc một object lỗi (khóa là tên lỗi) để validation-messages.ts đổi thành câu tiếng Việt.
 */

/** Validators.required coi "   " là có nhập. Validator này coi chuỗi chỉ toàn khoảng trắng là trống. */
export function notBlank(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (typeof value === 'string' && value.trim() === '') {
    return { notBlank: true };
  }
  return null;
}

/** Số phải là số nguyên (số lượng vé không thể là 1,5). */
export function integer(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (typeof value === 'number' && !Number.isInteger(value)) {
    return { integer: true };
  }
  return null;
}

/**
 * Thời điểm phải ở tương lai. Nhận hàm `now` để test truyền giờ cố định, không phụ thuộc đồng hồ máy.
 * Ô trống thì bỏ qua: việc bắt buộc nhập để Validators.required lo.
 */
export function futureDateTime(now: () => Date = () => new Date()): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const chosen = new Date(control.value);
    if (Number.isNaN(chosen.getTime())) {
      return { invalidDate: true };
    }
    if (chosen.getTime() <= now().getTime()) {
      return { futureDateTime: true };
    }
    return null;
  };
}

/** FormArray phải có ít nhất `min` phần tử. */
export function minItems(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const count = (control as FormArray).length;
    if (count < min) {
      return { minItems: { min, actual: count } };
    }
    return null;
  };
}

/**
 * Trong một FormArray các nhóm, giá trị của trường `field` không được trùng nhau
 * (so sánh bỏ khoảng trắng hai đầu và không phân biệt hoa thường). Ô trống không tính.
 * Lỗi trả về vị trí các dòng bị trùng để giao diện tô đỏ đúng dòng.
 */
export function uniqueValues(field: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const values = (control as FormArray).controls.map(row => normalizeText(row.get(field)?.value));

    const duplicateIndexes = values
      .map((value, index) => (value !== '' && values.indexOf(value) !== values.lastIndexOf(value) ? index : -1))
      .filter(index => index >= 0);

    if (duplicateIndexes.length > 0) {
      return { duplicateValues: { field, indexes: duplicateIndexes } };
    }
    return null;
  };
}

function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}
