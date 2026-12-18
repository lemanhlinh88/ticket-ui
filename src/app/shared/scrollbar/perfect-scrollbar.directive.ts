import { AfterViewInit, Directive, ElementRef, Input, NgZone, OnDestroy, inject } from '@angular/core';
import PerfectScrollbar from 'perfect-scrollbar';

/**
 * Gắn thanh cuộn mượt perfect-scrollbar (thư viện JS thuần, không biết gì về Angular) vào một phần tử.
 *
 * Dùng trực tiếp: `<ul appPerfectScrollbar style="max-height: 300px">` (phần tử phải có chiều cao giới hạn).
 * Dùng cho phần tử con do thư viện khác vẽ, ví dụ vùng cuộn của sidebar trong layout-default:
 * `<layout-default appPerfectScrollbar psTarget=".alain-default__aside-inner">`. Phần tử đích có thể chưa tồn tại
 * lúc khởi tạo (do *ngIf), nên directive theo dõi DOM và gắn khi nó xuất hiện.
 *
 * Ba điều khi tích hợp thư viện JS thuần:
 * 1. Chạy ngoài NgZone (`runOutsideAngular`): perfect-scrollbar nghe rất nhiều sự kiện chuột, cuộn;
 *    nếu để trong zone thì mỗi sự kiện kích hoạt một lần kiểm tra thay đổi của cả app.
 * 2. Gọi `update()` khi kích thước hay nội dung đổi, vì thư viện không tự biết (ở đây dùng ResizeObserver, MutationObserver).
 * 3. Gọi `destroy()` khi directive bị hủy để gỡ listener, tránh rò rỉ bộ nhớ.
 */
@Directive({ selector: '[appPerfectScrollbar]' })
export class PerfectScrollbarDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);

  /** Tùy chọn của perfect-scrollbar, ví dụ `{ suppressScrollX: true }`. Bỏ trống thì dùng mặc định. */
  @Input('appPerfectScrollbar') options: PerfectScrollbar.Options | '' = '';

  /** Bộ chọn CSS của phần tử con cần gắn thanh cuộn. Bỏ trống thì gắn vào chính phần tử có directive. */
  @Input() psTarget = '';

  private scrollbar?: PerfectScrollbar;
  private attachedTo?: HTMLElement;
  private hostObserver?: MutationObserver;
  private contentObserver?: MutationObserver;
  private resizeObserver?: ResizeObserver;
  private pendingUpdate = 0;

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      if (!this.psTarget) {
        this.attach(this.host);
        return;
      }
      // Đích do thư viện khác vẽ, có thể xuất hiện muộn: chờ tới khi tìm thấy.
      if (!this.tryAttachTarget()) {
        this.hostObserver = new MutationObserver(() => this.tryAttachTarget());
        this.hostObserver.observe(this.host, { childList: true, subtree: true });
      }
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.pendingUpdate);
    this.hostObserver?.disconnect();
    this.contentObserver?.disconnect();
    this.resizeObserver?.disconnect();
    this.scrollbar?.destroy();
    this.scrollbar = undefined;
  }

  private tryAttachTarget(): boolean {
    const target = this.host.querySelector<HTMLElement>(this.psTarget);
    if (!target) {
      return false;
    }
    this.hostObserver?.disconnect();
    this.attach(target);
    return true;
  }

  private attach(element: HTMLElement): void {
    this.attachedTo = element;
    this.scrollbar = new PerfectScrollbar(element, this.options || undefined);

    // Nội dung đổi (thêm bớt dòng, mở nhóm menu) hoặc khung đổi kích thước: tính lại độ dài thanh cuộn.
    this.contentObserver = new MutationObserver(() => this.scheduleUpdate());
    this.contentObserver.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    this.resizeObserver = new ResizeObserver(() => this.scheduleUpdate());
    this.resizeObserver.observe(element);
  }

  /** Gộp nhiều thay đổi liên tiếp trong cùng một khung hình thành một lần `update()`. */
  private scheduleUpdate(): void {
    cancelAnimationFrame(this.pendingUpdate);
    this.pendingUpdate = requestAnimationFrame(() => this.scrollbar?.update());
  }

  /** Phần tử đang có thanh cuộn (dùng cho test). */
  get target(): HTMLElement | undefined {
    return this.attachedTo;
  }
}