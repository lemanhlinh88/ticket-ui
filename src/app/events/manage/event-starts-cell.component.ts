import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

/**
 * Cell renderer viết bằng component Angular: ô "Bắt đầu" hiện ngày giờ kèm "còn N ngày".
 * ag-grid tạo một component cho mỗi ô nhìn thấy, gọi `agInit` lần đầu và `refresh` khi giá trị ô đổi.
 * Trả `true` từ `refresh` nghĩa là "tôi tự cập nhật được", ag-grid không phải huỷ rồi tạo lại ô.
 */
@Component({
  selector: 'app-event-starts-cell',
  template: `
    <span class="event-starts__time">{{ value | dateTime }}</span>
    <span class="event-starts__countdown">{{ value | countdown }}</span>
  `,
  styles: [
    `
      .event-starts__countdown {
        margin-left: 8px;
        color: var(--color-primary);
        font-weight: var(--font-weight-bold);
      }
    `
  ]
})
export class EventStartsCellComponent implements ICellRendererAngularComp {
  value: string | null = null;

  agInit(params: ICellRendererParams<unknown, string>): void {
    this.value = params.value ?? null;
  }

  refresh(params: ICellRendererParams<unknown, string>): boolean {
    this.value = params.value ?? null;
    return true;
  }
}