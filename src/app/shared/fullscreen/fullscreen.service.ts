import { Injectable } from '@angular/core';
import screenfull from 'screenfull';
import { Observable } from 'rxjs';

/**
 * Bọc thư viện screenfull (cho Fullscreen API của trình duyệt) để component không gọi thẳng thư viện JS:
 * test chỉ cần thay service này, không phải giả lập trình duyệt.
 * Một số trình duyệt (iPhone) không hỗ trợ toàn màn hình: `isEnabled` là false thì ẩn nút.
 */
@Injectable({ providedIn: 'root' })
export class FullscreenService {
  /** Trình duyệt có cho vào toàn màn hình không. */
  get isEnabled(): boolean {
    return screenfull.isEnabled;
  }

  /**
   * Trạng thái toàn màn hình: phát giá trị hiện tại khi đăng ký, rồi mỗi khi đổi
   * (kể cả khi người dùng bấm Esc để thoát, không qua nút của app).
   */
  readonly isFullscreen$ = new Observable<boolean>(subscriber => {
    if (!screenfull.isEnabled) {
      subscriber.next(false);
      return undefined;
    }
    const emitState = (): void => subscriber.next(screenfull.isFullscreen);
    emitState();
    screenfull.on('change', emitState);
    return () => screenfull.off('change', emitState);
  });

  /**
   * Vào hoặc thoát toàn màn hình. Trình duyệt chỉ cho phép khi có thao tác của người dùng (bấm nút),
   * và người dùng có thể từ chối; bị từ chối thì bỏ qua, không có gì để báo hay xử lý thêm.
   */
  toggle(): Promise<void> {
    return screenfull.isEnabled ? screenfull.toggle().catch(() => undefined) : Promise.resolve();
  }
}