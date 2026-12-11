import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  inject
} from '@angular/core';

export type ModalSize = 'sm' | 'md' | 'lg';

let nextModalId = 0;

/**
 * Hộp thoại dùng chung. Component cha giữ trạng thái mở/đóng, modal chỉ báo khi người dùng muốn đóng
 * (bấm ✕, bấm ra nền tối hoặc nhấn Esc):
 *
 *   <app-modal [open]="isOpen" heading="Chi tiết" (closed)="isOpen = false">
 *     …nội dung…
 *     <button modal-footer app-button variant="secondary" (click)="isOpen = false">Đóng</button>
 *     <button modal-footer app-button (click)="save()">Lưu</button>
 *   </app-modal>
 */
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.less']
})
export class ModalComponent implements OnChanges, OnDestroy {
  @Input() open = false;
  @Input() heading = '';
  @Input() size: ModalSize = 'md';

  /** Người dùng muốn đóng. Cha cần đặt lại [open]="false". */
  @Output() closed = new EventEmitter<void>();

  readonly headingId = `app-modal-heading-${nextModalId++}`;

  private readonly document = inject(DOCUMENT);
  private elementFocusedBeforeOpen: HTMLElement | null = null;

  /** Khi modal hiện ra, đưa focus vào hộp thoại để bàn phím và trình đọc màn hình bắt đầu từ đây. */
  @ViewChild('dialog') set dialog(dialog: ElementRef<HTMLElement> | undefined) {
    dialog?.nativeElement.focus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['open']) {
      return;
    }
    if (this.open) {
      this.onOpened();
    } else if (!changes['open'].firstChange) {
      this.onClosed();
    }
  }

  ngOnDestroy(): void {
    if (this.open) {
      this.onClosed();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.requestClose();
    }
  }

  requestClose(): void {
    this.closed.emit();
  }

  private onOpened(): void {
    this.elementFocusedBeforeOpen = this.document.activeElement as HTMLElement | null;
    // Khóa cuộn trang phía sau khi modal đang mở.
    this.document.body.style.overflow = 'hidden';
  }

  private onClosed(): void {
    this.document.body.style.overflow = '';
    // Trả focus về nút đã mở modal, để người dùng bàn phím không bị lạc.
    this.elementFocusedBeforeOpen?.focus();
    this.elementFocusedBeforeOpen = null;
  }
}
