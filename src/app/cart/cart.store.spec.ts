import { TestBed } from '@angular/core/testing';
import { Observable, firstValueFrom } from 'rxjs';

import { TicketEvent } from '../events/ticket-event.model';
import { CartStore, MAX_TICKETS_PER_EVENT } from './cart.store';

const CONCERT: TicketEvent = { id: 'event-1', name: 'Đêm nhạc thử', startsAt: '2027-01-15T19:30:00', venue: 'Nhà hát Lớn', price: 800000 };
const WORKSHOP: TicketEvent = { id: 'event-2', name: 'Hội thảo thử', startsAt: '2027-02-20T08:30:00', venue: 'Trung tâm Hội nghị', price: 350000 };
const FREE_TALK: TicketEvent = { id: 'event-3', name: 'Tọa đàm miễn phí', startsAt: '2027-03-01T09:00:00', venue: 'Thư viện', price: 0 };

describe('CartStore', () => {
  let store: CartStore;

  beforeEach(() => {
    store = TestBed.inject(CartStore);
  });

  /** Lấy giá trị hiện tại của một Observable; BehaviorSubject phát ngay nên không cần chờ. */
  function current<T>(source: Observable<T>): Promise<T> {
    return firstValueFrom(source);
  }

  // ---- Giỏ ban đầu ----

  it('should start with an empty cart', async () => {
    expect(await current(store.items$)).toEqual([]);
  });

  it('should start with zero tickets and zero total', async () => {
    expect(await current(store.totalQuantity$)).toBe(0);
    expect(await current(store.totalPrice$)).toBe(0);
  });

  // ---- Thêm vé ----

  it('should add a new event with one ticket', () => {
    store.add(CONCERT);

    expect(store.items).toEqual([
      { eventId: CONCERT.id, eventName: CONCERT.name, startsAt: CONCERT.startsAt, unitPrice: CONCERT.price, quantity: 1 }
    ]);
  });

  it('should increase the quantity when the same event is added again', () => {
    store.add(CONCERT);

    store.add(CONCERT);

    expect(store.items.length).toBe(1);
    expect(store.items[0].quantity).toBe(2);
  });

  it('should keep separate lines for different events', () => {
    store.add(CONCERT);

    store.add(WORKSHOP);

    expect(store.items.map(item => item.eventId)).toEqual([CONCERT.id, WORKSHOP.id]);
  });

  it('should report success while the event is under the ticket limit', () => {
    expect(store.add(CONCERT)).toBeTrue();
  });

  it('should refuse to add beyond the ticket limit and keep the quantity', () => {
    store.add(CONCERT);
    store.setQuantity(CONCERT.id, MAX_TICKETS_PER_EVENT);

    const added = store.add(CONCERT);

    expect(added).toBeFalse();
    expect(store.items[0].quantity).toBe(MAX_TICKETS_PER_EVENT);
  });

  // ---- Đổi số vé ----

  it('should set the quantity of an event in the cart', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, 4);

    expect(store.items[0].quantity).toBe(4);
  });

  it('should cap the quantity at the ticket limit', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, MAX_TICKETS_PER_EVENT + 5);

    expect(store.items[0].quantity).toBe(MAX_TICKETS_PER_EVENT);
  });

  it('should remove the event when its quantity is set to zero', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, 0);

    expect(store.items).toEqual([]);
  });

  it('should remove the event when its quantity is negative', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, -3);

    expect(store.items).toEqual([]);
  });

  it('should ignore a quantity that is not a number', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, Number.NaN);

    expect(store.items[0].quantity).toBe(1);
  });

  it('should round a fractional quantity down', () => {
    store.add(CONCERT);

    store.setQuantity(CONCERT.id, 2.7);

    expect(store.items[0].quantity).toBe(2);
  });

  it('should leave the cart unchanged when setting the quantity of an event not in the cart', () => {
    store.add(CONCERT);

    store.setQuantity(WORKSHOP.id, 3);

    expect(store.items.map(item => item.eventId)).toEqual([CONCERT.id]);
  });

  // ---- Xóa ----

  it('should remove only the chosen event', () => {
    store.add(CONCERT);
    store.add(WORKSHOP);

    store.remove(CONCERT.id);

    expect(store.items.map(item => item.eventId)).toEqual([WORKSHOP.id]);
  });

  it('should empty the cart on clear', () => {
    store.add(CONCERT);
    store.add(WORKSHOP);

    store.clear();

    expect(store.items).toEqual([]);
  });

  // ---- Tổng ----

  it('should count every ticket across events', async () => {
    store.add(CONCERT);
    store.setQuantity(CONCERT.id, 2);
    store.add(WORKSHOP);

    expect(await current(store.totalQuantity$)).toBe(3);
  });

  it('should sum unit price times quantity, counting free tickets as zero', async () => {
    store.add(CONCERT);
    store.setQuantity(CONCERT.id, 2);
    store.add(WORKSHOP);
    store.add(FREE_TALK);

    expect(await current(store.totalPrice$)).toBe(2 * 800000 + 350000);
  });

  // ---- Hành vi của BehaviorSubject ----

  it('should give a late subscriber the current cart right away', async () => {
    store.add(CONCERT);

    const items = await current(store.items$);

    expect(items.map(item => item.eventId)).toEqual([CONCERT.id]);
  });

  it('should emit a new array on change instead of mutating the old one', () => {
    store.add(CONCERT);
    const before = store.items;

    store.add(CONCERT);

    expect(store.items).not.toBe(before);
    expect(before[0].quantity).toBe(1);
  });

  it('should not emit a new total when the total quantity stays the same', () => {
    store.add(CONCERT);
    const emitted: number[] = [];
    const subscription = store.totalQuantity$.subscribe(quantity => emitted.push(quantity));

    store.setQuantity(CONCERT.id, 1);
    subscription.unsubscribe();

    expect(emitted).toEqual([1]);
  });
});
