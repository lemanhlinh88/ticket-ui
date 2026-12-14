import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, distinctUntilChanged, map } from 'rxjs';

import { TicketEvent } from '../events/ticket-event.model';
import { CartItem } from './cart-item.model';

/** Số vé tối đa một người được mua cho một sự kiện. */
export const MAX_TICKETS_PER_EVENT = 10;

/**
 * Giữ giỏ vé cho cả app. `providedIn: 'root'` nên chỉ có một bản: header và trang sự kiện
 * cùng nhìn vào một giỏ, thêm vé ở trang này thì số trên header đổi ngay.
 *
 * Quy tắc của store:
 * - BehaviorSubject giữ giá trị hiện tại và phát lại ngay cho người mới subscribe,
 *   nên header mở sau vẫn thấy đúng số vé.
 * - Bên ngoài chỉ đọc qua Observable (`items$`, `totalQuantity$`, `totalPrice$`) và đổi qua phương thức.
 *   Không ai được `next()` trực tiếp, nên mọi thay đổi đều đi qua đúng một chỗ.
 * - Mỗi lần đổi tạo mảng và object mới, không sửa mảng cũ: component OnPush và
 *   `distinctUntilChanged` mới nhận ra là đã đổi.
 */
@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly itemsSubject = new BehaviorSubject<readonly CartItem[]>([]);

  readonly items$: Observable<readonly CartItem[]> = this.itemsSubject.asObservable();

  readonly totalQuantity$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((total, item) => total + item.quantity, 0)),
    distinctUntilChanged()
  );

  readonly totalPrice$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)),
    distinctUntilChanged()
  );

  /** Ảnh chụp giỏ lúc này, cho code cần đọc một lần mà không subscribe. */
  get items(): readonly CartItem[] {
    return this.itemsSubject.value;
  }

  /**
   * Thêm một vé của sự kiện. Sự kiện đã có trong giỏ thì tăng số vé.
   * Trả về false khi đã đủ MAX_TICKETS_PER_EVENT vé, lúc đó giỏ giữ nguyên.
   */
  add(event: TicketEvent): boolean {
    const existing = this.findItem(event.id);
    if (!existing) {
      this.setItems([...this.items, toCartItem(event)]);
      return true;
    }
    if (existing.quantity >= MAX_TICKETS_PER_EVENT) {
      return false;
    }
    this.setQuantity(event.id, existing.quantity + 1);
    return true;
  }

  /** Đặt số vé cho một sự kiện. Số ≤ 0 là bỏ khỏi giỏ; số vượt mức bị hạ về MAX_TICKETS_PER_EVENT. */
  setQuantity(eventId: string, quantity: number): void {
    if (!Number.isFinite(quantity)) {
      return;
    }
    if (quantity <= 0) {
      this.remove(eventId);
      return;
    }
    const allowedQuantity = Math.min(Math.floor(quantity), MAX_TICKETS_PER_EVENT);
    this.setItems(this.items.map(item => (item.eventId === eventId ? { ...item, quantity: allowedQuantity } : item)));
  }

  remove(eventId: string): void {
    this.setItems(this.items.filter(item => item.eventId !== eventId));
  }

  clear(): void {
    this.setItems([]);
  }

  private findItem(eventId: string): CartItem | undefined {
    return this.items.find(item => item.eventId === eventId);
  }

  private setItems(items: readonly CartItem[]): void {
    this.itemsSubject.next(items);
  }
}

function toCartItem(event: TicketEvent): CartItem {
  return {
    eventId: event.id,
    eventName: event.name,
    startsAt: event.startsAt,
    unitPrice: event.price,
    quantity: 1
  };
}
