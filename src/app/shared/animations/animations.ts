import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

/** Khoảng cách giữa hai thẻ khi lần lượt hiện ra (ms). */
export const CARD_STAGGER_MS = 60;
const CARD_ENTER_MS = 250;
const ITEM_ENTER_MS = 200;
const ITEM_LEAVE_MS = 150;

/**
 * Các thẻ trong lưới lần lượt trượt lên và hiện ra.
 * Gắn trên phần tử cha của danh sách: `<div [@cardsStagger]="events">`. Mỗi lần giá trị đổi
 * (danh sách mới sau khi tìm kiếm) animation chạy lại cho các thẻ mới xuất hiện (`:enter`).
 */
export const cardsStagger = trigger('cardsStagger', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        stagger(CARD_STAGGER_MS, animate(`${CARD_ENTER_MS}ms ease-out`, style({ opacity: 1, transform: 'none' })))
      ],
      { optional: true }
    )
  ])
]);

/**
 * Một dòng trong danh sách mở ra khi thêm (cao từ 0 tới đủ) và gập lại khi xóa.
 * Gắn trên chính phần tử dòng: `<li @itemEnterLeave>`.
 */
export const itemEnterLeave = trigger('itemEnterLeave', [
  transition(':enter', [
    style({ opacity: 0, height: 0, overflow: 'hidden' }),
    animate(`${ITEM_ENTER_MS}ms ease-out`, style({ opacity: 1, height: '*' }))
  ]),
  transition(':leave', [style({ overflow: 'hidden' }), animate(`${ITEM_LEAVE_MS}ms ease-in`, style({ opacity: 0, height: 0 }))])
]);