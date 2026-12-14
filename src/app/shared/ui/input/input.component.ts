import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { IconName } from '../../icon/icon-paths';

let nextInputId = 0;

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'date' | 'datetime-local';

/** Giá trị form nhận được: ô số trả number (ô trống là null), các ô khác trả chuỗi. */
export type InputValue = string | number | null;

/**
 * Ô nhập dùng chung, có nhãn, icon, gợi ý và lỗi.
 * Cài ControlValueAccessor nên dùng được với [(ngModel)] và formControlName (F5):
 *
 *   <app-input label="Tên sự kiện" [(ngModel)]="name"></app-input>
 *   <app-input icon="search" placeholder="Tìm kiếm…"></app-input>
 *   <app-input label="Email" type="email" error="Email không hợp lệ"></app-input>
 */
@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => InputComponent), multi: true }
  ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() placeholder = '';
  @Input() icon?: IconName;
  @Input() hint = '';
  /** Có nội dung thì ô viền đỏ và hiện lỗi thay cho gợi ý. */
  @Input() error = '';

  readonly inputId = `app-input-${nextInputId++}`;
  value = '';
  disabled = false;

  private readonly changeDetector = inject(ChangeDetectorRef);
  private notifyChange: (value: InputValue) => void = () => undefined;
  private notifyTouched: () => void = () => undefined;

  // ---- Người dùng gõ → báo cho form ----
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.notifyChange(this.toFormValue(input));
  }

  onBlur(): void {
    this.notifyTouched();
  }

  // ---- Form đổi giá trị → hiện lên ô (ControlValueAccessor) ----
  writeValue(value: InputValue): void {
    this.value = value === null || value === undefined ? '' : String(value);
    this.changeDetector.markForCheck();
  }

  registerOnChange(callback: (value: InputValue) => void): void {
    this.notifyChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.notifyTouched = callback;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.changeDetector.markForCheck();
  }

  /** Ô số trả về number để validator min/max so sánh đúng; ô trống hoặc gõ dở ("1e") là null. */
  private toFormValue(input: HTMLInputElement): InputValue {
    if (this.type !== 'number') {
      return input.value;
    }
    return Number.isNaN(input.valueAsNumber) ? null : input.valueAsNumber;
  }
}
