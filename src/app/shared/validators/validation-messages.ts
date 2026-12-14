import { ValidationErrors } from '@angular/forms';

/** Đổi lỗi đầu tiên của một ô thành câu tiếng Việt. Thêm validator mới thì thêm một dòng ở đây. */
export function validationMessage(errors: ValidationErrors | null): string {
  if (!errors) {
    return '';
  }

  const [key, detail] = Object.entries(errors)[0];

  switch (key) {
    case 'required':
    case 'notBlank':
      return 'Không được để trống.';
    case 'maxlength':
      return `Tối đa ${detail.requiredLength} ký tự.`;
    case 'min':
      return `Phải từ ${detail.min} trở lên.`;
    case 'max':
      return `Không được quá ${detail.max}.`;
    case 'integer':
      return 'Phải là số nguyên.';
    case 'invalidDate':
      return 'Ngày giờ không hợp lệ.';
    case 'futureDateTime':
      return 'Phải là thời điểm trong tương lai.';
    case 'minItems':
      return `Cần ít nhất ${detail.min} mục.`;
    default:
      return 'Giá trị không hợp lệ.';
  }
}
