import { formatDate } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { futureDateTime, integer, minItems, notBlank, uniqueValues } from '../../shared/validators/app-validators';
import { validationMessage } from '../../shared/validators/validation-messages';
import { CreateEventRequest, TicketTypeInput } from '../create-event-request.model';
import { EventService } from '../event.service';
import { TicketEvent } from '../ticket-event.model';

export const EVENT_NAME_MAX_LENGTH = 200;
export const VENUE_MAX_LENGTH = 200;
export const TICKET_TYPE_NAME_MAX_LENGTH = 50;
export const MAX_TICKET_TYPES = 10;
export const MAX_TICKET_PRICE = 100_000_000;
export const MAX_TICKET_QUANTITY = 100_000;

/** Một dòng loại vé trong FormArray. Giá và số lượng là null khi ô còn trống. */
type TicketTypeForm = FormGroup<{
  name: FormControl<string>;
  price: FormControl<number | null>;
  quantity: FormControl<number | null>;
}>;

/**
 * Form tạo sự kiện (Reactive Forms). Tự gọi API tạo; thành công thì phát `created`, bấm Hủy thì phát `cancelled`.
 * Cha nên tạo form mới mỗi lần mở (dùng *ngIf hoặc *nzModalContent), để form luôn bắt đầu trống.
 */
@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.less']
})
export class EventFormComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly eventService = inject(EventService);

  @Output() created = new EventEmitter<TicketEvent>();
  @Output() cancelled = new EventEmitter<void>();

  readonly maxTicketTypes = MAX_TICKET_TYPES;

  readonly form = this.formBuilder.group({
    name: ['', [Validators.required, notBlank, Validators.maxLength(EVENT_NAME_MAX_LENGTH)]],
    // nz-date-picker làm việc với Date; null là chưa chọn.
    startsAt: this.formBuilder.control<Date | null>(null, [Validators.required, futureDateTime()]),
    venue: ['', [Validators.required, notBlank, Validators.maxLength(VENUE_MAX_LENGTH)]],
    ticketTypes: this.formBuilder.array<TicketTypeForm>([this.createTicketTypeRow()], [minItems(1), uniqueValues('name')])
  });

  /** Đã bấm Lưu ít nhất một lần: từ lúc này hiện lỗi cả ở ô chưa chạm vào. */
  submitted = false;
  saving = false;
  saveFailed = false;

  get ticketTypes(): FormArray<TicketTypeForm> {
    return this.form.controls.ticketTypes;
  }

  addTicketType(): void {
    if (this.ticketTypes.length >= MAX_TICKET_TYPES) {
      return;
    }
    this.ticketTypes.push(this.createTicketTypeRow());
  }

  removeTicketType(index: number): void {
    this.ticketTypes.removeAt(index);
  }

  /** Câu lỗi của một ô; rỗng khi ô hợp lệ hoặc người dùng chưa chạm vào và chưa bấm Lưu. */
  errorOf(control: AbstractControl): string {
    if (!control.invalid || !(control.touched || this.submitted)) {
      return '';
    }
    return validationMessage(control.errors);
  }

  /** Trạng thái cho `nzValidateStatus` của nz-form-control: 'error' khi ô đang có lỗi cần hiện. */
  statusOf(control: AbstractControl): 'error' | '' {
    return this.errorOf(control) ? 'error' : '';
  }

  /** Lịch của nz-date-picker làm mờ các ngày đã qua. Giờ đã qua trong hôm nay do validator futureDateTime chặn. */
  readonly isPastDay = (day: Date): boolean => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    return day.getTime() < startOfToday.getTime();
  };

  /** nz-input-number hiện 300000 thành "300.000". */
  readonly formatThousands = (value: number | string): string =>
    value === '' || value === null || value === undefined ? '' : String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  /** Ngược lại với formatThousands: bỏ dấu chấm để nz-input-number đọc ra số. */
  readonly parseThousands = (text: string): string => text.replace(/\./g, '');

  /** Lỗi của cả danh sách loại vé (thiếu loại vé, trùng tên) — không thuộc riêng ô nào. */
  get ticketTypesError(): string {
    const errors = this.ticketTypes.errors;
    if (!errors || !(this.ticketTypes.touched || this.submitted)) {
      return '';
    }
    if (errors['duplicateValues']) {
      return 'Tên loại vé bị trùng.';
    }
    return validationMessage(errors);
  }

  /** Lỗi ô tên loại vé: lỗi riêng của ô trước, sau đó mới tới lỗi trùng tên với dòng khác. */
  ticketTypeNameError(row: TicketTypeForm, index: number): string {
    const ownError = this.errorOf(row.controls.name);
    if (ownError) {
      return ownError;
    }
    const duplicateIndexes: number[] = this.ticketTypes.errors?.['duplicateValues']?.indexes ?? [];
    if (duplicateIndexes.includes(index) && (row.controls.name.touched || this.submitted)) {
      return 'Trùng với loại vé khác.';
    }
    return '';
  }

  submit(): void {
    this.submitted = true;
    this.saveFailed = false;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.eventService
      .create(this.toRequest())
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: event => this.created.emit(event),
        error: () => (this.saveFailed = true)
      });
  }

  cancel(): void {
    this.cancelled.emit();
  }

  trackByIndex(index: number): number {
    return index;
  }

  private createTicketTypeRow(): TicketTypeForm {
    return this.formBuilder.group({
      name: ['', [Validators.required, notBlank, Validators.maxLength(TICKET_TYPE_NAME_MAX_LENGTH)]],
      price: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(0), Validators.max(MAX_TICKET_PRICE)]),
      quantity: this.formBuilder.control<number | null>(null, [
        Validators.required,
        Validators.min(1),
        Validators.max(MAX_TICKET_QUANTITY),
        integer
      ])
    });
  }

  /**
   * Đổi giá trị form (đã hợp lệ) thành dữ liệu gửi API: bỏ khoảng trắng thừa, đổi Date thành giờ địa phương
   * dạng "2027-06-01T10:00:00". Giây luôn là 00 vì lịch chỉ cho chọn tới phút.
   */
  private toRequest(): CreateEventRequest {
    const value = this.form.getRawValue();
    const ticketTypes: TicketTypeInput[] = value.ticketTypes.map(row => ({
      name: row.name.trim(),
      price: row.price ?? 0,
      quantity: row.quantity ?? 0
    }));

    return {
      name: value.name.trim(),
      startsAt: formatDate(value.startsAt ?? new Date(), "yyyy-MM-dd'T'HH:mm':00'", 'en-US'),
      venue: value.venue.trim(),
      price: Math.min(...ticketTypes.map(ticketType => ticketType.price)),
      ticketTypes
    };
  }
}
