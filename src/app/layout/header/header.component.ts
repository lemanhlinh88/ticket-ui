import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

import { CartStore } from '../../cart/cart.store';
import { DEMO_USER } from '../current-user';

/** Thanh trên cùng: nút ẩn/hiện menu, tên trang, ô tìm kiếm, giỏ vé, thông báo, người dùng. */
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.less']
})
export class HeaderComponent {
  /** Báo cho LayoutComponent khi bấm nút ☰. */
  @Output() toggleSidebar = new EventEmitter<void>();

  readonly user = DEMO_USER;

  private readonly router = inject(Router);

  /** Số vé trong giỏ. CartStore là BehaviorSubject nên header thấy ngay khi trang khác thêm vé. */
  readonly cartQuantity$ = inject(CartStore).totalQuantity$;

  /** Modal giỏ vé đang mở. */
  cartOpen = false;

  openCart(): void {
    this.cartOpen = true;
  }

  closeCart(): void {
    this.cartOpen = false;
  }

  /** Tên trang lấy từ `title` của route đang mở; đổi mỗi lần chuyển trang. */
  readonly pageTitle$ = this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    startWith(null),
    map(() => findPageTitle(this.router.routerState.snapshot.root))
  );
}

/** Đi xuống route con sâu nhất (trang đang hiện) và lấy title của nó. */
function findPageTitle(root: ActivatedRouteSnapshot): string {
  let route = root;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route.title ?? '';
}
