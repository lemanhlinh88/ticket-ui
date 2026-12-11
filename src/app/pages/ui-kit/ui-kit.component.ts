import { Component } from '@angular/core';

/**
 * Trang xem mọi biến thể của bộ component dùng chung.
 * Sửa src/styles/tokens.less rồi mở trang này để thấy thay đổi áp dụng ở đâu.
 */
@Component({
  selector: 'app-ui-kit',
  templateUrl: './ui-kit.component.html',
  styleUrls: ['./ui-kit.component.less']
})
export class UiKitComponent {
  eventName = 'Đêm nhạc mùa đông';
  clickCount = 0;

  onDemoClick(): void {
    this.clickCount++;
  }
}
