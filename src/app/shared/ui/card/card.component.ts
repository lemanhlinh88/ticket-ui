import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Khung trắng có viền, bo góc. Nội dung đặt bên trong thẻ:
 *
 *   <app-card heading="Doanh thu">…nội dung…</app-card>
 *   <app-card heading="Đơn hàng">
 *     <button card-actions app-button size="sm">Xem tất cả</button>
 *     …nội dung…
 *   </app-card>
 */
@Component({
  selector: 'app-card',
  template: `
    <section class="card" [class.card--highlighted]="highlighted">
      <header class="card__header" *ngIf="heading">
        <h3 class="card__heading">{{ heading }}</h3>
        <ng-content select="[card-actions]"></ng-content>
      </header>
      <ng-content></ng-content>
    </section>
  `,
  styleUrls: ['./card.component.less'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardComponent {
  @Input() heading = '';
  /** Viền màu chính, ví dụ để đánh dấu thẻ đang được chọn. */
  @Input() highlighted = false;
}
