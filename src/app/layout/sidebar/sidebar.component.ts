import { Component, Input, OnInit, inject } from '@angular/core';
import { IsActiveMatchOptions, Router } from '@angular/router';

import { DEMO_USER } from '../current-user';
import { MAIN_MENU, MenuItem } from '../menu';

/** Khớp cả trang con: /events/abc vẫn tính là đang ở trong /events, nên mục cha "Sự kiện" sáng lên. */
const PREFIX_URL_MATCH: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  fragment: 'ignored',
  matrixParams: 'ignored'
};

/** Menu bên trái: logo, các nhóm menu, mục cha mở ra được, người dùng ở cuối. */
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.less']
})
export class SidebarComponent implements OnInit {
  /** true: thu gọn chỉ còn icon (máy tính) hoặc ẩn hẳn (điện thoại). */
  @Input() collapsed = false;

  readonly menu = MAIN_MENU;
  readonly user = DEMO_USER;

  private readonly router = inject(Router);
  private readonly expandedItems = new Set<MenuItem>();

  ngOnInit(): void {
    // Mở sẵn mục cha đang chứa trang hiện tại, ví dụ vào /events thì "Sự kiện" mở ra.
    this.menu
      .flatMap(group => group.items)
      .filter(item => this.hasActiveChild(item))
      .forEach(item => this.expandedItems.add(item));
  }

  isExpanded(item: MenuItem): boolean {
    return this.expandedItems.has(item);
  }

  hasActiveChild(item: MenuItem): boolean {
    return (item.children ?? []).some(child => this.router.isActive(child.link, PREFIX_URL_MATCH));
  }

  onParentClick(item: MenuItem): void {
    // Khi thu gọn không có chỗ hiện mục con, nên đi thẳng tới mục con đầu tiên.
    if (this.collapsed) {
      this.goToFirstChild(item);
      return;
    }
    this.toggle(item);
  }

  private toggle(item: MenuItem): void {
    if (this.expandedItems.has(item)) {
      this.expandedItems.delete(item);
    } else {
      this.expandedItems.add(item);
    }
  }

  private goToFirstChild(item: MenuItem): void {
    const firstChild = item.children?.[0];
    if (firstChild) {
      this.router.navigateByUrl(firstChild.link);
    }
  }
}
