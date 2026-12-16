import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CartStore } from '../../cart/cart.store';

/** Icon giỏ vé trên header: số vé trong giỏ (nz-badge), bấm để mở giỏ trong nz-modal. */
@Component({
  selector: 'header-cart',
  template: `
    <!-- Bọc số vé trong object: số 0 là falsy nên *ngIf="... as quantity" sẽ ẩn mất nút khi giỏ trống. -->
    <ng-container *ngIf="{ quantity: (quantity$ | async) ?? 0 } as cart">
      <div
        layout-default-header-item-trigger
        class="header-cart"
        role="button"
        tabindex="0"
        [attr.aria-label]="'Giỏ vé, ' + cart.quantity + ' vé'"
        (click)="open()"
        (keydown.enter)="open()"
      >
        <nz-badge [nzCount]="cart.quantity" [nzOffset]="[4, -2]">
          <span nz-icon nzType="shopping-cart" class="alain-default__nav-item-icon"></span>
        </nz-badge>
      </div>
    </ng-container>

    <nz-modal [nzVisible]="opened" nzTitle="Giỏ vé" nzWidth="720px" [nzFooter]="footer" (nzOnCancel)="close()">
      <ng-container *nzModalContent>
        <app-cart-summary></app-cart-summary>
      </ng-container>
    </nz-modal>
    <ng-template #footer>
      <button nz-button type="button" class="header-cart__close" (click)="close()">Đóng</button>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderCartComponent {
  /** Số vé trong giỏ. CartStore là BehaviorSubject nên header thấy ngay khi trang khác thêm vé. */
  readonly quantity$ = inject(CartStore).totalQuantity$;

  opened = false;

  open(): void {
    this.opened = true;
  }

  close(): void {
    this.opened = false;
  }
}
