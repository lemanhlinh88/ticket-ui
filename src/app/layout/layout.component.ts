import { Component } from '@angular/core';

/** Phải khớp với @mobile-max-width (991px) trong layout-theme.less. */
const MOBILE_BREAKPOINT_PX = 992;

/**
 * Khung chung của mọi trang quản trị: sidebar bên trái, header trên cùng,
 * trang đang chọn hiện ở <router-outlet> phần còn lại.
 */
@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.less']
})
export class LayoutComponent {
  /** Máy tính: mở sẵn menu. Điện thoại: ẩn, bấm ☰ mới hiện. */
  sidebarOpen = !isMobileScreen();

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  /** Trên điện thoại, chọn trang xong thì đóng menu để thấy nội dung. */
  onPageActivated(): void {
    if (isMobileScreen()) {
      this.closeSidebar();
    }
  }
}

function isMobileScreen(): boolean {
  return window.innerWidth < MOBILE_BREAKPOINT_PX;
}
