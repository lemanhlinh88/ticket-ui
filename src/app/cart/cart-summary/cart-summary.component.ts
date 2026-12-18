import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { combineLatest } from 'rxjs';

import { itemEnterLeave } from '../../shared/animations/animations';
import { CartItem } from '../cart-item.model';
import { CartStore, MAX_TICKETS_PER_EVENT } from '../cart.store';

/**
 * Nội dung giỏ vé: từng dòng, nút tăng/giảm số vé, tổng tiền.
 * Không tự giữ dữ liệu: đọc từ CartStore qua async pipe và gọi CartStore khi người dùng bấm.
 * Vì dữ liệu chỉ đổi qua Observable nên dùng được OnPush.
 */
@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [itemEnterLeave]
})
export class CartSummaryComponent {
  private readonly cartStore = inject(CartStore);

  readonly maxTicketsPerEvent = MAX_TICKETS_PER_EVENT;

  /** Gom mọi thứ template cần vào một object để dùng một async pipe. */
  readonly cart$ = combineLatest({
    items: this.cartStore.items$,
    totalQuantity: this.cartStore.totalQuantity$,
    totalPrice: this.cartStore.totalPrice$
  });

  increase(item: CartItem): void {
    this.cartStore.setQuantity(item.eventId, item.quantity + 1);
  }

  /** Giảm về 0 thì CartStore tự bỏ dòng đó khỏi giỏ. */
  decrease(item: CartItem): void {
    this.cartStore.setQuantity(item.eventId, item.quantity - 1);
  }

  remove(item: CartItem): void {
    this.cartStore.remove(item.eventId);
  }

  clear(): void {
    this.cartStore.clear();
  }

  trackByEventId(_index: number, item: CartItem): string {
    return item.eventId;
  }
}
