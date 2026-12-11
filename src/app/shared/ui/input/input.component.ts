import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { IconName } from '../../icon/icon-paths';

let nextInputId = 0;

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
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'date' = 'text';
  @Input() placeholder = '';
  @Input() icon?: IconName;
  @Input() hint = '';
  /** Có nội dung thì ô viền đỏ và hiện lỗi thay cho gợi ý. */
  @Input() error = '';

  readonly inputId = `app-input-${nextInputId++}`;
  value = '';
  disabled = false;

  private readonly changeDetector = inject(ChangeDetectorRef);
  private notifyChange: (value: string) => void = () => undefined;
  private notifyTouched: () => void = () => undefined;

  // ---- Người dùng gõ → báo cho form ----
  onInput(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.notifyChange(this.value);
  }

  onBlur(): void {
    this.notifyTouched();
  }

  // ---- Form đổi giá trị → hiện lên ô (ControlValueAccessor) ----
  writeValue(value: string | null): void {
    this.value = value ?? '';
    this.changeDetector.markForCheck();
  }

  registerOnChange(callback: (value: string) => void): void {
    this.notifyChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.notifyTouched = callback;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.changeDetector.markForCheck();
  }
}
